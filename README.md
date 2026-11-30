# Med-Wiki — Personal Clinical Reference & Ward Companion

A lifelong, zero-dependency, Markdown-backed clinical reference built from Year 1–4 medical school notes.

## Folder Structure
- `content/` — **Your source of truth** (plain Markdown `.md` files with YAML frontmatter & `[[WikiLinks]]`). You can also open `content/` directly as an **Obsidian Vault** anytime with zero migration.
- `site/` — The static web app (PWA). Open `site/index.html` directly in any browser on your PC, or host the `site/` folder for free on **GitHub Pages** or **Cloudflare Pages** to use offline on **Windows, iPhone, and iPad**.
- `build.ps1` — Native Windows PowerShell script (zero installs needed) that compiles all `.md` files in `content/` into `site/wiki-data.js`.
- `Source-notes/` — Your exported Year 1 RemNote archive (kept separate from the distilled clinical wiki).

## Quick Usage
1. **Preview locally right now:** Double-click `site/index.html` in File Explorer.
2. **Add or edit a diagnosis:** Edit any `.md` file in `content/` (or copy `content/_TEMPLATE.md`), then run:
   ```powershell
   powershell -ExecutionPolicy Bypass -File build.ps1
   ```
3. **Use on iPhone / iPad offline:** Deploy `site/` to GitHub Pages or Cloudflare Pages, open the URL in Safari, and tap **Share → Add to Home Screen**.
