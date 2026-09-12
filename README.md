# Kryzern Portfolio // kryzern.github.io

Minimalist, tech-themed dark mode portfolio for **Ethan Dsouza**. Built with pure vanilla HTML, CSS, and JavaScript. Zero external runtime dependencies, zero build steps required.

## Live Deployment

Configured for GitHub Pages:
- Target repository: `https://github.com/Kryzern/kryzern.github.io`
- Default site URL: `https://kryzern.github.io/`

To push changes to GitHub Pages:

```bash
git add .
git commit -m "feat: initial tech-themed minimalist starter page"
git push -u origin main
```

## Features

- **Novel Dark Mode Aesthetic**: Deep obsidian palette with subtle static technical grid lines and industrial telemetry tags. Strictly zero animated gradients.
- **Bold Typography**: High-contrast, bold display styling for Ethan Dsouza.
- **Built-in Emulated Terminal Drawer**: Press <kbd>T</kbd> or click **CLI** in the header to run commands (`help`, `whoami`, `projects`, `stack`, `education`, `contact`, `clear`).
- **Telemetry Header**: Real-time UTC clock and status indicator.
- **Keyboard Navigation**: Press <kbd>1</kbd> to <kbd>4</kbd> to jump straight to sections, <kbd>T</kbd> to toggle terminal, and <kbd>Esc</kbd> to close drawers.
- **Single-Click Contact**: Instant email copy button with toast feedback.
- **Zero Buzzword Copy**: Plain, factual student engineering tone focusing on concrete systems and tools.
- **Zero Em Dashes**: Clean structural punctuation throughout (`//`, `|`, `:`, `/`).

## Customization

- **Contact Info & Links**: Update `ethan@example.com` and social URLs in `index.html`.
- **Projects**: Edit or add entries in the `<div class="project-ledger">` block in `index.html` and the `commands.projects` map in `app.js`.
- **Coursework & Focus**: Modify the `<div class="academic-ledger">` in `index.html`.

## Local Preview

Serve locally with any static web server:

```bash
# Python 3
python -m http.server 8000

# or Node npx
npx serve .
```

Open `http://localhost:8000` in your browser.
