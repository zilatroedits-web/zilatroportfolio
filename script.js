import cloudinaryManifest from "./media-cloudinary-manifest.json";

function mediaUrl(source) {
  if (import.meta.env.DEV) {
    return source;
  }

  const key = source
    .slice(1)
    .split("/")
    .map((segment) => decodeURIComponent(segment))
    .join("/");
  const asset = cloudinaryManifest.assets[key];
  if (!asset?.url) {
    throw new Error(`Missing Cloudinary media mapping for "${key}". Run npm run upload:media and rebuild.`);
  }
  return asset.url;
}

const brandCollections = [
  {
    name: "SOUNDBOKS",
    logo: mediaUrl("/logos/soundboks.png"),
    category: "Premium Portable Speaker Brand",
    projects: [
      { title: "UGC Ad 01", src: mediaUrl("/Soundboks/Soundboks_JUL_UGC-1_Dannie_BROAD_Mix_9x16.mp4") },
      { title: "UGC Ad 02", src: mediaUrl("/Soundboks/Soundboks_Q2_UGC-1_UK_Mix_9x16.mp4") },
    ],
  },
  {
    name: "OOONO",
    logo: mediaUrl("/logos/Ooono.png"),
    category: "Smart Driving Safety Device Brand",
    projects: [
      { title: "UGC Ad 01", src: mediaUrl("/Ooono/NC_OOONO-SEP26-D01-C003-UGV03_CO-DRIVER-NO2-PLUS_UGC-A-roll+B-roll_Problem-solution_EN_9x16.mp4") },
      { title: "UGC Ad 02", src: mediaUrl("/Ooono/OOONO_JUN_UGC_1_Nacho_UK_Mix_9x16.mp4") },
    ],
  },
  {
    name: "OMHU",
    logo: mediaUrl("/logos/OMHU.webp"),
    category: "Luxury Sofa Brand",
    projects: [
      { title: "UGC Ad 01", src: mediaUrl("/OMHU/NC_OMHU-SEP26-D02-C013-REE09_TEDDY-Sofa_UGC-A-roll+B-roll_Storytelling_EN_9x16.mp4") },
      { title: "UGC Ad 02", src: mediaUrl("/OMHU/NC_OMHU-SEP26-D02-C017-REE13_TEDDY-Sofa_UGC-A-roll+B-roll_Storytelling_EN_9x16.mp4") },
    ],
  },
  {
    name: "Corkbox",
    logo: mediaUrl("/logos/Corkbox.png"),
    category: "Personalized Wine Cork Keepsake Brand",
    projects: [
      { title: "Localization Ad 01", src: mediaUrl("/corkbox/CorkBox_APR_LOCALISATION-1_-_NINA_UK_Mix_Review_Gift-giver_9x16.mov"), type: "LOCALIZATION" },
      { title: "UGC Ad 02", src: mediaUrl("/corkbox/CorkBox_JUN_UGC-4_Corkbox_UK_Mix_9x16.mp4"), type: "UGC VIDEO" },
    ],
  },
  {
    name: "bbhugme",
    logo: mediaUrl("/logos/bbhugme.jpg"),
    category: "Premium Pregnancy Pillow Brand",
    projects: [
      { title: "UGC Ad 01", src: mediaUrl("/bbhugme/Bbhugme_JULY_UGC-1_Lara_BROAD_Mix_9x16.mp4") },
      { title: "UGC Ad 02", src: mediaUrl("/bbhugme/Bbhugme_MAY_UGC-2_Samantha_UK_Mix_9x16.mp4") },
    ],
  },
  {
    name: "Zen Eat Free",
    logo: mediaUrl("/logos/zen.jpg"),
    category: "Gut Health Supplement Brand",
    projects: [
      { title: "UGC Ad 01", src: mediaUrl("/zen/ugc-ad-1.mp4") },
      { title: "UGC Ad 02", src: mediaUrl("/zen/ugc-ad-4.mp4") },
    ],
  },
];

