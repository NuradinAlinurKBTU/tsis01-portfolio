# Initial design

## Desktop wireframe

    +----------------------------------------------------------------+
    | Name                                          Қазақша Рус English |
    | Education · Learning · Projects · Interests · Future · Contact |
    +----------------------------------------------------------------+
    | Greeting and short introduction                                |
    | Primary link to education or projects                          |
    +----------------------------------------------------------------+
    | Education             | Learning                               |
    | Projects                                                        |
    | Interests             | Future                                 |
    | Contact and privacy                                             |
    +----------------------------------------------------------------+

## Mobile wireframe

    +-----------------------------+
    | Name                        |
    | Қазақша · Русский · English |
    | Navigation (wraps)          |
    +-----------------------------+
    | Greeting and introduction   |
    | Education                   |
    | Learning                    |
    | Projects                    |
    | Interests                   |
    | Future                      |
    | Contact and privacy         |
    +-----------------------------+

## Language-switching sequence

~~~mermaid
sequenceDiagram
    actor Visitor
    participant Browser
    participant Host as InfinityFree
    Visitor->>Browser: Choose another language
    Browser->>Browser: Preserve the current section if known
    Browser->>Host: Request localized document over HTTPS
    Host-->>Browser: Return static HTML for selected language
    Browser-->>Visitor: Show the corresponding section
~~~

## Component diagram

~~~mermaid
flowchart LR
    Content[Approved localized content] --> Build[Static site generator]
    Template[Shared HTML template] --> Build
    Build --> Pages[Kazakh, Russian, English HTML]
    Style[Shared CSS] --> Release[Static release]
    Script[Optional language-link enhancement] --> Release
    Pages --> Release
    Release --> Hosting[InfinityFree HTTPS]
    Hosting --> Browser[Visitor browser]
    Browser -. User-initiated link .-> Contact[Approved contact channel]
~~~

## Initial verification map

| Test | Acceptance | Evidence to record |
|---|---|---|
| T01 Education anchors and text | AC-01 | Browser screenshot and link results |
| T02 Learning and skills | AC-02 | Author comparison against approved content |
| T03 Interests and plans | AC-03 | Author comparison against approved content |
| T04 Switch among three locales | AC-04 | URL, fragment and destination in each case |
| T05 Locale metadata and UTF-8 | AC-04 | Browser language, title and Cyrillic samples |
| T06 Contact path and copy | AC-05 | Link destination and privacy text |
| T07 Mobile at 320 px and 390 px | AC-06 | Width and screenshots |
| T08 Tablet and desktop layout | AC-06 | Width and screenshots |
| T09 Keyboard path and focus | AC-06 | Tab order and visible focus |
| T10 Accessible markup | AC-06 | Landmark, labels, image alternative and contrast |
| T11 Nonexistent path | AC-07 | Actual status and recovery |
| T12 Hosted assets and HTTPS | AC-08 | URLs, responses and secure context |
| T13 Clean release and source backup | AC-08 | Release inspection and commit |
| T14 Repeatable build | AC-09 | Command and produced files |
| T15 Cross-browser | AC-04, AC-06 | Browser names and results |
| T16 Second-person manual walkthrough | AC-01, AC-02, AC-04, AC-05, AC-06 | Actual tester feedback and corrections |
