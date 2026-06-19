# Lan Li Portfolio

This repository contains the complete static portfolio website prepared for GitHub Pages.

## Deploy with GitHub Pages

1. Create an empty GitHub repository.
2. Upload or push every file in this folder to the repository's `main` branch.
3. Open **Settings → Pages** in the GitHub repository.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. Open the **Actions** tab and wait for “Deploy portfolio to GitHub Pages” to finish.

The published URL will normally be:

```text
https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/
```

All website paths are relative, so the site works both as a user site and inside a project repository.

## Local preview

Run this command from the project folder:

```bash
python3 -m http.server 8080
```

Then open <http://127.0.0.1:8080/>.

## Notes

- The portfolio itself is fully static and needs no build step.
- The ElderCare screens included in the portfolio are visual prototype clients. GitHub Pages cannot run their original local Python/AI server.
- Private environment files, server logs, caches, and local launcher scripts are intentionally excluded.
- The Microscale Wonders video was re-encoded below GitHub's 100 MB per-file limit.
