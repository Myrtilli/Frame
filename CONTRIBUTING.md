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

1. Pull the latest `dev` and make sure `npm run lint` and `npm run build` pass.
2. Open a PR into `dev` and fill in the template.
3. Put `Closes #<issue-number>` in the PR description to link the issue. GitHub closes issues automatically only on merges into `main`, so close the issue by hand after the PR is merged into `dev`.
4. Another team member reviews and merges the PR.
5. Delete the branch after merge.

When a stage is finished, the team lead opens a PR from `dev` into `main`.