const workGroups = [
  {
    selector: "#ugc-projects",
    category: "UGC Product Advertisement",
    type: "SHORT-FORM AD",
    title: "UGC Project",
    projects: [
      "1.MOV",
      "2.mp4",
      "3.mp4",
      "4.mp4",
      "Bbhugme_JULY_UGC-2_Lara_BROAD_Mix_9x16.mp4",
      "Bbhugme_MAY_UGC-3&4_Steph_BROAD_Mix_9x16.mp4",
      "CorkBox_JUN_UGC-10_Corkbox_BROAD_Mix_9x16.mp4",
      "Soundboks_JUL_UGC-8_Daniel_BROAD_Mix_9x16.mp4",
    ].map((file, index) => ({
      title: `UGC Video ${String(index + 1).padStart(2, "0")}`,
      showTitle: false,
      showCategory: false,
      category: "UGC Product Advertisement",
      type: "UGC VIDEO",
      src: mediaUrl(`/ugc/${encodeURIComponent(file)}`),
    })),
  },
  {
    selector: "#ai-ugc-projects",
    category: "AI UGC Video",
    type: "AI UGC",
    projects: [
      "127 (1).mp4",
      "128 (1).mp4",
      "137 (1).mp4",
      "139 (1).mp4",
      "vid 1.mp4",
      "vid 2.mp4",
      "vid 6.mp4",
      "vid 7.mp4",
    ].map((file, index) => ({
      title: `AI UGC ${String(index + 1).padStart(2, "0")}`,
      showTitle: false,
      showCategory: false,
      category: "AI UGC Video",
      type: "AI UGC",
      src: mediaUrl(`/ai%20ugc/${encodeURIComponent(file)}`),
    })),
  },
  {
    selector: "#ai-ecommerce-projects",
    category: "AI E-commerce Video",
    type: "AI E-COMMERCE",
    projects: [
      "119 Revised Hook 3.mp4",
      "123 Headline Revised 1.mp4",
      "124 Offer Hook 1.mp4",
      "130 (1).mp4",
    ].map((file, index) => ({
      title: `AI E-commerce ${String(index + 1).padStart(2, "0")}`,
      showTitle: false,
      showCategory: false,
      category: "AI E-commerce Video",
      type: "AI E-COMMERCE",
      src: mediaUrl(`/AI%20E-commerce/${encodeURIComponent(file)}`),
    })),
  },
];

const aiLocalizationProjects = [
  { title: "AI Localization 01 — UK English", src: mediaUrl("/localization/UK%20ENGLISH.mp4") },
  { title: "AI Localization 02", src: mediaUrl("/localization/1bb6e7433b75a150905d31d45ef32c52.mp4") },
  { title: "AI Localization 03", src: mediaUrl("/localization/65ec80b9512b1b9c69d5086612c55e6a.mp4") },
  { title: "AI Localization 04", src: mediaUrl("/localization/7bebbdaf081f1b352f53a0e88f4e919b.mp4") },
].map((project) => ({
  ...project,
  showTitle: false,
  showCategory: false,
  category: "AI Ad Localization",
  type: "AI LOCALIZATION",
}));

const ugcLocalizationProjects = ["1.mp4", "2.mp4", "3.mov", "4.mp4"].map((file, index) => ({
  title: `UGC Localization ${String(index + 1).padStart(2, "0")}`,
  showTitle: false,
  showCategory: false,
  category: "UGC Ad Localization",
  type: "UGC LOCALIZATION",
  src: mediaUrl(`/ugc%20localization/${encodeURIComponent(file)}`),
}));

function createProjectPlaceholder(project, index, compact = false) {
  const card = document.createElement("article");
  card.className = `project-card${compact ? " project-card-compact" : ""}`;

  const figure = document.createElement("figure");
  figure.className = "project-figure";
  const frame = document.createElement("div");
  frame.className = `media-frame${project.src ? "" : " media-frame-placeholder"}`;
  if (project.src) {
    const video = document.createElement("video");
    video.src = project.src;
    video.controls = true;
    video.preload = "metadata";
    video.playsInline = true;
    video.setAttribute("aria-label", `${project.title} video`);
    frame.append(video);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "media-placeholder";
    placeholder.setAttribute("aria-label", "Video placeholder");
    placeholder.innerHTML = '<span class="placeholder-play" aria-hidden="true">▶</span><span>VIDEO PLACEHOLDER</span><small>VIDEO COMING SOON</small>';
    frame.append(placeholder);
  }

  const caption = document.createElement("figcaption");
  caption.className = "project-caption";
  if (project.showTitle !== false) {
    const heading = document.createElement("h3");
    heading.textContent = project.title;
    caption.append(heading);
  }
  if (project.showCategory !== false) {
    const category = document.createElement("p");
    category.textContent = project.category;
    caption.append(category);
  }
  const metadata = document.createElement("div");
  metadata.className = "project-meta";
  const type = document.createElement("span");
  type.textContent = project.type;
  const number = document.createElement("span");
  number.textContent = String(index + 1).padStart(2, "0");
  metadata.append(type, number);
  caption.append(metadata);
  figure.append(frame, caption);
  card.append(figure);
  return card;
}

