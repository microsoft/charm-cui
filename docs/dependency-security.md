# CUI dependency security

Assessment date: November 20, 2026. Tracks
[ADO 2368](https://dev.azure.com/charm-pilot/charm-pilot/_workitems/edit/2368);
release decisions remain with the authorized owners of
[readiness 2331](https://dev.azure.com/charm-pilot/charm-pilot/_workitems/edit/2331)
and [release tracking 2332](https://dev.azure.com/charm-pilot/charm-pilot/_workitems/edit/2332).
FUI/Core remediation is separate and is not included here.

## Refreshed inventory and remediation

`gh api --paginate 'repos/microsoft/charm-cui/dependabot/alerts?state=open&per_page=100'`
returned **64 open alerts: 1 critical, 40 high, 18 medium, 5 low**.
There are 46 distinct advisories across 21 packages: 62 development alerts and
2 runtime alerts for the same TipTap advisory in the manifest and lockfile.
Development dependencies still expose the build and test chain to risk.

The baseline lockfile at `29740b3` matches every returned alert's vulnerable
range. The updated lockfile removes the affected versions for **54 alerts:
1 critical, 36 high, 13 medium, 4 low**. The remaining **10 alert references**
are listed below. These are local lockfile results, not a claim that GitHub has
closed alerts before the change reaches the default branch.

| Package or dependency path                | Change                                                                                                                                                                                         | GitHub alert numbers covered                                           |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `npm-run-all -> shell-quote`              | Same-major override to 1.11.0                                                                                                                                                                  | 12, 26                                                                 |
| `brace-expansion`                         | Vulnerable-range overrides to 1.1.21, 2.1.7 and 5.0.12                                                                                                                                         | 23, 29, 30, 34, 35, 38, 41, 43, 44, 72, 73, 76, 77, 78, 79, 80, 81, 82 |
| `js-yaml`                                 | Same-major overrides to 3.15.2 and 4.3.2                                                                                                                                                       | 22, 28, 42, 45, 67, 68                                                 |
| `ws`, `tar-fs`                            | Same-major overrides to 7.5.11/8.22.1 and 3.1.2                                                                                                                                                | 2, 4, 5, 6, 8, 14, 15                                                  |
| `browserslist`, `nanoid`                  | Same-major overrides to 4.28.7 and 3.3.18                                                                                                                                                      | 47, 49, 53, 54                                                         |
| `@babel/core`, `baseline-browser-mapping` | Same-major overrides to 7.29.6 and 2.11.0                                                                                                                                                      | 16, 62                                                                 |
| Web Test Runner family                    | Update runner to 0.20.2, commands to 0.9.0, JUnit reporter to 0.8.0 and Playwright launcher to 0.11.1; removes `ip`                                                                            | 1                                                                      |
| `@web/dev-server-esbuild`                 | Pin 1.0.4, which uses esbuild 0.25 instead of vulnerable 0.17; 1.0.5 uses a separately affected 0.27 line                                                                                      | 3                                                                      |
| `web-test-runner-performance`             | Update to 0.4.0; removes the older nested runner and Rollup style/minification chain, including `serialize-javascript`, `svgo`, `colord`, `decode-uri-component` and `postcss-selector-parser` | 7, 9, 31, 50, 51, 52, 64, 65, 66, 105, 112, 113, 116                   |

The overrides select vulnerable ranges, rather than replacing every version or
forcing unrelated major upgrades. Remove an override when all introducing
dependencies resolve to patched versions without it. Runtime dependency
declarations, including `@charm-ux/fui`, remain unchanged.

The performance plugin's exported configuration functions are preserved, but
its bundler changes from Rollup to Rolldown/lightningcss. Development now
requires the repository's pinned Node 20.19.5 or a compatible newer version;
the latest Web Test Runner 1.x line requires Node 22 and is not selected.
There are no committed `*.performance.ts` tests, so plugin execution needs a
separate smoke check rather than claiming the performance suite passed.

A registry audit additionally identified a newer critical shell-quote advisory,
[GHSA-pqg4-j6r4-53mv](https://github.com/advisories/GHSA-pqg4-j6r4-53mv),
which affects the initially considered 1.9.0. The final override is **1.11.0**,
not merely the earlier GitHub alert's minimum fix.

## Remaining release blockers and follow-ups

**No remaining risk is accepted by this change.** For critical/high risks,
an authorized owner must either approve and validate a remediation or record
explicit acceptance. Any acceptance should name the owner, affected advisory
and versions, exposure/mitigation, rationale, expiry/review date and follow-up.
These are proposed follow-ups, not owner-approved alternatives or commitments.

| Severity                    | Package / affected versions                                                    | Alert / advisory                                                                                                                                                                                                                           | Follow-up and decision needed                                                                                                                                                                                                                                                                                           |
| --------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| High                        | `extract-zip@2.0.1`, introduced through the runner's Puppeteer browser tooling | 48: [GHSA-jmr9-qjv8-65gv](https://github.com/advisories/GHSA-jmr9-qjv8-65gv); 63: [GHSA-7pqw-9j4j-h8q3](https://github.com/advisories/GHSA-7pqw-9j4j-h8q3)                                                                                 | No patched version is returned. Upstream must remove/replace the extractor, or the CUI owner must approve removing/replacing the introducing tooling. Playwright is the configured launcher, but presence in development scope is not risk acceptance. Do not extract untrusted archives while unresolved.              |
| High                        | `zod@3.25.76`, introduced through Puppeteer/chromium-bidi                      | 101: [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5)                                                                                                                                                              | First returned fix is 4.6.6. No patched v3 release was found; coordinate an upstream consumer migration or approved tooling replacement rather than overriding Zod 3 with 4.                                                                                                                                            |
| High and medium             | `basic-ftp@5.3.1`, through `proxy-agent -> pac-proxy-agent -> get-uri`         | 85: [GHSA-c475-qrg2-pj4r](https://github.com/advisories/GHSA-c475-qrg2-pj4r); 119: [GHSA-5pm8-86m8-9m6r](https://github.com/advisories/GHSA-5pm8-86m8-9m6r); 120: [GHSA-r4jh-29pc-gfqr](https://github.com/advisories/GHSA-r4jh-29pc-gfqr) | 6.2.4 is published and covers these advisories, so the historical "no resolvable fix" is no longer an availability conclusion. Consumers still request v5, including current `get-uri`; validate their v6 API compatibility or obtain an upstream migration. Do not force a cross-major override without that evidence. |
| Medium, runtime             | `@tiptap/core@2.27.2`                                                          | 55, 56: [GHSA-cp6q-959q-f8rh](https://github.com/advisories/GHSA-cp6q-959q-f8rh)                                                                                                                                                           | Complete the existing [PR #24](https://github.com/microsoft/charm-cui/pull/24) migration to >=3.30.4. Do not duplicate it here or weaken editor assertions to obtain a passing check. See investigation below.                                                                                                          |
| Medium                      | `glob@10.5.0`, `glob@13.0.6`                                                   | 117: [GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4)                                                                                                                                                              | Direct glob 14.0.3 is already patched. Older copies remain under ESLint/MDX tooling, Storybook docgen and rimraf. No patched 10.x/13.x release was found. Update introducing consumers to glob >=14.0.2 with API/engine validation; do not globally override incompatible majors.                                       |
| Low                         | `esbuild@0.27.7`, under Storybook and tsup                                     | 13: [GHSA-g7r4-m6w7-qqqr](https://github.com/advisories/GHSA-g7r4-m6w7-qqqr)                                                                                                                                                               | First returned fix is 0.28.1. Coordinate consumer updates or validate the pre-1.0 minor API transition; the older 0.17 copy is removed in this change.                                                                                                                                                                  |
| Medium, registry-audit-only | `minimatch@9.0.9`, `10.2.3`, `10.2.5`                                          | [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249)                                                                                                                                                                   | The registry audit reports pattern-amplification risk at optimization level >=2; this was not one of the 64 GitHub alerts. First fix is 11.0.1. Update the ESLint/MDX, glob and API-extractor/language-core consumers with compatibility validation. Do not treat trusted local patterns as an approved acceptance.     |

Advisory presence does not establish exploitation in CUI. Shell quoting requires
attacker-controlled tokens reaching shell execution, archive traversal requires
crafted archives reaching extraction, and the TipTap advisory requires untrusted
attribute objects reaching `mergeAttributes`. No application exploit path or
owner acceptance is asserted here.

## Blocked TipTap update

[PR #24's failed Test job](https://github.com/microsoft/charm-cui/actions/runs/42666422806/job/129338147678)
reports 12 failures: four repeated in Chromium, Firefox and WebKit:

- `clearFormatting`: `TypeError: other.mark.eq is not a function`.
- `setHeader`: an unexpected trailing empty paragraph.
- `setLink`: an unexpected `target="_blank"`.
- `toggleCode`: an unexpected trailing empty paragraph.

The logs also report duplicate `link` and `underline` extensions and execution
against TipTap 3.33.0 despite the PR's 3.30.4 title. The follow-up should align
the TipTap family, reconcile StarterKit's new built-in extensions with CUI's
configured extensions, investigate the mark/history failure, and preserve the
intended link and document-output behavior. Intentional output/API changes need
the component owner's decision. This change neither edits the PR branch nor
updates TipTap independently.

## Automated security updates

Both read-only settings checks returned **HTTP 404**:

```text
gh api repos/microsoft/charm-cui/vulnerability-alerts
gh api repos/microsoft/charm-cui/automated-security-fixes
```

This is unavailable evidence, **not proof that alerts or automated security
fixes are disabled**. Existing Dependabot PRs demonstrate past activity, not
the current setting. A repository administrator must confirm the security-update
PR setting with appropriate access, or explicitly approve and document an
alternative process with an owner and response expectations. No setting was
changed and no alternative was approved.

## Validation and readiness

The unmodified baseline builds, but `pnpm verify` fails on existing formatting
(569 files), and the system Node 26 test invocation fails in yargs before
starting browsers. Invoking the baseline runner directly under Node 20.19.5
completes 62 files per browser with Chromium 986 passed, Firefox 687 passed,
WebKit 947 passed/3 failed, and one skipped test per browser. It also reports
browser-start/navigation/coverage errors; three WebKit combobox-theme tests
time out. Those failures are not claimed fixed by dependency remediation.

The final registry audit reports **0 critical, 4 high, 8 moderate and 1 low**
findings, including the additional minimatch advisory. Registry audit findings
and GitHub alert records use different counting units (including multiple
locked versions and manifest/lockfile duplication) and must not be substituted
for one another.

The updated full browser suite passes under Node 20.19.5 with
`node node_modules\@web\test-runner\dist\bin.js --static-logging --concurrency 1 --concurrent-browsers 1`:
62 files per browser, **1,294 passed and 3 skipped in each browser**, with
90.11% aggregate coverage. Default concurrency still reports browser-start,
navigation and coverage errors, as it did on the baseline; the passing rerun
does not disable coverage, skip files, change assertions or modify runner
configuration. The full build passes under both Node 20.19.5 and system
Node 26.13.0. The pinned-Node Windows build initially hit a long peer-path
resolution error; reinstalling with
`pnpm install --frozen-lockfile --ignore-scripts --config.virtual-store-dir-max-length=40`
resolved it without a lockfile or repository-configuration change.
`pnpm verify` reaches the formatting check after passing lint, then fails on
568 pre-existing unformatted files (569 before formatting the touched README).
The four changed files pass their scoped Prettier check.

A session-only performance-plugin smoke check passes under Node 20.19.5:
optimized and unoptimized Lit bundles produce finite, positive compressed sizes,
and the render/report command protocol writes the expected report. This is
not a measured browser-render performance test.

Exact final commands and installation details are also recorded in the
remediation PR. Manual accessibility checks, screen readers, Voice Access, and
interactive HTML/React sandboxes are not claimed. Outstanding high risks,
automated-update confirmation, and failing required checks prevent declaring
ADO 2368's acceptance criteria or open-source release readiness satisfied.
