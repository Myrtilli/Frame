# Contributing

## Issues

Every change starts with an issue on the GitHub Projects board. No issue, no code.

## Branches

- `main` holds stable, finished work. It changes only through a PR from `dev`.
- `dev` is the working branch. All feature branches are merged into it.
- Never push to `main` or `dev` directly. Both must always build and pass lint.
- Create a new branch from an up-to-date `dev` for each issue:

  ```
  feature/<issue-number>-<short-name>
  ```

  Example: `feature/9-path-aliases`.

- Use lowercase Latin letters and hyphens in branch names.

## Commits

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):

```
<type>(<scope>): <what was done>
```

The scope is optional. Main types:

| Type       | When to use                                  |
| ---------- | -------------------------------------------- |
| `feat`     | new functionality                            |
| `fix`      | bug fix                                      |
| `docs`     | documentation only                           |
| `style`    | formatting, no logic changes                 |
| `refactor` | restructuring code without changing behavior |
| `test`     | tests                                        |
| `build`    | build setup, dependencies                    |
| `ci`       | GitHub Actions                               |
| `chore`    | other repository maintenance                 |

Examples:

```
feat(diary): add film entry form
fix(api): handle empty search results
docs: describe npm scripts in README
```

## Styles

### Responsive

- Pages work from 360 px to 1440 px wide, with no horizontal scroll.
- Check at 360, 768 and 1280 px in DevTools.
- Use flexbox or grid, `rem` and `%`. No fixed widths.
- Breakpoints come from `src/styles/_variables.scss`.

### One design

- Colors, fonts and spacing come only from `src/styles/_variables.scss`.
  No hex colors in components.
- A new value goes into `_variables.scss` first, for both themes.
- Check every change in the light and the dark theme.
- Text contrast is at least 4.5:1.

## Local checks

Install dependencies with `npm ci` to set up Husky. Before committing, lint-staged applies Prettier and runs ESLint or Stylelint on the relevant staged files. Run `npm run format` if you need to format the project outside a commit.

## Pull requests

1. Pull the latest `dev` and make sure `npm run lint`, `npm run lint:styles` and `npm run build` pass.
2. Open a PR into `dev` and fill in the template.
3. Put `Closes #<issue-number>` in the PR description to link the issue. GitHub closes issues automatically only on merges into `main`, so close the issue by hand after the PR is merged into `dev`.
4. Another team member reviews and merges the PR.
5. Delete the branch after merge.

When a stage is finished, the team lead opens a PR from `dev` into `main`.
