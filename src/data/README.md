# Film archive data

The files in `src/data/archive/` and the poster artwork in `public/images/` are a vendored snapshot of the fictional course archive.

## Source

- Upstream repository: [glowkeeper/creative-process-software-bootcamp-nov26](https://github.com/glowkeeper/creative-process-software-bootcamp-nov26)
- Upstream directory: `datasets/fictional-film-archive/stage-3-connected-archive`
- Pinned commit: [`0a0c0abef33f88df656447e219741e8750e67dff`](https://github.com/glowkeeper/creative-process-software-bootcamp-nov26/tree/0a0c0abef33f88df656447e219741e8750e67dff/datasets/fictional-film-archive/stage-3-connected-archive)
- Snapshot date: 2026-12-18

The snapshot includes all eight JSON tables from the connected archive and the 170 poster SVGs referenced by `films.json`. CSV exports and the spreadsheet are omitted because they duplicate the JSON tables.

The archive is fictional, course-provided material for this learning prototype. It is not real film data. The upstream archive README permits committing, adapting and publicly deploying the teaching dataset, and no separate licence file was supplied alongside the local copy.

## Updating the snapshot

1. Choose an upstream commit and update the commit reference above.
2. Replace the JSON files in `src/data/archive/` from that commit.
3. Replace all referenced poster files in `public/images/`.
