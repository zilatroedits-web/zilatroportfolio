import { defineConfig } from "vite";
import { readFileSync } from "node:fs";

const mediaManifest = JSON.parse(
  readFileSync(new URL("./media-cloudinary-manifest.json", import.meta.url), "utf8"),
);

export default defineConfig(({ command }) => {
  if (command === "build" && Object.keys(mediaManifest.assets ?? {}).length === 0) {
    throw new Error("Upload the portfolio media with `npm run upload:media` before building for deployment.");
  }

  return {
    publicDir: command === "build" ? false : "media",
    server: {
      watch: {
        ignored: ["**/media/**"],
      },
    },
  };
});
