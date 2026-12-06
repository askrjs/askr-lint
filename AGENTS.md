# AGENTS.md

`@askrjs/lint` provides Askr-specific lint rules for Vite+ and Oxlint. Use the existing behavior and fixtures in `askr-cli/src/analyze` and `askr-cli/tests` when bringing a rule to the plugin. Verify diagnostics against canonical Askr bindings, including named aliases and namespace imports where the rule supports them.

Run `npm run check` before declaring a change ready. Record public behavior changes in `CHANGELOG.md`. A package version bump must have a matching changelog section.
