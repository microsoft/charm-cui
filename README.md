# @charm-ux/cui

Coherence + HARMony web components — an extension of [`@charm-ux/fui`](https://github.com/microsoft/charm-fui) with additional components, utilities, and theming.

## Install

```bash
npm install @charm-ux/cui
# or
pnpm add @charm-ux/cui
# or
yarn add @charm-ux/cui
```

## Getting started

### Prerequisites

- **Node.js** `20.19.5` (recommended; see [`.nvmrc`](./.nvmrc)) or `>= 22.12.0`
- **pnpm** `9.15.9`, pinned in `package.json` (`corepack enable` or `npm install -g pnpm@9.15.9`)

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
pnpm build && pnpm test:package  # verify exports in the packed package
pnpm test:components-single     # run a single component's tests
pnpm test:performance           # run performance tests
pnpm test:watch                 # watch mode
```

### JSX declarations

For custom-element JSX types, include the supported
`@charm-ux/cui/custom-elements-jsx.d.ts` entry in a `.d.ts` file included by
your project:

```typescript
/// <reference types="@charm-ux/cui/custom-elements-jsx.d.ts" />
```

This entry requires `moduleResolution: "node16"`, `"nodenext"`, or `"bundler"`
so TypeScript follows package exports. Legacy `"node"`/`"node10"` resolution
does not resolve this entry. The reference adds JSX types without restricting
automatic inclusion of installed `@types` packages.

The plural public entry resolves to the generated `custom-element-jsx.d.ts`
file in the package. The package regression checks this entry and every
explicit, non-wildcard export target in a real tarball after building.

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

## License

See [LICENSE](./LICENSE).

## Trademarks

This project may contain trademarks or logos for projects, products, or services.
Authorized use of Microsoft trademarks or logos is subject to and must follow
[Microsoft's Trademark & Brand Guidelines](https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks/usage/general).
Use of Microsoft trademarks or logos in modified versions of this project must not
cause confusion or imply Microsoft sponsorship. Any use of third-party trademarks
or logos are subject to those third-party's policies.
