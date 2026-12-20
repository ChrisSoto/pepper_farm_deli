# Pepper Farm Deli New Site Workflow

- The active website is in `New Site/`. Make website changes there.
- Do not run or edit the legacy Eleventy site at the project root for active-site work.
- Run the New Site locally on port 5050 with `npx next dev --webpack -p 5050` from `New Site/`.
- GitHub is used for source backup and version history. Commit and push changes to the intended GitHub branch when requested.
- Do not open a pull request as part of the normal workflow. Pushing to GitHub does not deploy the website.
- Deploy the New Site to Google Cloud Run manually only when the user requests a deployment. Follow the release steps in `New Site/README.md`.
- Blog articles are stored in `New Site/data/content.json`. The homepage automatically displays the three newest articles by date.
