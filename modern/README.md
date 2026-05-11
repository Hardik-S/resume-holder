# resume-holder modern surface

## Selection rationale

- Selected through live Hardik-S repo sampling for older-than-6-month eligible repository set.
- Repo shows stable legacy content with zero code stack and static resume artifacts (DOCX/PDF), making it a good candidate for a lightweight but meaningful modernization.

## Old behavior preserved

- Legacy README exposed a single resume reference with a Google Drive link.
- Original downloadable artifacts (`Résumé - 2020.docx`, `Résumé - 2020.pdf`) remain present in the repository and remain directly linkable from the new surface.

## New behavior and extension

- Added a separate `modern/` front-end that:
  - lists all resume artifacts in a card-based catalog,
  - supports search by file extension or filename,
  - exposes direct open/download actions,
  - adds quick accessibility actions:
    - high-contrast theme toggle,
    - keyboard shortcut hint (`/` focuses search),
    - copy-path and summary-copy for quick handoff.
- Added snapshot/metadata text so the page explains what is shown, when it was loaded, and how it maps to the legacy source.

## Rejected approaches

- Did not rehost or transform resume file content into a new format to avoid introducing unverifiable content changes.
- Did not alter any legacy root files (including `README.md`) and kept all changes within `modern/`.

## Setup

1. Open `modern/index.html` in a static server (GitHub Pages, Vercel static, or local `python -m http.server`).
2. No package install/build is required for the modern surface.

## Verification

- `node --check modern/app.js`
- `git diff --check`
- Smoke check by serving `modern/index.html` from a static host and loading successfully.

## Next steps

- Optional Vercel deploy for `modern/` as a static path.
- Add a small manifest auto-generated from repository file metadata to avoid manual list maintenance.
