# TSIS 01 — Requirements baseline

Audience: the course instructor and teaching assistants, fellow students, and visitors interested in the author's academic background. Visitor goals are to learn who the author is, inspect evidence of skills, review plans, and find a professional contact. The student needs to demonstrate the engineering process with traceable evidence.

Scope: a public, static, multilingual portfolio in Kazakh, Russian and English on a free InfinityFree HTTPS subdomain. Include only verified biography and approved public assets. Use a professional link or approved public email for contact. Accounts, a database, tracking and a server-side contact form are outside the initial scope. Exclude home address, personal phone, grades, private identifiers, private documents and photos of others without permission.

## Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | Introduce the author and expose the language selector on all versions. |
| FR-02 | Show KBTU, major and previous high school. |
| FR-03 | Describe completed subjects or selected learning evidence. |
| FR-04 | Present interests, confirmed achievements and extracurricular activities. |
| FR-05 | Present projects or evidence of skills, with approved links where available. |
| FR-06 | Describe future study or career plans. |
| FR-07 | Provide an approved contact path and concise privacy statement. |
| FR-08 | Provide Kazakh, Russian and English variants with matching navigation, UI copy, title, description and language metadata. Preserve section context on switching. |
| FR-09 | Link each main section from the navigation and return a localized recovery link for a missing page where supported by hosting. |

## Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-01 | At 320, 390, 768 and 1440 CSS px, essential content fits without horizontal scrolling. |
| NFR-02 | Navigation and language controls have descriptive labels and remain easy to locate on narrow screens. |
| NFR-03 | Use semantic landmarks, keyboard navigation, visible focus, sufficient text contrast and meaningful alternative text for informative images. |
| NFR-04 | Publish only approved facts and assets. Record origin and permission and collect no visitor data in the application. |
| NFR-05 | Use HTTPS after deployment, ship no secrets or executable third-party dependencies, and safely encode content generated into HTML. |
| NFR-06 | Use local shared assets and lightweight pages. Target under 500 KiB per locale's initial page load. |
| NFR-07 | Keep localized content, shared markup, and styles separate in source. Include reproducible commands and explain the release directory. |
| NFR-08 | Check at least two browser engines where available and verify the three locales again on the public URL. |

## User stories and acceptance criteria

| Story | Visitor goal | ID | Given / When / Then |
|---|---|---|---|
| US-01 | Learn the author's background | AC-01 | Given any locale, when I open home and follow Education, then I see the introduction and three education facts. |
| US-02 | Review what the author can do | AC-02 | Given the site, when I open Learning and Projects, then I see descriptions supported by the approved biography or evidence links. |
| US-03 | Discover the author's interests and plans | AC-03 | Given the site, when I open the personal and future sections, then each describes only confirmed interests, activities, achievements and goals. |
| US-04 | Read in my preferred language | AC-04 | Given a main section, when I select another language, then the matching section opens and the title, language metadata and content match the selection. |
| US-05 | Contact the author safely | AC-05 | Given the Contact section, when I follow its contact link, then I can reach the approved channel and see the site's privacy statement. |
| US-06 | Navigate on a phone or with a keyboard | AC-06 | Given a narrow viewport or keyboard input, when I traverse the page, then controls remain visible and operable and sections fit the screen. |
| US-07 | Recover from a bad link | AC-07 | Given an invalid path, when I open it on the host, then the error view offers working links back to the languages if the hosting setup supports a custom 404. |
| US-08 | See an available and trustworthy release | AC-08 | Given the public HTTPS URL, when I load each variant, then required assets and links load and the deployed files contain no credentials. |
| US-09 | Maintain translations | AC-09 | Given the repository and README, when I update one locale and run the build, then the release contains all three pages and shared assets. |

## Backlog and iterations

Iteration 1, high priority: approve content and scope, prepare sitemap, wireframes and editable diagrams, save exact implementation prompt and usable prototype, implement layout and three languages. Checkpoints 1–3 cover requirements, design and prototype.

Iteration 2, high priority: review translations and code, run the traceability checks and a second-person manual session, apply corrections, publish to InfinityFree, verify HTTPS and capture release evidence. Checkpoints 4–5 cover quality and launch. Record actual feedback and changes at each checkpoint.

## Initial architecture

Use equal static pages at the root (Kazakh), /ru/ and /en/, served by InfinityFree. All pages share section IDs, so language links can preserve the current section with a small progressive enhancement. Native links are usable without scripts. Use one shared stylesheet and localized content files compiled into HTML at build time. The deployed site needs no runtime build system or database.

Sitemap per locale: Home → Education / Learning / Projects / Interests / Future / Contact. Desktop wireframe: identity and language controls, navigation, introduction, then full-width content sections in a centered column. Mobile wireframe: controls and navigation wrap, with one content column and consistent section order.

Design trade-offs: static rendering duplicates deployed HTML but gives stable URLs, locale-specific metadata and direct access without JavaScript. A professional link avoids handling form submissions and credentials but relies on the visitor's access to the selected service.

Risks: inaccurate AI text, translation drift, excessive disclosure, unlicensed assets, missing HTTPS or delayed host activation, and omitted real feedback. Mitigations: author approval, corresponding locale structures, permissions inventory, and actual deploy and review records.
