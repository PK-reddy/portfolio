# Pavan Reddy | Portfolio

Use Node.js 24 and npm. Open the extracted portfolio folder in VS Code, then run these commands from its terminal.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. After editing, run the following commands.

```sh
npm run build
npm run preview
```

Deploy the generated dist directory to a static host over HTTPS. On a Git-based host, select the folder containing package.json, build with npm ci && npm run build and publish dist. No server, API key or database is required. The contact links open the visitor’s email app.

## Structure

- index.html supplies metadata and the React mount point.
- src/main.jsx contains App, Header, Hero, Artwork, About, Background and Contact. App shares the selected role between Hero and Projects. The first matching project moves to the front. Change the initial state from 0 to 1 or 2 to lead with full stack or analysis.
- src/Projects.jsx renders the expandable project grid.
- src/data.js holds contact links, career summaries, learning goals and projects. Each project lists its name, tools, summary, role index, GitHub repository slug and optional internal project label.
- src/style.css controls the responsive grid, typography and illustrative project thumbnails. Cover classes follow the original project array order. Chart shapes are decorative and do not represent measured values.
- public/Resume.pdf is the original downloadable résumé. Review its phone number, email and LinkedIn address before making it public. The site uses the résumé email and the LinkedIn profile export URL.

## Editing and verification

To use a portrait, put a transparent portrait.webp in public and replace the editor div in Artwork with an img using src="./portrait.webp" and alt="" inside the decorative area. Set its width to 85% and align-self to end.

Keep learning goals separate until you can show work. A Playwright test for the role selector can run on GitHub Actions for each pull request. A Power BI report can extend the food waste analysis with country and year filters and documented DAX measures.

Before release, check the three role buttons, eight project cards, repository URLs, phone-sized navigation, email handler, CV download and keyboard focus. Client projects link to experience because no public client code is supplied.
