# CyberSec | Smit — Cybersecurity Portfolio

A responsive, futuristic cybersecurity portfolio built with plain HTML, CSS, and JavaScript.

## Project structure

```text
cybersec-smit/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Run locally

1. Extract the ZIP file.
2. Open the `cybersec-smit` folder.
3. Double-click `index.html` to open it in your browser.

Recommended: use the VS Code **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.

No build tools, package manager, or framework are required.

## Personalize before publishing

Open `script.js` and edit:

```js
const PROFILE = {
  email: "your-email@example.com",
  github: "https://github.com/YOUR-USERNAME",
  linkedin: "https://www.linkedin.com/in/YOUR-PROFILE/"
};
```

Also update the GitHub and LinkedIn links in the HTML if you add other social links.

## Customize content

- `index.html`: name, bio, skills, project descriptions, certifications, contact details.
- `styles.css`: colors, spacing, typography, responsive breakpoints.
- `script.js`: terminal commands, profile links, contact form behavior.

The skill progress bars are illustrative. Adjust or remove them so they accurately represent your current abilities. Add only certifications you have actually earned.

## Interactive terminal

The terminal is a browser-side simulation with a small allowlist of commands (`help`, `about`, `skills`, `projects`, `contact`, `whoami`, `clear`). It does **not** execute operating-system commands, scan networks, or access the visitor's device.

## Contact form

The form uses a `mailto:` link and opens the visitor's email application. It does not send data to a server. For a production form that submits without an email app, connect a trusted form backend and add spam protection.

## GitHub and deployment

1. Create a GitHub repository, for example `cybersec-smit`.
2. Upload `index.html`, `styles.css`, `script.js`, and `README.md`.
3. In GitHub, open **Settings → Pages**.
4. Choose the deployment branch (usually `main`) and root folder, then save.
5. GitHub Pages will provide your public website URL.

You can also deploy the folder using Netlify or Vercel static hosting.

## Safety and accuracy

Use security tools only on systems and networks you own or have explicit permission to test. Keep project statuses honest (concept, in progress, completed), and never publish passwords, API keys, private IP information, or sensitive screenshots.
