const RESUMES = [
  {
    name: "Résumé - 2020.docx",
    type: "docx",
    size: "165 KB (approx.)",
    format: "Word document",
    source: "../Résumé - 2020.docx",
    isDriveOnly: false,
    description: "Original DOCX resume snapshot from 2020.",
  },
  {
    name: "Résumé - 2020.pdf",
    type: "pdf",
    size: "210 KB (approx.)",
    format: "Portable document",
    source: "../Résumé - 2020.pdf",
    isDriveOnly: false,
    description: "Portable export for sharing and quick review.",
  },
];

const DRIVE_LINK =
  "https://drive.google.com/file/d/1P3iJq2C8RBIP_AzgzeKAqvDPYCbyqD6T/view?usp=sharing";

const listEl = document.getElementById("resume-list");
const template = document.getElementById("resume-item-template");
const searchInput = document.getElementById("resume-search");
const clearButton = document.getElementById("clear-search");
const themeButton = document.getElementById("toggle-theme");
const copyButton = document.getElementById("download-copy");
const focusButton = document.getElementById("focus-list");
const snapshot = document.getElementById("snapshot");
const countPill = document.getElementById("count-pill");

function formatTime() {
  return new Date().toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function describeMode() {
  const terms = document.body.classList.contains("high-contrast") ? "high-contrast" : "default";
  return `Updated ${formatTime()} in ${terms} mode.`;
}

function renderItems(items) {
  listEl.innerHTML = "";
  items.forEach((item) => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.querySelector("[data-field='name']").textContent = item.name;
    card.querySelector("[data-field='meta']").textContent = `${item.format} · ${item.size}`;
    card.querySelector("[data-field='description']").textContent = item.description;
    card.querySelector("[data-role='open']").href = item.source;
    card.querySelector("[data-role='download']").href = item.source;
    card.querySelector("[data-role='download']").download = item.name;
    card.querySelector("[data-role='copy']").addEventListener("click", () => {
      navigator.clipboard.writeText(item.source).then(() => {
        snapshot.textContent = `Copied path for ${item.name}.`;
      });
    });
    listEl.append(card);
  });
  countPill.textContent = `${items.length} file${items.length === 1 ? "" : "s"}`;
  snapshot.textContent = `Loaded ${items.length} resume artifact(s) from the original legacy dataset. ${describeMode()}`;
}

function filteredItems(query) {
  const normalized = query.trim().toLowerCase();
  return RESUMES.filter((item) =>
    [item.name, item.type, item.format].some((value) =>
      value.toLowerCase().includes(normalized)
    )
  );
}

function copySummaryText() {
  const names = RESUMES.map((item) => `- ${item.name}: ${item.description}`).join("\n");
  const text = `resume-holder modern surface\nArtifacts:\n${names}\nDrive fallback: ${DRIVE_LINK}`;
  navigator.clipboard.writeText(text).then(() => {
    snapshot.textContent = "Summary copied to clipboard.";
  });
}

function initTheme() {
  const saved = localStorage.getItem("resumeHolderTheme") || "default";
  if (saved === "high-contrast") {
    document.body.classList.add("high-contrast");
  }
  themeButton.textContent = document.body.classList.contains("high-contrast")
    ? "Use calm mode"
    : "High contrast";
}

function toggleTheme() {
  const isHigh = document.body.classList.toggle("high-contrast");
  localStorage.setItem("resumeHolderTheme", isHigh ? "high-contrast" : "default");
  themeButton.textContent = isHigh ? "Use calm mode" : "High contrast";
  renderItems(filteredItems(searchInput.value));
}

themeButton.addEventListener("click", toggleTheme);
copyButton.addEventListener("click", copySummaryText);
clearButton.addEventListener("click", () => {
  searchInput.value = "";
  searchInput.dispatchEvent(new Event("input"));
});
focusButton.addEventListener("click", () => {
  searchInput.focus();
});

searchInput.addEventListener("input", () => {
  renderItems(filteredItems(searchInput.value));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && event.target.tagName !== "INPUT") {
    event.preventDefault();
    searchInput.focus();
  }
});

initTheme();
renderItems(filteredItems(""));
snapshot.textContent += ` Start by pressing "/" to jump to search.`;
