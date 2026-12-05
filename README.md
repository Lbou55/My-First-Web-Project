# PC Components Project

This project contains two browser-based pages:

- **Storefront:** open [`html/main.html`](html/main.html) to browse the component categories and product pages.
- **Inventory manager:** open [`main.html`](main.html) to add, search, edit, and delete components.

## Run locally

No build step or installation is required. Download or clone the repository and open either page above in a web browser.

Keep the existing folder layout and capitalization:

- `html/` contains the storefront pages.
- `css/` contains the stylesheets.
- `Images/` contains the local images. The capital `I` matters on case-sensitive systems.
- `main.html`, `script.js`, and `style.css` in the project root make up the inventory manager.

The local links and asset references are relative, so you do not need to replace any computer-specific paths. If you move or rename files or folders, update the corresponding relative paths in the HTML.

The inventory manager loads Bootstrap from a CDN, so an internet connection is needed for Bootstrap styling and modal dialogs. Inventory data is saved in the current browser's `localStorage`; it is not shared between browsers or devices.
