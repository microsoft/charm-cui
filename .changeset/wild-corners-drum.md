---
'@charm-ux/cui': patch
---

A11y Test Fix: Resolves the combobox a11y test failures in cui that surfaced after fui added accessibility tests to the combobox harness.

combobox.test.ts: The test fed fui-scoped options (fui-combobox-option) while running under the cui scope. The base class strips the scope prefix to derive the base name, so fui- elements under the cui scope got the wrong attribute and the [combobox-option] query the new a11y tests rely on found nothing. Updated the fixture to use cui-scoped options so the scope is internally consistent.

combobox-option.test.ts: The option wasn't wrapped in a parent <combobox> (missing the listbox context and labels the a11y check requires). Wrapped the option in a combobox and added the needed labels.
