import { createHash } from "node:crypto";
import { createReadStream as openFileStream } from "node:fs";
import { access, readFile, readdir, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { v2 as cloudinary } from "cloudinary";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mediaDirectory = path.join(projectRoot, "media");
const compressedMediaDirectory = path.join(projectRoot, ".media-upload");
const manifestPath = path.join(projectRoot, "media-cloudinary-manifest.json");
const ignoredDirectories = new Set(["extra"]);
const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const credentialNames = [
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
];

async function listMediaFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.isDirectory() && ignoredDirectories.has(entry.name)) {
      continue;
    }

    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listMediaFiles(entryPath)));
    } else if (entry.isFile()) {
      files.push(entryPath);
    }
  }

  return files.sort((left, right) => left.localeCompare(right));
}

async function hashFile(filePath) {
  const hash = createHash("sha256");
  for await (const chunk of openFileStream(filePath)) {
    hash.update(chunk);
  }
  return hash.digest("hex");
}

async function readPreviousManifest() {
  const contents = await readFile(manifestPath, "utf8");
  return JSON.parse(contents);
}

async function loadCloudinaryCredentials() {
  const localEnvironmentPath = path.join(projectRoot, ".env.local");
  let localEnvironment = "";

  try {
    localEnvironment = await readFile(localEnvironmentPath, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }

  for (const name of credentialNames) {
    if (process.env[name]) {
      continue;
    }

    const line = localEnvironment
      .split(/\r?\n/)
      .find((entry) => entry.trim().startsWith(`${name}=`));
    if (!line) {
      continue;
    }

    let value = line.slice(line.indexOf("=") + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    process.env[name] = value;
  }
}

function uploadLargeVideo(filePath, options) {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload_large(
      filePath,
      { ...options, resource_type: "video", chunk_size: 20 * 1024 * 1024 },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      },
    );
  });
}

async function uploadMediaFile(filePath, publicId, resourceType) {
  const options = {
    public_id: publicId,
    overwrite: true,
    unique_filename: false,
    use_filename: false,
  };

  if (resourceType === "video") {
    return uploadLargeVideo(filePath, options);
  }

  return cloudinary.uploader.upload(filePath, {
    ...options,
    resource_type: "image",
  });
}

async function getUploadFilePath(filePath, relativePath, resourceType) {
  if (resourceType !== "video") {
    return filePath;
  }

  const compressedRelativePath = relativePath.replace(/\.[^.]+$/, ".mp4");
  const compressedFilePath = path.join(compressedMediaDirectory, compressedRelativePath);
  try {
    await access(compressedFilePath);
    return compressedFilePath;
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
    return filePath;
  }
}

function getDeliveryUrl(uploaded, resourceType) {
  const options = {
    resource_type: resourceType,
    secure: true,
    version: uploaded.version,
    quality: "auto",
  };

  if (resourceType === "video") {
    options.format = "mp4";
  } else {
    options.fetch_format = "auto";
  }

  return cloudinary.url(uploaded.public_id, options);
}

async function main() {
  await loadCloudinaryCredentials();
  const missingCredentials = credentialNames.filter((name) => !process.env[name]);
  if (missingCredentials.length > 0) {
    throw new Error(`Missing ${missingCredentials.join(", ")}. Copy .env.example to .env.local and add your account credentials.`);
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  cloudinary.config({
    cloud_name: cloudName,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

  const previousManifest = await readPreviousManifest();
  const sameCloud = previousManifest.cloudName === cloudName;
  const previousAssets = sameCloud ? previousManifest.assets ?? {} : {};
  const files = await listMediaFiles(mediaDirectory);
  const assets = {};

  if (files.length === 0) {
    throw new Error(`No media files found in ${mediaDirectory}.`);
  }

  for (let index = 0; index < files.length; index += 1) {
    const filePath = files[index];
    const relativePath = path.relative(mediaDirectory, filePath).split(path.sep).join("/");
    const extension = path.extname(filePath).toLowerCase();
    const resourceType = imageExtensions.has(extension) ? "image" : "video";
    const sourceSha256 = await hashFile(filePath);
    const previousAsset = previousAssets[relativePath];

    if (previousAsset?.sourceSha256 === sourceSha256 && previousAsset.url) {
      assets[relativePath] = previousAsset;
      console.log(`[${index + 1}/${files.length}] Unchanged: ${relativePath}`);
      continue;
    }

    const publicId = `portfolio/${createHash("sha256").update(relativePath).digest("hex")}`;
    console.log(`[${index + 1}/${files.length}] Uploading: ${relativePath}`);
    const uploadFilePath = await getUploadFilePath(filePath, relativePath, resourceType);
    const uploaded = await uploadMediaFile(uploadFilePath, publicId, resourceType);
    assets[relativePath] = {
      publicId: uploaded.public_id,
      resourceType,
      sourceSha256,
      url: getDeliveryUrl(uploaded, resourceType),
    };
  }

  const manifest = { cloudName, assets };
  const temporaryPath = `${manifestPath}.tmp`;
  await writeFile(temporaryPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  await rename(temporaryPath, manifestPath);
  console.log(`Uploaded or verified ${files.length} assets. Manifest: ${manifestPath}`);
}

main().catch((error) => {
  const detail = error?.error?.message ?? error?.message ?? String(error);
  console.error(`Cloudinary media upload failed: ${detail}`);
  process.exitCode = 1;
});