function renderProjectPlaceholders(selector, project, count) {
  const grid = document.querySelector(selector);
  for (let index = 0; index < count; index += 1) {
    grid.append(createProjectPlaceholder({
      ...project,
      title: `${project.title} ${String(index + 1).padStart(2, "0")}`,
    }, index));
  }
}

function renderProjects(selector, projects) {
  const grid = document.querySelector(selector);
  projects.forEach((project, index) => {
    grid.append(createProjectPlaceholder(project, index));
  });
}

function renderBrandCollections() {
  const grid = document.querySelector("#brand-collections");

  brandCollections.forEach((brand) => {
    const collection = document.createElement("details");
    collection.className = "brand-card";
    collection.open = true;

    const summary = document.createElement("summary");
    summary.addEventListener("click", (event) => {
      event.preventDefault();
    });
    const thumbnail = document.createElement("span");
    thumbnail.className = "brand-thumbnail";
    if (brand.logo) {
      const logo = document.createElement("img");
      logo.src = brand.logo;
      logo.alt = `${brand.name} logo`;
      logo.loading = "lazy";
      thumbnail.append(logo);
    } else {
      thumbnail.classList.add("brand-thumbnail-text");
      thumbnail.textContent = brand.name;
    }

    const info = document.createElement("span");
    info.className = "brand-info";
    const name = document.createElement("span");
    name.className = "brand-name";
    name.textContent = brand.name;
    const category = document.createElement("span");
    category.className = "brand-category";
    category.textContent = brand.category;
    info.append(name, category);
    summary.append(thumbnail, info);

    const projects = document.createElement("div");
    projects.className = "brand-projects";
    const projectGrid = document.createElement("div");
    projectGrid.className = "brand-project-grid";
    for (let projectIndex = 0; projectIndex < 2; projectIndex += 1) {
      const project = brand.projects?.[projectIndex];
      projectGrid.append(createProjectPlaceholder({
        title: project?.title || `Edit 0${projectIndex + 1}`,
        category: project ? `${brand.name} — ${project.type || "UGC VIDEO"}` : `${brand.name} — PROJECT PLACEHOLDER`,
        type: project ? project.type || "UGC VIDEO" : "VIDEO EDIT TO BE ADDED",
        src: project?.src,
      }, projectIndex, true));
    }
    projects.append(projectGrid);
    collection.append(summary, projects);
    grid.append(collection);
  });
}

workGroups.forEach(({ selector, category, type, count, placeholderCount, title, projects }) => {
  if (projects) {
    renderProjects(selector, projects);
    if (placeholderCount) {
      renderProjectPlaceholders(selector, { category, type: "VIDEO TO BE ADDED", title }, placeholderCount);
    }
  } else {
    renderProjectPlaceholders(selector, { category, type, title }, count);
  }
});
renderProjects("#ai-localization-projects", aiLocalizationProjects);
renderProjects("#ugc-localization-projects", ugcLocalizationProjects);
renderBrandCollections();

const localizationTabs = document.querySelectorAll(".localization-tab");
localizationTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    localizationTabs.forEach((localizationTab) => {
      const selected = localizationTab === tab;
      localizationTab.setAttribute("aria-selected", String(selected));
      localizationTab.tabIndex = selected ? 0 : -1;
      document
        .getElementById(localizationTab.getAttribute("aria-controls"))
        .toggleAttribute("hidden", !selected);
    });
  });
});
