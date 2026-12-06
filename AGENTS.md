# Project Guidelines

## Commit Messages

- Follow Conventional Commits without scope: `<type>: <description>`.
- Use a concise, imperative description in lowercase and omit the trailing period.
- Use an appropriate type such as `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `build`, or `chore`.
- Add a body or footer when needed to explain motivation or reference breaking changes.
- Do not create a commit unless explicitly asked.

## Branches and History

- Keep a linear history: never create merge commits.
- To update a branch with changes from `master`, rebase it onto `master` (`git rebase master` or `git pull --rebase`) instead of merging.
- Pull requests are merged into `master` by rebase only.

## Formatting

- Follow the repository's `.prettierrc`; do not introduce conflicting formatting.
- Current Prettier preferences are `singleQuote: true`, `bracketSpacing: false`, `arrowParens: "avoid"`, `printWidth: 180`, and `endOfLine: "lf"`.
- Format changed files with the project's Prettier version (`yarn prettier --write <files>`) when applicable.
