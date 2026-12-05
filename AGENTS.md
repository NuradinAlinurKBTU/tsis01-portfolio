# Repository instructions

Build with `node build.mjs` and verify with `node --test tools/release.test.mjs`. Changes are scoped to the original TSIS portfolio and its documentation.

Keep keys and section IDs consistent across Kazakh, Russian and English. Add each user-facing sentence to the respective locale and use proper diacritics. Escape user-provided copy at the HTML boundary. Preserve browser-native links, the keyboard skip link, current-language indication and the contact path.

Acceptance requires full locale coverage, a responsive layout, no broken core links, working keyboard navigation, accurate biographical claims, and no credentials or private academic records. Check the release again on HTTPS when deployment is available.

Record actual test results and review decisions. Commit cohesive changes. The artifact exported to the hosting provider contains only generated web files.
