# Navigation Link URL Converter

A small Chrome, Edge, Brave, and other Chromium-browser extension that replaces visible link text with the link's actual destination URL.

This is useful when course pages, documentation pages, or exported notes show descriptive navigation text but you need the raw URL for copying, auditing, or sharing.

## Example

Before:

```text
IAM roles for Cloud Storage
```

After:

```text
https://docs.cloud.google.com/storage/docs/access-control/iam-roles
```

The link remains clickable. Only the visible text changes.

## Install

1. Download or clone this repository.
2. Open your browser's extension page:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
   - Brave: `brave://extensions`
3. Turn on **Developer mode**.
4. Click **Load unpacked**.
5. Select the folder that contains this repository.
6. Refresh the page where you want links converted.

## How To Use

Once installed, the extension runs automatically.

It converts visible `http` and `https` links on the current page from descriptive text into the resolved absolute URL. For example, a relative link like `/storage/docs/access-control/iam-roles` is displayed as the full URL for that page's domain.

The extension also watches for links that are added after the page loads, which helps on learning-management systems and other sites that render content dynamically.

## What It Changes

- Converts visible text links to their destination URLs.
- Keeps each link clickable.
- Preserves the original label in the browser tooltip where possible.
- Ignores empty links, same-page `#anchor` links, image-only links, `mailto:`, `tel:`, and other non-web links.
- Does not change the website's saved source content; it only changes what your browser displays while the extension is active.

## Privacy

This extension does not collect, store, transmit, or sell data.

It has no background worker, no network calls, no analytics, and no extension storage. The content script only reads links already present in the page and rewrites their visible text in your browser.

## Troubleshooting

If links do not change:

1. Refresh the page after loading the extension.
2. Confirm the extension is enabled on your browser's extension page.
3. If testing on a local `file://` page, open the extension details and enable **Allow access to file URLs**.
4. If the page is inside an iframe, refresh the full browser tab.

If a page layout looks cramped after conversion, that is usually because raw URLs are longer than the original link labels. The included CSS allows long URLs to wrap instead of overflowing.

## Development

There is no build step. The extension is plain Manifest V3 JavaScript and CSS.

Useful checks:

```powershell
node --check .\content.js
node -e "JSON.parse(require('fs').readFileSync('manifest.json','utf8')); console.log('manifest ok')"
```

## Files

- `manifest.json`: extension manifest.
- `content.js`: link-conversion content script.
- `styles.css`: wrapping behavior for long URLs.

## License

MIT
