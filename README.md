# @charm-ux/cui

Coherence + HARMony web components — an extension of [`@charm-ux/fui`](https://github.com/microsoft/charm-fui) with additional components, utilities, and theming.

## Install

```bash
npm install @charm-ux/fui
# or
pnpm add @charm-ux/fui
# or
yarn add @charm-ux/fui
```

## Getting started

### Prerequisites

- **Node.js** `20.19.5` (recommended; see [`.nvmrc`](./.nvmrc)) or `>= 22.12.0`
- **pnpm** `9.x` (`npm install -g pnpm@latest-9` or `brew install pnpm@9`)

### Local development

```bash
pnpm install
pnpm dev          # runs Storybook for the web components
pnpm dev:react    # runs Storybook for the React wrappers
```

## Storybook

Each surface has its own Storybook configuration:

```bash
pnpm storybook:dev        # web components (port 6006)
pnpm storybook:react      # React wrappers (port 6007)
pnpm storybook:build      # builds both static sites
```

## Testing

```bash
pnpm test                       # run all tests
pnpm test:components-single     # run a single component's tests
pnpm test:performance           # run performance tests
pnpm test:watch                 # watch mode
```

## Contributing

We welcome contributions! Please read [`CONTRIBUTING.md`](./CONTRIBUTING.md)
before opening a pull request.

### Changelog & versioning

This project uses [changesets](https://github.com/changesets/changesets) for
versioning and changelog management.

Before opening a PR, add a changeset:

```bash
pnpm changeset
```

The CLI will prompt you for the change type and a short description. Commit
the resulting `.changeset/*.md` file with your PR.

### Code of Conduct

This project has adopted the
[Microsoft Open Source Code of Conduct](https://opensource.microsoft.com/codeofconduct/).
For more information see the [Code of Conduct FAQ](https://opensource.microsoft.com/codeofconduct/faq/)
or contact [opencode@microsoft.com](mailto:opencode@microsoft.com) with any
additional questions or comments.

## Security

If you believe you have found a security vulnerability, please follow the
disclosure guidance in [`SECURITY.md`](./SECURITY.md).

Dependency remediation and unresolved release blockers are tracked in
[`docs/dependency-security.md`](./docs/dependency-security.md).

## License

See [LICENSE](./LICENSE).
