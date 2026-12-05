const TARGET_LABELS = {
  gemini: 'Gemini App',
  antigravity: 'Antigravity Plugin',
  webapp: 'Web App',
  mac: 'Mac App'
};

const OPEN_BUTTON_LABELS = {
  gemini: 'Open in Gemini ↗'
};

/**
 * Formats a registry plugin target into its display badge label.
 *
 * @param {string} target
 * @returns {string}
 */
export function formatTargetTag(target) {
  return TARGET_LABELS[target] || target;
}

/**
 * Returns the external launch button label for an openUrl entry.
 *
 * @param {string} target
 * @returns {string}
 */
export function getOpenButtonText(target) {
  return OPEN_BUTTON_LABELS[target] || 'Launch Web App ↗';
}

/**
 * Formats a version string for display, preserving 'live' and avoiding duplicate 'v' prefixes.
 *
 * @param {string|undefined|null} version
 * @returns {string}
 */
export function formatVersionTag(version) {
  if (!version) return '';
  const trimmed = String(version).trim();
  if (!trimmed) return '';
  if (trimmed.toLowerCase() === 'live') return 'live';
  return trimmed.startsWith('v') ? trimmed : `v${trimmed}`;
}

/**
 * Filters registry entries by target category, or returns all entries for 'all'.
 *
 * @param {Array<Object>} plugins
 * @param {string} target
 * @returns {Array<Object>}
 */
export function filterPluginsByTarget(plugins, target) {
  if (!Array.isArray(plugins)) return [];
  if (!target || target === 'all') return plugins;
  return plugins.filter(plugin => plugin.target === target);
}
