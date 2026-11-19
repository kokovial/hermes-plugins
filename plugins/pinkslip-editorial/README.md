# Pink Slip Editorial

A light Hermes Desktop theme with bubblegum-pink chrome, rounded white panels with black outlines, soft cyan selection, and butter-yellow active tabs. It also styles the Sessions and Bots sidebars, Settings, and code blocks. Both appearance modes keep the same light palette.

## Install

From the repository root, on the machine running Hermes Desktop:

```sh
DEST="${HERMES_HOME:-$HOME/.hermes}/desktop-plugins/pinkslip-editorial"
mkdir -p "$DEST"
cp plugins/pinkslip-editorial/plugin.js "$DEST/"
```

Select **Pink Slip Editorial** in **Settings → Appearance**. If it isn't listed, run **Reload desktop plugins** from the command palette. Tested in Desktop v0.23.2. The plugin registers a theme without switching your selection. It requests Bricolage Grotesque from Google Fonts for chat headings, with local fallbacks.

To replace the original **Pink Slip**, select Editorial first, then disable or remove the old `pinkslip` plugin folder. The original is not included here.

[MIT license](LICENSE).
