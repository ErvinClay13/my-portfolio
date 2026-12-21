# Ervin Clay Jr — Portfolio

My personal portfolio: **https://ervinclay13.github.io/my-portfolio/**

Built with React and Vite, deployed to GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

## Updating content

All content lives in `src/data/`, so updating the site never means editing layout code:

| File | What it controls |
| --- | --- |
| `profile.js` | Name, headline, about text, links, experience, education |
| `projects.js` | The big app sections (`featured`), the film section (`film`) and the smaller cards (`more`) |
| `skills.js` | Skill groups in the About section |

To add a smaller project, put an image in `src/assets/work/`, import it at the top of `projects.js`, and add an entry to `more`. Update `status` in `featured` when an app launches.

## Deploy

```bash
npm run deploy
```

Builds to `dist/` and publishes it to the `gh-pages` branch.
