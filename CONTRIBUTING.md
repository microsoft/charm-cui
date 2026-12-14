# Contributing

Thanks for your interest in contributing to **@charm-ux/cui**! This document
covers the basics for getting your change reviewed and merged.

## Contributor License Agreement (CLA)

This project welcomes contributions and suggestions. Most contributions require
you to agree to a Contributor License Agreement (CLA) declaring that you have
the right to, and actually do, grant us the rights to use your contribution.
For details, visit <https://cla.opensource.microsoft.com>.

When you submit a pull request, a CLA bot will automatically determine whether
you need to provide a CLA and decorate the PR appropriately (e.g., status
check, comment). Simply follow the instructions provided by the bot. You will
only need to do this once across all repos using our CLA.

## Code of Conduct

This project has adopted the [Microsoft Open Source Code of Conduct](https://opensource.microsoft.com/codeofconduct/).
For more information see the [Code of Conduct FAQ](https://opensource.microsoft.com/codeofconduct/faq/)
or contact [opencode@microsoft.com](mailto:opencode@microsoft.com) with any additional questions or comments.

## Development workflow

1. **Fork & clone** the repo, then create a feature branch off `main`.
2. Install deps: `pnpm install`.
3. If running browser tests, complete the optional [browser setup](#browser-setup).
4. Make your changes.
5. Build before running the checks locally, as in CI:
   ```bash
   pnpm build         # generates the files loaded by tests
   pnpm verify        # lint + prettier check
   pnpm test          # full test suite
   ```
6. Run `pnpm changeset` for consumer-facing changes and commit the generated
   `.changeset/*.md` file. For changes that are not shipped in the package
   (such as repository tooling or CI), ask a maintainer to apply `no-changeset`
   to the PR instead.
7. Push your branch and open a pull request against `main`.

### Browser setup

`pnpm install` only installs package dependencies; it does not install Playwright
browsers or system packages. Browser setup is only needed to run browser tests,
and must be repeated when the Playwright version changes.

To keep browser downloads local to this checkout instead of changing the shared
user cache, set this variable before installing browsers and keep it set when
running `pnpm test`:

```bash
export PLAYWRIGHT_BROWSERS_PATH=0
```

In PowerShell, use `$env:PLAYWRIGHT_BROWSERS_PATH = '0'` instead.

Install the browsers used by the test runner:

```bash
pnpm exec playwright install chromium firefox webkit
```

On Linux, if browser system libraries are missing, install them explicitly:

```bash
pnpm exec playwright install-deps chromium firefox webkit
```

The Linux system-dependency command can invoke `sudo` and the system package
manager; run it only with permission to change the machine. CI installs browsers
and system dependencies explicitly with `playwright install --with-deps`.

### Line endings

Git checks out text files with LF line endings, including on Windows with
`core.autocrlf=true`, to match Prettier. Use Node 24 LTS and pnpm 9.15.9, as pinned
in `.nvmrc` and `package.json`, respectively, and used by CI. Run `nvm use` to
select the pinned Node version. Run `corepack enable` to use the pinned pnpm
version, or install it with `npm install -g pnpm@9.15.9`.

The repository's `.npmrc` shortens pnpm virtual-store directory names so Node
can resolve build dependencies within Windows path limits. No global setting
or registry override is needed.

### Generated metadata

Keep `custom-elements.json` and `custom-element-jsx.d.ts` committed; they ship
with the package. The analyzer uses repository-relative, forward-slash paths
so Windows builds do not introduce machine-specific paths or ordering changes.
Run `pnpm build` and review any generated metadata changes before committing.
A build with no source or dependency changes should leave `git status` clean.
Run `pnpm test:manifest` when changing the analyzer's path handling.

## Reporting issues

- **Bugs / feature requests**: open a [GitHub issue](https://github.com/microsoft/charm-cui/issues).
- **Security vulnerabilities**: do **not** open a public issue. Follow the
  process in [`SECURITY.md`](./SECURITY.md).

## License

By contributing, you agree that your contributions will be licensed under the
[MIT License](./LICENSE).

## Copyright headers

- Contributors can add their own copyright header to their original contributions, as well as to files they modify and contribute back to the Microsoft OSS project.

## GitHub Actions maintenance

Pin actions to full commit SHAs with readable version comments. When updating a
pin, verify the commit in the action's upstream repository and check any nested
action references. The Pages uploader must also pin its nested artifact action;
review archive behavior changes when upgrading it.

Release installs must use `pnpm install --frozen-lockfile`. Keep packed-package
checks in the CI build job, alongside manifest and generated-metadata checks.

Scope workflow tokens to the permissions required by each job. Release needs
`contents: write` to push the release branch and `id-token: write` for npm trusted
publishing; release pull requests are opened manually. Storybook builds use
`contents: read` and `pages: read`; only the Pages deployment job receives
`pages: write` and `id-token: write`.
