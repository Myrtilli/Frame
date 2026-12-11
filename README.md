# Frame

Frame is a team study project for finding films, keeping a watchlist, marking films as watched, and saving ratings and reviews. Swipe recommendations adapt to film genres you rate highly or save in Swipe.

## Team

| Role      | Name     | GitHub                                   |
| --------- | -------- | ---------------------------------------- |
| Team Lead | Kateryna | [@Myrtilli](https://github.com/Myrtilli) |
| Developer | Dmytro   | [@distraw](https://github.com/distraw)   |
| Developer | Mariia   | [@Fukuro0](https://github.com/Fukuro0)   |

- [Project issues](https://github.com/Myrtilli/Frame/issues)
- [Product requirements](docs/PRD.md)

## Tech stack

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- SCSS Modules
- ESLint
- Stylelint
- Prettier, EditorConfig, Husky and lint-staged

## Getting started

Use [Node.js](https://nodejs.org/) 24.15 or newer in the 24.x line and npm. Run these commands from the repository root.

```bash
npm ci
npm run dev
```

The catalog, search, film pages, Swipe and profile work without an account. The header switches between Ukrainian and English and between light and dark themes. Film titles are searchable in both languages. The browser stores your watchlist, viewing history, ratings, reviews and Swipe progress locally.

## Check the app

```bash
npm run lint
npm run lint:styles
npm run build
```

Run `npm run format` to apply Prettier across the project. The pre-commit hook formats and checks staged files.

To test the production build on a phone, run `npm run preview -- --host` after building. Open the printed network URL from a phone on the same Wi-Fi.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
