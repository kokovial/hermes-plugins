import { THEMES_AREA } from '@hermes/plugin-sdk'

const id = 'pinkslip-editorial'
const ink = '#171416'
const pink = '#FE8BC2'
const paper = '#FEFEFE'
const cyan = '#45DCFB'
const yellow = '#FFF395'
const neutral = '#F0EEEF'
const muted = '#595257'
const root = `:root[data-hermes-theme="${id}"]`
const chat = `${root} [data-chat-surface]`
const botsPane = `${root} div.h-full.flex-col:has(> [data-slot="bots-roster"])`
const searchField = 'div.inline-flex:has(> input[type="text"])'
const sessionSearchRow = `${root} [data-tour="sessions-sidebar"] > [data-slot="sidebar-content"] > div:has(> div.inline-flex > input[type="text"])`
const sessionSearch = `${sessionSearchRow} > ${searchField}`
const botSearchRow = `${botsPane} > div:has(> div.inline-flex > input[type="text"])`
const botSearch = `${botSearchRow} > ${searchField}`
const sidebarSearch = `:is(${sessionSearch}, ${botSearch})`
// OverlayNav is shared by several screens; these two links identify Settings.
const settings = `${root} div:has(> aside[data-tour="overlay-nav"] button[data-tour="nav-config:appearance"]):has(> aside[data-tour="overlay-nav"] button[data-tour="nav-config:model"])`
const themeField = `${root} [id="setting-field-appearance.theme"]`
const themeCard = `${themeField} [class~="xl:grid-cols-3"] > .group > button:has(> .h-20)`

const colors = {
  background: '#FCF9FB', foreground: ink,
  card: paper, cardForeground: ink,
  muted: neutral, mutedForeground: muted,
  popover: paper, popoverForeground: ink,
  primary: ink, primaryForeground: paper,
  secondary: cyan, secondaryForeground: ink,
  accent: yellow, accentForeground: ink,
  border: '#A0979C', input: paper,
  ring: ink, midground: '#11647A', midgroundForeground: paper, composerRing: ink,
  destructive: '#AF1939', destructiveForeground: paper,
  sidebarBackground: pink, sidebarBorder: '#C6B9C0',
  userBubble: '#FFF9D4', userBubbleBorder: ink
}

const nightPlum = '#171218'
const nightChat = '#000000'
const nightInk = '#FFFFFF'
const night = {
  background: nightPlum, foreground: nightInk,
  card: nightChat, cardForeground: nightInk,
  muted: '#392735', mutedForeground: '#D8BDCD',
  popover: nightPlum, popoverForeground: nightInk,
  primary: '#8EE1EC', primaryForeground: '#171218',
  secondary: '#28444E', secondaryForeground: nightInk,
  accent: '#D6AF64', accentForeground: '#251B14',
  border: '#857580', input: nightPlum,
  ring: '#8EE1EC', midground: '#8EE1EC', midgroundForeground: '#171218', composerRing: '#8EE1EC',
  destructive: '#F48A9B', destructiveForeground: '#25141B',
  sidebarBackground: nightPlum, sidebarBorder: '#857580',
  userBubble: '#302630', userBubbleBorder: '#857580'
}

