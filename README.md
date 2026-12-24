# Hubbard family archive

Private. Open `site/index.html` in a browser (double-click). No server or internet needed.

- `research/BRIEF.md`: evidence rules and data format
- `research/findings/*.json`: the research data, one file per branch. Edit or add files here.
- `research/narrative.md`: text of the Summary view
- `research/rounds/`: report for each round, with open slots and next records
- `research/private/`: living people's dates. Never read by the build. Do not share this folder.
- `research/sources/`: saved copies of web sources
- `site/artifacts/`: record images
- `inbox/`: drop new record images here for the next round

After changing research data, run `node tools/build.js`. It merges everything into `site/data/data.js`, strips living people to a name, and refuses to build if a fact has no source or a link has no grade. Needs Node and ffmpeg.
To share the site, share only the `site` folder, and only after a fresh look at what it says about living relatives.
