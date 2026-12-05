# Personal Plugin Server

A lightweight, zero-cost personal plugin and extension registry powered by GitHub Pages.

Live URL: **https://yzentler.github.io/pluginServer/**

---

## Directory Structure

```text
├── index.html            # Web portal for 1-click downloads & instructions
├── registry.json         # Machine-readable catalog for scripts and future apps
├── plugins/              # Categorized plugin packages
│   ├── antigravity/      # Antigravity plugins (.zip archives)
│   ├── chrome/           # Chrome extensions (.zip archives)
│   ├── intellij/         # IntelliJ / JetBrains plugins (.zip archives)
│   └── mac/              # Mac apps (.dmg, .zip, .pkg)
├── scripts/              # Tested registry management scripts
│   ├── categories.js
│   ├── categories.test.js
│   ├── update-registry.js
│   └── update-registry.test.js
└── .github/workflows/    # CI/CD and sync workflows
```

---

## How to Install Plugins on a New PC

### For Google Chrome Extensions:
1. Open Chrome on the new machine and navigate to:
   **[https://yzentler.github.io/pluginServer/](https://yzentler.github.io/pluginServer/)**
2. Click **Download .zip** next to the desired extension.
3. Unzip the downloaded file.
4. Go to `chrome://extensions` in Chrome.
5. Enable **Developer mode** (toggle in the top-right corner).
6. Click **Load unpacked** and select the unzipped folder.

### For IntelliJ IDEA / Android Studio / PyCharm:
1. Visit **[https://yzentler.github.io/pluginServer/](https://yzentler.github.io/pluginServer/)** and filter by **IntelliJ**.
2. Click **Download .zip** (do **not** extract it).
3. Open IntelliJ -> **Settings** (or **Preferences** on macOS: `Cmd + ,`).
4. Navigate to **Plugins** -> click gear icon (⚙️) -> **Install Plugin from Disk...**
5. Select the downloaded `.zip` file and restart the IDE.

### For Web Apps / PWAs:
1. Visit **[https://yzentler.github.io/pluginServer/](https://yzentler.github.io/pluginServer/)** and filter by **Web Apps**.
2. Click **Launch Web App ↗** to open the deployed application.
3. In Chrome/Safari/Edge, click the **Install app** icon in the address bar to install it as a standalone desktop app.

### For Gemini Apps:
1. Visit **[https://yzentler.github.io/pluginServer/](https://yzentler.github.io/pluginServer/)** and filter by **Gemini Apps**.
2. Click **Open in Gemini ↗** to launch the shared Gemini Canvas app in your browser.
3. Sign in to your Google account if prompted — no local installation is required.

### For Antigravity Plugins:
1. Visit **[https://yzentler.github.io/pluginServer/](https://yzentler.github.io/pluginServer/)** and filter by **Antigravity**.
2. Click **Download .zip** next to the desired plugin.
3. Extract the `.zip` archive into `~/.gemini/config/plugins/<plugin-name>/` (global) or `.agents/plugins/<plugin-name>/` (workspace-only) so `plugin.json` is at the folder root.
4. Open Antigravity's **Customizations** page to confirm the plugin is discovered and enabled.

### For macOS Apps:
1. Visit **[https://yzentler.github.io/pluginServer/](https://yzentler.github.io/pluginServer/)** and filter by **Mac Apps**.
2. Click **Download .dmg** (or **.zip**) next to the desired application.
3. For `.dmg`: Double-click to mount the disk image, then drag the application into `/Applications`.
4. For `.zip`: Double-click to uncompress the archive, then move the `.app` bundle into `/Applications`.
5. **Gatekeeper Bypass (Unidentified Developer):**
   - *Option A*: Right-click (or Control-click) the application in `/Applications` -> click **Open** -> click **Open** in the prompt.
   - *Option B*: Open Terminal and run `xattr -cr /Applications/<AppName>.app`.

---

## How to Add or Update a Plugin

There are two easy ways to add or update an extension:

### Method 1: Local Packaging & Registry Update (Immediate)

Run these two commands from `pluginServer`:

1. **Package the extension into a zip:**
   ```bash
   zip -r plugins/chrome/<extension-name>.zip /path/to/<extension-folder> -x "*.git*" -x ".DS_Store"
   ```

2. **Register or bump the extension:**
   ```bash
   node --input-type=module -e "
   import { updateRegistryFile } from './scripts/update-registry.js';
   updateRegistryFile('./registry.json', {
     id: '<extension-id>',
     target: 'chrome', // or 'mac', 'intellij', 'webapp', 'gemini', 'antigravity'
     name: '<Extension Name>',
     version: '<new-version>',
     description: '<description>',
     downloadUrl: 'plugins/chrome/<extension-name>.zip' // e.g. 'plugins/mac/<app-name>.dmg'
   });
   "
   ```

3. **Commit and push:**
   ```bash
   git add .
   git commit -m "Add/update <extension-name> to v<new-version>"
   git push
   ```

---

### Method 2: Fully Automated via Git Tags (Zero Secrets Required)

Each repository can have its own GitHub Release workflow (`.github/workflows/release.yml`).

1. In your app or extension repo, tag your commit and push tags:
   ```bash
   git tag v1.0.0
   git push --tags
   ```
2. The GitHub Action in the repo automatically builds and attaches the binary release asset (`.dmg`, `.pkg`, or `.zip`) to a public GitHub Release.
3. Point the `downloadUrl` in `registry.json` to the release asset URL:
   `https://github.com/yzentler/<repo-name>/releases/latest/download/<asset-name>.dmg` (or `.zip`)

---

## Download Count Analytics

The web portal displays live download counts (`📥 <count> downloads`) for each downloadable tool:
- **Automatic GitHub Releases Sync**: Any tool tracked via GitHub Releases has its lifetime download count automatically calculated and synced into `registry.json` via `scripts/sync-releases.js` (and the daily GitHub Action).
- **Live In-Browser Updates**: Visitors clicking **🔄 Check for Updates** will fetch real-time download counts directly from GitHub's Releases API without needing a server or database.



---

## Running Tests

To verify the registry updater logic before committing:

```bash
npm test
```
