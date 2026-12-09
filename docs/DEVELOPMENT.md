# User guide development

All fourteen articles of the [editorial concept](WIKI_CONCEPT.md) now have a first complete content draft, navigation and conceptual graphics. They are reviewable through a public Pages preview, but not approved for final publication until the live UI and visual review is complete.

## Preview locally

With Python 3.12 installed:

```powershell
py -3.12 -m venv .venv-docs
.\.venv-docs\Scripts\python.exe -m pip install -r requirements-docs.txt
.\.venv-docs\Scripts\python.exe -m mkdocs serve
```

Open http://127.0.0.1:8000/. For other platforms, use the equivalent Python virtual-environment interpreter. To validate:

```powershell
.\.venv-docs\Scripts\python.exe -m mkdocs build --strict
.\.venv-docs\Scripts\python.exe scripts/validate-guide.py
```

## Preview without installing MkDocs

Download the **user-guide-preview** artifact from a successful **Validate user guide** Actions run, extract it, open a terminal in the extracted folder, and run:

```powershell
py -m http.server 8000
```

Open http://localhost:8000/. Serve the files rather than opening the HTML directly so navigation and search can load their assets correctly.

## Review checklist

- Read all fourteen pages on desktop and a narrow mobile viewport; review navigation, search and both themes.
- Confirm the actual workflow and wording against the plugin versions installed on a Lyrion 9.1 test server.
- Review each custom SVG for clear labels and appropriate simplification. No graphs are measured optimization results.
- Capture actual screenshots for the first release: Better Call Bliss Extras editor (source/strategy), read-only preview showing reorder and bridging; Library Signals settings and host enablement, the Bliss (Lab) DSTM selector; the duration controls and queue outputs; the three Material route actions; the virtual-library creator, library picker, the four-mode synchronization selector and separate queue-transfer option in Lab 0.11.4 or later, the Material conflict notice if applicable, and Christmas exception; the preference survey and learned matrix controls; ListenBrainz and Last.fm provider choices, MusicBrainz ID coverage, Pro-backed Last.fm source, offline preparation and coverage settings. Capture at a readable scale, anonymize player names, local addresses and private library content when necessary, and give each image useful alt text.
- The reviewed upstream READMEs did not provide these specific UI captures. They are outstanding, not simulated. The conceptual SVGs are included now; add genuine screenshots before approving the relevant practical sections for publication.
- Review the Home page links and all eight added scenario/reference pages, including seasonal player libraries, offline/private use, musical routes and preference learning.

## Public browser preview

The temporary **Publish user guide preview** workflow publishes validated builds of `docs/user-guide` to https://chrober.github.io/lms-plugins/ without merging the branch. Enable Pages with **GitHub Actions** as the source in this repository only. If the `github-pages` environment restricts deployment branches, explicitly allow `docs/user-guide` (retain any existing main rule). Re-run the failed preview workflow after enabling Pages, if necessary. Subsequent documentation pushes trigger the preview automatically. Generated preview HTML includes a noindex directive; it is still publicly accessible, not password protected.

Before final publication, remove `.github/workflows/preview-docs.yml` from the documentation branch and stop preview deployments. The existing main-only manual publishing workflow remains unchanged and replaces the preview at the same project URL after approval. Remove the preview branch's environment permission when it is no longer needed.

## Publish after review

1. Merge an approved documentation PR into main.
2. In this repository only, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. On the default branch, manually dispatch **Publish user guide** with confirmation enabled.
4. Check the deployment URL, navigation, search and asset paths at the project URL. The first approved release deployment is manual; subsequent automatic publishing can be considered separately.

The existing plugin feed, validation workflow and other Pages projects are independent. Do not enable a custom domain or alter another site's configuration for this guide.

## Editorial and visual revision

The guide now has 14 articles, including a separate seasonal listening page. The home page leads with listening scenarios. The desktop illustrations remain local SVGs; functional track-list diagrams and selected pictorial illustrations have narrow-screen versions selected at up to 600px. Dark mode deliberately retains the readable light illustration palettes with a subtle outline rather than inverting semantic colors. Check home headings, seasonal navigation, mobile artwork, and theme switching in the browser before publication. Genuine plugin screenshots remain outstanding.

- Visual review: compare the seasonal, rediscovery and portable icon artwork against the approved warm, flowing icon style. Verify the same motifs on mobile and desktop, the repeated Christmas motif, and unchanged semantic colors in sequence diagrams. The approved original pictorial raster artwork is embedded in the SVG containers; preserve it unchanged.

- Functional diagram style: inspect warm gradients, text contrast, legends, and explicit arrowheads in both desktop and narrow-screen variants. Verify track IDs, bar heights, arrow directions and optional/dashed relationships against the preceding versions. Preserve approved raster artwork unchanged.


## Settings breadcrumb markup

Use this inline HTML inside an existing paragraph, list item or admonition. Keep it on one source line so Markdown list nesting is unaffected. Add another separator and segment for each known hierarchy level. The first segment names the plugin or actual menu entry point. Explain the value to choose outside the breadcrumb. Do not make breadcrumbs clickable or invent missing UI headings.

```html
<span class="settings-path"><span class="settings-segment">Bliss Mixer Lab</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Experimental settings</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Learned matrix and track selection</span></span>
```

Check wrapping at a narrow viewport and both color schemes; verify numbered lists remain intact. Breadcrumb text substitutes for settings-location screenshots, while genuine workflow screenshots can still be useful.

## Track-list illustration standard

Use recognizable vertically stacked track rows for playlist and queue workflows: stable track identities, consistent cover placeholders, position or rank, and concise role labels. Neutral means original/upcoming, sage means current playback, muted gray means played or excluded (label the distinction), teal means new/bridge or the highlighted preferred candidate, and terracotta means destination. Preserve the same illustrative characteristic per track in reorder comparisons. Show base/guided rankings only as conceptual examples, not measured scores or a claim that the host always performs a strict sort. Guidance contributes signals; the host enforces constraints and selects. Show DSTM as successive queue states and distinguish it from fixed-reference playlist extension. Keep mobile alternatives readable and preserve all semantic information. Actual controls are not simulated screenshots. Use the existing mobile figure switch and validator; check desktop/mobile and both themes in the browser.
