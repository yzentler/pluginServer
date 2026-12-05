# Design Specification: Gemini Apps Support for Personal Plugin Server

**Date:** 2026-12-04  
**Status:** Approved  
**Author:** AI Pair Programmer & User  

---

## 1. Overview & Objective

The personal plugin server (`pluginServer`) hosts and distributes personal developer tools, browser extensions, native macOS apps, and web apps. This change adds a dedicated **Gemini Apps** (`target: "gemini"`) category for shareable Gemini Canvas apps, providing:
1. A `gemini` target schema in `registry.json` and registration of the **Concept Tree** Gemini Canvas app.
2. A shared pure helper module (`scripts/categories.js`) imported by both `index.html` and Node unit tests (`scripts/categories.test.js`).
3. Web portal UI (`index.html`) updates with a **Gemini Apps** filter button (`data-target="gemini"`, `aria-pressed`), `Gemini App` card badge, `live` version tag, **Open in Gemini ↗** launch button, and a **How to use Gemini Canvas Apps** instructions card.
4. Updated `README.md` documentation covering Gemini Apps usage, directory layout, and registration.

---

## 2. Testing Seams & TDD Verification

Per strict Test-Driven Development (TDD) rules, changes are built in vertical red-green slices against the confirmed public seam interfaces:

### Seam 1: `updateOrAddPlugin` in `scripts/update-registry.js`
- **Interface**: `updateOrAddPlugin(registry, plugin)`
- **Behavior**:
  - Accepts plugin objects with `target: 'gemini'` and `openUrl`.
  - Leaves `downloadUrl` unset (`undefined`) when omitted.
  - Sets `updatedAt` timestamp.
- **Verification**: Node.js test runner unit test in `scripts/update-registry.test.js`.

### Seam 2: Shared Category Helpers in `scripts/categories.js`
- **Interfaces**:
  - `formatTargetTag(target)` — returns `'Gemini App'` for `'gemini'`, `'Web App'` for `'webapp'`, `'Mac App'` for `'mac'`, and preserves other targets (e.g. `'chrome'`, `'intellij'`).
  - `getOpenButtonText(target)` — returns `'Open in Gemini ↗'` for `'gemini'` and `'Launch Web App ↗'` otherwise.
  - `formatVersionTag(version)` — normalizes `'live'` (case-insensitive) to `'live'`, avoids a double `v` prefix (e.g. `'v2.3.0'` stays `'v2.3.0'`, `'1.0.0'` becomes `'v1.0.0'`), and returns `''` for empty/missing versions.
  - `filterPluginsByTarget(plugins, target)` — returns all plugins when `target === 'all'`, or filters to matching `plugin.target === target`.
- **Verification**: Node.js test runner unit tests in `scripts/categories.test.js`.

---

## 3. Data Model & Registry Schema

In `registry.json`, Gemini Canvas app entries conform to the following schema:

```json
{
  "id": "concept-tree",
  "target": "gemini",
  "name": "Concept Tree",
  "version": "live",
  "description": "Canvas used to learn a concept.",
  "openUrl": "https://share.gemini.google/oLR1YldXrlyu",
  "updatedAt": "2026-12-04"
}
```

- `target`: String literal `"gemini"`.
- `version`: `"live"`.
- `openUrl`: Shareable Gemini Canvas URL (`https://share.gemini.google/...`).
- `downloadUrl` and `downloads`: Omitted, so no download button or download counter badge is rendered.

---

## 4. Web Portal UI (`index.html`)

### 4.1 Filter Bar
- Filter buttons container uses `role="group" aria-label="Filter by category"`.
- All filter buttons use `type="button"`, `data-target="..."`, and `aria-pressed="true|false"` (replacing inline `onclick` handlers), including:
  ```html
  <button type="button" class="filter-btn" data-target="gemini" aria-pressed="false">Gemini Apps</button>
  ```
- Active state and `aria-pressed` toggle by comparing `btn.dataset.target === target`.

### 4.2 Card Rendering & Event Wiring
- `<script type="module">` imports `{ formatTargetTag, getOpenButtonText, formatVersionTag, filterPluginsByTarget }` from `./scripts/categories.js`.
- **Target Badge**: `formatTargetTag(plugin.target)` renders `Gemini App` when `target === 'gemini'`.
- **Version Tag**: `formatVersionTag(plugin.version)` renders `live` instead of `vlive` (and omits the badge if empty).
- **Action Button**: `plugin.openUrl` renders `<a href="..." class="btn btn-primary" target="_blank" rel="noopener noreferrer">${getOpenButtonText(plugin.target)}</a>`, displaying **Open in Gemini ↗** for `gemini`.
- **Event Listeners**: All button clicks (filter buttons, `#check-updates-btn`, and delegated `[data-download-id]` download tracking on `#plugins-container`) are wired via `addEventListener` with no inline `onclick` attributes.

### 4.3 Gemini Canvas Apps Guide Card
A new instructions card below the macOS section:
- **Title**: `How to use Gemini Canvas Apps`
- **Steps**:
  1. Click **Open in Gemini ↗** on the app card above.
  2. Sign in to your Google account if prompted.
  3. Interact with the app directly inside Gemini Canvas — no installation required.
  4. *(Optional)* Use Gemini's built-in copy/remix options if you want to customize your own version.
