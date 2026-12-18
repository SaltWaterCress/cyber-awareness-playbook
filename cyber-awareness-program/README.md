# Cyber Awareness and Training Program Playbook

A complete, vendor-neutral guide to building and running an enterprise cyber awareness and training program from the ground up. It covers the business case, frameworks, governance, program design, operations, phishing simulation, handling repeat clickers, metrics, board reporting, roadmap, tooling, and templates.

## Run locally

```
pip install -r requirements.txt
mkdocs serve
```

Then open http://127.0.0.1:8000.

## Publish with GitHub Pages

1. Create a public repository, for example `cyber-awareness-playbook`, and push this folder to the `main` branch.
2. In the repository, go to Settings, then Pages, and set Source to GitHub Actions.
3. Update `site_url` and `repo_url` in `mkdocs.yml` with your GitHub username and repository name.
4. Every push to `main` builds and deploys the site through `.github/workflows/deploy.yml`.

## Editing content

All content lives in the `docs` folder as Markdown. Navigation is defined in `mkdocs.yml`. Statistics and regulatory references should be rechecked against current editions before the site is shared externally.
