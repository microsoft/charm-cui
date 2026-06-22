# Changesets

This repository uses Changesets to track version and release changes.

## Workflow

1. Add a changeset for each user-facing change:

```bash
pnpm changeset
```

2. When preparing a release, apply version updates:

```bash
pnpm version-packages
```

3. Publish packages:

```bash
pnpm release
```

## Notes

- `changelog` generation is disabled in `.changeset/config.json`.
- Use changeset files in this folder as the source of release notes instead of manually editing `CHANGELOG.md`.
