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
3. Make your changes.
4. Run the checks locally:
   ```bash
   pnpm verify        # lint + prettier check
   pnpm test          # full test suite
   ```
5. Push your branch and open a pull request against `main`.

### Dependency updates

Dependabot checks npm dependencies weekly, with up to six open version-update
pull requests. To reduce competing changes to `pnpm-lock.yaml`, its configuration
in [`.github/dependabot.yml`](./.github/dependabot.yml) follows
[Fluent UI's grouping approach](https://github.com/microsoft/fluentui/blob/master/.github/dependabot.yml):

- Development dependencies share one group for minor and patch updates;
  major upgrades remain individual pull requests.
- Minor and patch security updates share a separate group across development and
  production dependencies. Major security updates remain individual.
- Routine production-dependency updates remain enabled as individual pull
  requests, unlike Fluent UI's production-update policy.

CUI has no separate coordinated Storybook group. Dependabot uses the first
matching group; if a coordinated group is added later, keep it before the broader
development-dependency group.

Grouping reduces lockfile conflicts but cannot eliminate them or repair existing
conflicting pull requests. If a dependency pull request conflicts after another
update merges, comment `@dependabot rebase` on the affected pull request and merge
updates sequentially. Avoid hand-merging the generated lockfile or resolving
conflicts by taking an entire side. This configuration takes effect on `main`
after merge.

## Reporting issues

- **Bugs / feature requests**: open a [GitHub issue](https://github.com/microsoft/charm-cui/issues).
- **Security vulnerabilities**: do **not** open a public issue. Follow the
  process in [`SECURITY.md`](./SECURITY.md).

## License

By contributing, you agree that your contributions will be licensed under the
[MIT License](./LICENSE).

## Copyright headers

- Contributors can add their own copyright header to their original contributions, as well as to files they modify and contribute back to the Microsoft OSS project.
