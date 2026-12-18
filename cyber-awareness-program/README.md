# Cyber Awareness and Training Program Playbook

[Explore the playbook](https://saltwatercress.github.io/cyber-awareness-playbook/) or [open the monthly Contents library](https://saltwatercress.github.io/cyber-awareness-playbook/contents/).

Thirty guides cover the business case, governance, curriculum, operations, emerging threats, measurement and delivery of an enterprise awareness program. The interactive tools include a maturity assessment, a roadmap, a checklist for simulation approvals and reusable templates.

## Run a monthly campaign

1. Choose a month in **Contents** or follow a link from the [annual calendar](https://saltwatercress.github.io/cyber-awareness-playbook/operate/annual-calendar/).
2. Select **Personalize** to insert the organization name and approved reporting channel. Check the examples and procedures against local policy before distribution.
3. Use **Run plan** to assign the four weeks of work. Copy the **Newsletter** and the chat post under **Team activity** into your internal channels.
4. Open **Webinar** to review the speaker notes. Select **Present** to show just the audience slides. Use the arrow keys to navigate, reveal the answer after the vote and press Escape to exit.
5. Record the outcome and complete the manager update. **Download pack** saves the entire month, including notes and answers, as a standalone HTML file. Use the print button to print only the current material.

Personalization, checklists, saved guides and reading progress stay in the current browser. Share a link such as [July's webinar](https://saltwatercress.github.io/cyber-awareness-playbook/contents/#july-webinar) for the public version. Check the contents of personalized downloads before sharing them.

## Run locally

From the `cyber-awareness-program` directory, use a Python virtual environment and run

```sh
python -m pip install -r requirements.txt
mkdocs serve
```

Open the local URL printed by MkDocs. Run `mkdocs build --strict` to check the production build. Each push to `main` runs [the GitHub Pages workflow](../.github/workflows/deploy.yml).

## Maintain the site

- Edit the guides under `docs/` and the navigation in `mkdocs.yml`. Layout templates are in `overrides/`. Scripts, styles and the locally hosted DM Sans font with its license are in `docs/`.
- Edit [the campaign library](docs/contents/index.md) directly in Markdown. Keep January through December in order. Each section has four materials, four weekly rows and five timed slides. Keep the month IDs and material anchors stable for links from the calendar.
- Preserve the `[Organization]` and `[reporting channel]` placeholders. Use blockquotes for presenter notes and the `answer` container for the poll explanation. Check presentation mode and a downloaded pack after editing.
- Review statistics, links and regulatory references against current sources when updating the guides.
