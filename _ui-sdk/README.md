# UI SDK on frankc.net

The writing archive uses Vercel UI SDK for the “Show more summaries” toggle. Jekyll renders the archive, links, pagination, featured summaries, and available quiet-card subtitles. The module upgrades a native button and controls the visibility of the quiet-card subtitles. Each archive page starts in its usual compact view. The toggle stays hidden when a page has no additional summaries or the JavaScript cannot load.

## Edit and preview

1. Edit `writing-summaries.js` in this directory, the markup in `../writing/index.html`, and the styles in `../css/writing-summaries.css`.
2. From the repository root run `npm ci --prefix _ui-sdk` and `npm run build --prefix _ui-sdk`. Commit the generated `js/writing-summaries.min.js` with the source. GitHub Pages runs the existing Jekyll build and serves the checked-in bundle. The underscore-prefixed source directory stays out of the published site.
3. Run `JEKYLL_ENV=production bundle exec jekyll build`. Serve `_site` and test `/writing/` and the next page at desktop and mobile widths. Use click, Space, and Enter. Verify that `aria-pressed` tracks visibility and that links and pagination still work. Block the summary bundle and confirm that the archive still works and the control stays hidden. Confirm that an essay page makes no request for this bundle.

## Upgrade or remove

- The Web Components and core packages are pinned at the same beta release. Read the [changelog](https://ui-sdk.dev/docs/changelog) and the installed `node_modules/@ui-sdk/web/docs/llms.txt` before changing them. Update both pins with `npm install --prefix _ui-sdk --save-exact @ui-sdk/web@VERSION @ui-sdk/core@VERSION`. Rebuild, rerun the preview checks, and refresh the bundled Apache 2.0 license from the npm package if it changes.
- Check the transfer cost with `gzip -n -c js/writing-summaries.min.js | wc -c`. At introduction the bundle is about 20 KB gzipped and is requested only by the archive. Review bundle size and browser behavior before adding a component to a shared layout.
- Keep SDK-specific events and imports inside this module. Use the site’s existing tokens and native HTML for links and content. Consider another primitive when a page has interaction state worth managing, such as a keyboard-operated filter.
- Agent snapshots, permissions, and actions are a separate integration. Consider them when there is a specific public task and a way to measure success. This pilot measures the component and archive behavior. It provides no site-specific evidence for the upstream benchmark.
- To roll back, revert the integration commit. For a future local replacement, use a native toggle button that maintains `aria-pressed` and the same visibility contract, then remove the SDK build and generated artifacts.

[Web Components installation](https://ui-sdk.dev/docs/web-components/installation) · [Toggle contract](https://ui-sdk.dev/docs/web-components/components/toggle)
