# Pink Slip Editorial

A Hermes Desktop theme with two palettes. **Light** pairs bubblegum-pink chrome with outlined white panels, soft cyan selection, and butter-yellow active tabs. **Dark** uses the Black Chat palette: a near-black plum frame, pure black chat panels, white text, muted teal selection, and warm gold active tabs. Both modes style the Sessions and Bots sidebars, Settings, and code blocks.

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
