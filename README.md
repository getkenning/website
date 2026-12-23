# Kenning website

The landing page at [getkenning.vercel.app](https://getkenning.vercel.app):
React, Motion and Lenis, built with Vite.

The hero and the guard section show the desktop app's real windows, not
pictures of them: they are built from the app's own UI sources, which come
from [getkenning/kenning](https://github.com/getkenning/kenning) as the
`kenning` submodule, with Tauri's IPC mocked in `src/app/`.

## Running

```bash
git clone --recurse-submodules https://github.com/getkenning/website
cd website
npm ci --prefix kenning/apps/desktop   # the app's UI packages
npm ci
npm run dev
```

`npm run build` checks the types and writes `dist/`. Vercel builds it with
`vercel.json`; the project is not connected to GitHub, so after a merge deploy
by hand with `vercel deploy --prod`.

`public/og.png` is the picture shown when someone shares the link: the hero at
1200×630, without its buttons. Take it again when the hero changes.

## Showing a newer version of the app

The submodule is pinned to a commit of kenning. To show newer windows:

```bash
git -C kenning fetch
git -C kenning checkout <commit or tag>
git add kenning
git commit -m "build: show the windows of kenning <version>"
```

## Contributing

Commits follow the
[organization's guide](https://github.com/getkenning/.github/blob/main/CONTRIBUTING.md).
Anything visible needs screenshots, before and after, in the pull request.

## Licence

[MIT](LICENSE). The fonts in `src/fonts/` come with their own licences.
