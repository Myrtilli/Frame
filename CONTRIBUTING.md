# Contributing

## Issues

Every change starts with an issue on the GitHub Projects board. No issue, no code.

## Branches

- `main` always builds and passes lint. Never push to `main` directly.
- Create a new branch from an up-to-date `main` for each issue:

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

| Type       | When to use                                     |
| ---------- | ----------------------------------------------- |
| `feat`     | new functionality                               |
| `fix`      | bug fix                                         |
| `docs`     | documentation only                              |
| `style`    | formatting, no logic changes                    |
| `refactor` | restructuring code without changing behavior   |
| `test`     | tests                                           |
| `build`    | build setup, dependencies                       |
| `ci`       | GitHub Actions                                  |
| `chore`    | other repository maintenance                    |

Examples:

```
feat(diary): add film entry form
fix(api): handle empty search results
docs: describe npm scripts in README
```

## Pull requests

1. Pull the latest `main` and make sure `npm run lint` and `npm run build` pass.
2. Open a PR into `main` and fill in the template.
3. Put `Closes #<issue-number>` in the PR description so the issue closes on merge.
4. Another team member reviews and merges the PR.
5. Delete the branch after merge.