const theme = {
  name: id,
  label: 'Pink Slip Editorial',
  description: 'White editorial panels with ink rules, a bubblegum frame and candy-colored controls',
  colors,
  darkColors: night,
  typography: {
    fontUrl: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&display=swap'
  },
  customCSS: `
${root} {
  --ps-ink: ${ink};
  --ps-rule: var(--ps-ink);
  --ps-bubble: #FFF9D4;
  --ps-send-hover: #9EEBFC;
  --ps-composer: var(--ps-paper);
  --ps-pink: ${pink};
  --ps-row-selected: #B5EDF5;

  --ps-code: #E4F8FC;
  --ps-paper: ${paper};
  --ps-cyan: ${cyan};
  --ps-yellow: ${yellow};
  --ps-neutral: ${neutral};
  --ui-text-tertiary: ${muted};
  --ui-text-quaternary: #6B6268;
  --conversation-scaffold-meta: #6B6268;
  --ui-row-active-background: #FFD0E7;
  --ui-row-hover-background: #F5E5ED;
}
${root}[data-hermes-mode="dark"] {
  --ps-ink: ${night.foreground};
  --ps-rule: ${night.border};
  --ps-pink: ${night.background};
  --ps-paper: ${night.card};
  --ps-bubble: ${night.userBubble};
  --ps-composer: ${night.input};
  --ps-row-selected: #28444E;
  --ps-code: #24333C;
  --ps-cyan: #315A67;
  --ps-send-hover: #386675;
  --ps-yellow: #5D4A2C;
  --ui-text-primary: ${night.foreground};
  --ui-text-tertiary: ${night.mutedForeground};
  --ui-text-quaternary: #BDA1B3;
  --conversation-scaffold-meta: #BDA1B3;
  --ui-row-active-background: #28444E;
  --ui-row-hover-background: #24333C;
}

/* Paint the full top-edge header, including the blank space beneath the
   fixed right controls. Keep the buttons and drag regions transparent. */
${root} [data-tree-group][data-window-top="true"] > [data-panel-header] {
  background-color: var(--ps-pink);
}
${root} [data-tree-group][data-window-top="true"] > [data-panel-header] :is([data-slot="pane-tab"], button),
${root} [data-titlebar-cluster] button {
  color: var(--ps-ink);
}
${root} [data-slot="pane-tab"][role="tab"][data-active="true"] {
  --tab-bg: var(--ps-yellow);
}
${root} :is([data-slot="profile-rail"], [data-slot="statusbar"]),
${root} :is([data-slot="profile-rail"], [data-slot="statusbar"]) :is(button, a, span, svg) {
  color: var(--ps-ink);
}

/* Give the shortcuts and session list matching paper cards. */
${root} [data-tour="sessions-sidebar"] > [data-slot="sidebar-content"] > [data-slot="sidebar-group"]:first-child [data-slot="sidebar-menu"],
${root} [data-tour="sessions-sidebar"] > [data-slot="sidebar-content"] > [data-sessions-mode],
${root} [data-slot="bots-roster"] {
  background: var(--ps-paper);
  border: 2px solid var(--ps-rule);
  border-radius: 12px;
  padding: 4px;
}
/* Match the shortcut label hook in the packaged renderer. Seed the native
   hover token on the button itself so its utility paints the right color. */
${root} [data-tour="sessions-sidebar"] button:has([data-tour^="sidebar-nav-"]):not([aria-disabled="true"]) {
  --ui-control-hover-background: var(--ps-row-selected);
}
${root} [data-tour="sessions-sidebar"] button:has([data-tour^="sidebar-nav-"]):not([aria-disabled="true"]):is(:hover, :focus-visible) {
  --sidebar-accent: var(--ps-row-selected);
  --ui-control-active-background: var(--ps-row-selected);
  background-color: var(--ps-row-selected) !important;
}

/* Paint the Bots pane including its toolbar, not just the scroll area. */
${botsPane} {
  background-color: var(--ps-pink);
}
${botsPane} > div:where(:first-child, :has(> div.inline-flex > input[type="text"])) :is(span, button, svg) {
  color: var(--ps-ink);
}
${sessionSearchRow} {
  padding-inline: 0;
}
${sessionSearch},
${botSearchRow} {
  box-sizing: border-box;
  padding-inline: 8px;
  border: 2px solid var(--ps-rule);
  border-radius: 8px;
  background-color: var(--ps-paper);
}
${sessionSearch} {
  width: 100%;
}
${botSearchRow} {
  /* Share the roster's outer inset; the filter stays inside the search box. */
  margin: 0 10px 4px;
  padding-block: 0;
}
${botSearch} {
  border: 0;
  padding-inline: 0;
}
${sidebarSearch} {
  opacity: 1 !important;
}
${sessionSearch}:focus-within,
${botSearchRow}:focus-within {
  outline: 2px solid var(--ps-ink);
  outline-offset: 1px;
}
${sidebarSearch} :is(input, svg, button),
${sidebarSearch} input::placeholder {
  color: var(--ps-ink);
  opacity: 1;
}

${root} [data-slot="bots-roster"] {
  margin: 4px 10px 8px;
  --ui-row-active-background: var(--ps-row-selected);
}

${root} [data-sessions-mode] .row-hover:not([data-glass-opaque]) {
  --ui-row-hover-background: var(--ps-code);
}
${root} [data-sessions-mode] .row-hover:not([data-glass-opaque])[class~="bg-(--ui-row-active-background)"],
${root} [data-slot="bots-roster"] button[class~="bg-(--ui-row-active-background)"] {
  background-color: var(--ps-row-selected);
}
/* The bot and group rows share the native hover utility. Leave the section
   headings and the avatars' own chrome alone. */
${root} [data-slot="bots-roster"] button:is([data-roster-key], [class~="gap-2.5"][class~="hover:bg-(--chrome-action-hover)"]):not([class~="bg-(--ui-row-active-background)"]):is(:hover, :focus-visible) {
  background-color: var(--ps-code);
}

/* Settings keeps its native scroll regions and responsive navigation. */
${settings} {
  background-color: var(--ps-pink);
}
${settings} > :is(aside[data-tour="overlay-nav"], main) {
  box-sizing: border-box;
  margin-block: 10px;
  height: auto;
  min-height: 0;
  background-color: var(--ps-paper);
  border: 2px solid var(--ps-rule);
  border-radius: 12px;
}
${settings} > aside[data-tour="overlay-nav"] {
  margin-inline: 10px 0;
}
${settings} > main {
  width: calc(100% - 20px);
}
${settings} > aside[data-tour="overlay-nav"] button.row-hover:not([aria-current="page"]):is(:hover, :focus-visible) {
  background-color: var(--ps-code);
  --chrome-action-hover: var(--ps-code);
}
${settings} > aside[data-tour="overlay-nav"] button[aria-current="page"] {
  background-color: var(--ps-row-selected);
  border-color: transparent;
}
${themeCard} {
  background-color: var(--ps-paper);
  border: 2px solid var(--ps-rule);
  border-radius: 12px;
}
${themeCard}:not(.border-primary):is(:hover, :focus-visible) {
  background-color: var(--ps-code);
}
${themeCard}.border-primary {
  background-color: var(--ps-row-selected);
  --tw-ring-color: transparent;
}
${themeField} button[aria-pressed="true"] {
  background-color: var(--ps-yellow);
}

/* One continuous sheet, not a card around every turn. Preserve the host's
   viewport, scroll anchoring, sticky prompt and composer layout. */
${chat} {
  --ps-frame-inset: clamp(4px, 0.85vw, 12px);
  background: var(--ps-pink);
}
${chat} [data-slot="composer-bounds"] {
  --ui-chat-surface-background: var(--ps-paper);
  background: var(--ps-paper);
  border: 2px solid var(--ps-rule);
  border-radius: 16px;
  margin: var(--ps-frame-inset);
}

/* The dock is a sibling of the inset sheet and is positioned relative to
   the full chat surface. Clear the sheet's border without affecting popouts. */
${chat}:not([data-hud-shell] *) {
  --ps-dock-inset: calc(var(--ps-frame-inset) + 12px);
  --composer-shell-pad-block-end: max(0.625rem, var(--ps-dock-inset));
}
${chat}:not([data-hud-shell] *) :is(
  [data-slot="composer-dock"]:not([data-popped-out]),
  [data-slot="composer-root"]:has(> .composer-fallback-surface)
) {
  max-width: calc(100% - 2 * var(--ps-dock-inset));
}

${chat} .composer-human-message[data-slot],
${chat} [data-slot="aui_user-bubble-actions"] .composer-human-message {
  --dt-user-bubble: var(--ps-bubble);
  border-color: var(--ps-rule);
  border-radius: 10px;
}
${chat} [data-slot="composer-root"],
${chat} [data-slot="composer-dock"] [data-slot="composer-root"][data-thread-scrolled-up] {
  --composer-fill: var(--ps-composer);
}
${chat} [data-slot="composer-surface"] {
  background: var(--ps-composer);
  border-color: var(--ps-rule) !important;
  border-radius: 12px;
}
${chat} [data-slot="composer-surface"]:has([data-slot="composer-rich-input"]:focus-visible) {
  box-shadow: inset 0 0 0 2px var(--ps-cyan);
}
${chat} [data-slot="composer-surface"] button[type="submit"]:enabled {
  background: var(--ps-cyan);
  color: var(--ps-ink);
  border: 1px solid var(--ps-rule);
  border-radius: 8px;
}
${chat} [data-slot="composer-surface"] button[type="submit"]:enabled:hover { background: var(--ps-send-hover); }
${chat} [data-slot="composer-surface"] button[type="submit"]:focus-visible {
  outline: 2px solid var(--ps-ink);
  outline-offset: 2px;
}
${chat} [data-slot="aui_assistant-message-content"] :is(h1, h2, h3) {
  font-family: "Bricolage Grotesque", "Avenir Next", system-ui, sans-serif;
  font-weight: 800;
  letter-spacing: -0.025em;
}
${chat} [data-slot="aui_assistant-message-content"] :is([data-slot="code-card"], .aui-md-table) {
  border: 1px solid var(--ps-rule);
  border-radius: 8px;
}
${chat} :is([data-slot="aui_assistant-message-content"] [data-slot="code-card"], [data-slot="aui_user-fence"]) {
  background-color: var(--ps-code);
  --expandable-fade-from: var(--ps-code);
}
${root} [data-slot="butterbar"][data-tone="warn"] {
  background: var(--ps-yellow);
  color: var(--ps-ink);
}
${root} ::selection { background: var(--ps-cyan); color: var(--ps-ink); }
${root}[data-hermes-mode="dark"] :is([data-slot="pane-tab"][data-active="true"], [id="setting-field-appearance.theme"] button[aria-pressed="true"], [data-slot="butterbar"][data-tone="warn"]) {
  color: #FFE0A0;
}
`
}

export default {
  id,
  name: 'Pink Slip Editorial Theme',
  register(ctx) {
    ctx.register({ id: 'theme', area: THEMES_AREA, data: theme })
  }
}
