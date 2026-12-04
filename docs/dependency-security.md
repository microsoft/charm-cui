# CUI dependency security

Latest assessment: December 1, 2026. Tracks
[ADO 2368](https://dev.azure.com/charm-pilot/charm-pilot/_workitems/edit/2368);
release decisions remain with the authorized owners of
[readiness 2331](https://dev.azure.com/charm-pilot/charm-pilot/_workitems/edit/2331)
and [release tracking 2332](https://dev.azure.com/charm-pilot/charm-pilot/_workitems/edit/2332).
FUI/Core remediation is separate and is not included here.

## December 1 rebase onto current main

At the user's request, #61 was rebased onto main `6c18e9f`. The README conflict
retains the tooling's precise Node prerequisite; the lockfile conflict retains
the updated test-runner graph and main's Playwright 1.65.0 pin. All five
overlapping PRs (#75, #76, #77, #79 and #80) are still open, not merged, so
their fixes cannot yet be removed from #61 as already covered by main.
No TipTap, glob/minimatch, cross-spawn or workflow changes were added.

`pnpm install --frozen-lockfile --ignore-scripts --offline --config.virtual-store-dir-max-length=40`
passes with the resolved lockfile. A full registry-based regeneration was
attempted first but failed with HTTP 401 on the private feed for the existing
`@charm-ux/theming@0.2.0` dependency; no dependency or registry configuration
was changed to work around authentication. The bounded existing-lockfile
conflicts were resolved directly, then checked by the successful frozen install.
The full build under Node 20.19.5 and performance-plugin smoke check pass.
`pnpm verify` passes lint but fails formatting (549 files in this checkout).
Generated metadata changes from the build are not included.

The rebased full suite passes under Node 20.19.5 with
`node node_modules\@web\test-runner\dist\bin.js --static-logging --concurrency 1 --concurrent-browsers 1`:
62 files and **1,299 passed / 3 skipped per browser** in Chromium, Firefox
and WebKit, with 90.22% aggregate coverage. Runtime manifest declarations and
root runtime lockfile resolutions match current main exactly; every snapshot
dependency/alias reference resolves. Scoped Prettier and `git diff --check`
pass. A fresh `pnpm audit --json` still exits 1 with **2 critical, 4 high,
10 moderate and 1 low** findings; this rebase does not resolve the excluded
risks recorded below.

## December 1 pre-rebase assessment (historical)

The current default branch is `6c18e9f`. PR #61 remains at dependency commit
`50feb2e`, with conflicts in `README.md` and `pnpm-lock.yaml`; its package
manifest merges mechanically. No integration or dependency changes were made
during this refresh. The November assessment below is historical, not current
release evidence.

The refreshed open-alert API returned **63 records: 1 critical, 40 high,
17 medium and 5 low**. All 63 match current main's locked versions. Against
the unchanged #61 lockfile, 54 have no affected locked version and **9 remain:
0 critical, 4 high, 4 medium and 1 low**:

| Alert records | Severity | Package / affected versions in #61    |
| ------------- | -------- | ------------------------------------- |
| 48, 63        | High     | `extract-zip@2.0.1`                   |
| 85            | High     | `basic-ftp@5.3.1`                     |
| 101           | High     | `zod@3.25.76`                         |
| 119, 120      | Medium   | `basic-ftp@5.3.1`                     |
| 121           | Medium   | `minimatch@9.0.9`, `10.2.3`, `10.2.5` |
| 122           | Medium   | `glob@13.0.6`, `14.0.3`               |
| 13            | Low      | `esbuild@0.27.7`                      |

These are comparisons against the refreshed GitHub ranges, not a claim that
the branch has passed validation against current main.
The existing no-patch/cross-major consumer blockers for extract-zip, basic-ftp,
Zod, minimatch and esbuild remain unresolved; no risk has been accepted.

The December 1 `pnpm audit --json` rerun exits 1 with **2 critical, 4 high,
10 moderate and 1 low** findings. In particular,
[GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m)
reports Windows batch-file command injection in `cross-spawn@6.0.6` and
`7.0.6`, present in both main and #61. The v6 path is `npm-run-all`; v7
appears through multiple development tools including Changesets. These
critical findings are additional to the 63 open GitHub alert records.
The advisory names 6.0.7 and 7.1.0 as fixes, but both version lookups through
the configured registry returned HTTP 404. Direct public-registry verification
encountered a TLS handshake failure, so public availability is not established.
Do not install an invented version or claim the critical risk is resolved;
verify obtainable patched releases or an approved consumer replacement before
integration. The November "zero critical" audit result is no longer current.

### Overlap and proposed integration order

The following PRs are open and their latest Build/Lint/Test checks pass:

| PR                                                    | Current change                                                                                                   | Interaction with #61                                                                                                                               |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| [#75](https://github.com/microsoft/charm-cui/pull/75) | Adds `packageManager: pnpm@9.15.9`, removes workflow-level pnpm version duplication, updates README/CONTRIBUTING | Keep its package-manager pin and workflow changes in #75. #61 should only retain its Node prerequisite clarification and dependency-security link. |
| [#76](https://github.com/microsoft/charm-cui/pull/76) | Locks shell-quote 1.12.0, browserslist 4.29.6, baseline-browser-mapping 2.11.41 and colord 2.14.1                | Supersedes #61's older shell-quote/browserslist/baseline pins; colord is instead removed with the old performance toolchain in #61.                |
| [#77](https://github.com/microsoft/charm-cui/pull/77) | Locks nanoid 3.3.20                                                                                              | Supersedes #61's 3.3.18 pin.                                                                                                                       |
| [#79](https://github.com/microsoft/charm-cui/pull/79) | Locks svgo 2.8.4                                                                                                 | #61 removes the introducing old performance/style toolchain; do not reintroduce it just to preserve a now-unused svgo entry.                       |
| [#80](https://github.com/microsoft/charm-cui/pull/80) | Locks Babel core 7.29.16 and aligned helpers                                                                     | Supersedes #61's 7.29.6 pin; preserve the aligned newer graph.                                                                                     |

**Proposed, not authorized or executed:** integrate the green, scoped owner and
Dependabot changes first, then update #61 from the resulting main and regenerate
the lockfile. This avoids copying their updates into #61 or retaining older
override targets. An owner/coordinator must choose the order; none of those PRs
has been merged or closed by this work.

The distinct existing remediation to keep in #61 is the compatible Web Test Runner
family/esbuild-plugin and performance-toolchain replacement, plus the
brace-expansion, js-yaml, ws and tar-fs vulnerable-range fixes and current risk
documentation. After the other fixes land, remove redundant Babel,
baseline-browser-mapping, browserslist, nanoid and shell-quote overrides only
after verifying that every introducing path retains its patched resolution.
Preserve main's Playwright 1.65.0 pin, LF/CODEOWNERS work and Dependabot
configuration; #61 should not change workflows or repository policy.

### Corrected runtime and glob follow-ups

Alert records 55, 56 and 117 now return HTTP 410 with "has been withdrawn".
**The corresponding global advisories are not withdrawn**; their
`withdrawn_at` values are null and their affected ranges have changed:

- [TipTap GHSA-cp6q-959q-f8rh](https://github.com/advisories/GHSA-cp6q-959q-f8rh)
  now lists **2.27.3 as the v2 fix**, as well as 3.30.4 for v3; the configured
  registry confirms core 2.27.3 is available. Both main and
  #61 still lock 2.27.2; disappearing alert records are not proof of remediation.
  Prefer evaluating a coordinated v2 patch update rather than assuming a major
  migration is required. This overlaps the open extension-color 2.27.3
  [PR #71](https://github.com/microsoft/charm-cui/pull/71); choose runtime update
  ownership/order before adding it here.
- [PR #78](https://github.com/microsoft/charm-cui/pull/78) changes only the
  direct core declaration to `^3.30.5`, leaving v2 extensions. Its Build,
  Lint and Test checks fail; Build reports missing chained commands and
  incompatible extension types. Do not copy this mixed-major graph.
  Older [PR #24](https://github.com/microsoft/charm-cui/pull/24) remains
  conflicting with its previously recorded editor test failures.
- [Glob GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4)
  now lists **13.0.7** for the affected older line, not only 14.0.2.
  Separately, current alert 122
  ([GHSA-qxr8-q827-836c](https://github.com/advisories/GHSA-qxr8-q827-836c))
  covers 13.0.5 through 14.0.5 and first fixes at **14.0.6**.
  Therefore neither 13.0.7 nor the currently direct 14.0.3 alone resolves
  all glob evidence; recheck every consumer before selecting an update.

Main now contains weekly Dependabot version-update configuration and a
minor/patch security-update group; fresh PR #76 demonstrates current security
PR activity. Both settings GETs still return HTTP 404. The configuration and
activity are useful evidence but not an administrator's confirmation that the
security-update setting is enabled.

PR #61's last hosted Build failed during install because its old Playwright
does not support `ubuntu26.04-x64`, before source compilation. Main's
Playwright 1.65.0 update must be retained. No build/test rerun is claimed for
this documentation-only refresh; November validation results below do not
validate a future conflict resolution.

## November 20 inventory and remediation (historical)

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
