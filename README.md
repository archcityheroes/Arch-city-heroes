# Arch City Heroes STL website

A responsive, static website for Arch City Heroes STL. It uses plain HTML, CSS and JavaScript, so it can be hosted free on GitHub Pages or Cloudflare Pages and connected to an existing custom domain.

## Before publishing
1. Open `script.js`.
2. Replace `REPLACE_WITH_YOUR_EMAIL` with the email address where you want inquiries delivered.
3. Replace or supplement the illustrated CSS artwork with your approved group logo and event photos when available.
4. Review all wording and confirm the group's contact and social links before launch.

The contact form opens the visitor's email app; it does not store or transmit form submissions on a server.

## Free hosting option: GitHub Pages
1. Create or sign in to a GitHub account.
2. Create a new public repository named `archcityheroes-website`.
3. Upload `index.html`, `styles.css`, and `script.js` to the repository's top level.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. GitHub will provide a temporary `github.io` address after publishing.
7. In GitHub Pages, enter `archcityheroes.com` as the custom domain and save. Also add `www.archcityheroes.com` if you want the www version to work.
8. At the domain's DNS settings (Squarespace Domains), add the DNS records GitHub Pages specifies on its Pages settings screen. DNS changes can take time to propagate. Enable HTTPS after GitHub verifies the domain.

Do not change nameservers or remove existing DNS records unless you understand what they do. Keep any existing email-related MX records.

## Files
- `index.html` — page content
- `styles.css` — layout, colors and responsive design
- `script.js` — mobile menu, year and contact-form email behavior
