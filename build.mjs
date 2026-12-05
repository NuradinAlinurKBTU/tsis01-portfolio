import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { contact, profiles } from './content.mjs';
import { escapeHtml as html } from './tools/html.mjs';

const routes = { kk: '', ru: 'ru/', en: 'en/' };
const locales = Object.keys(routes);
const output = new URL('./dist/', import.meta.url);
const sections = ['study', 'learning', 'work', 'life', 'future', 'reach'];
const stylesheet = (await readFile(new URL('./assets/site.css', import.meta.url), 'utf8')).replaceAll('\r\n', '\n');
const styleVersion = createHash('sha256').update(stylesheet).digest('hex').slice(0, 10);

function languageMenu(active, prefix) {
  return locales.map(lang => {
    const href = prefix + routes[lang] + 'index.html';
    const current = active === lang ? ' aria-current="page"' : '';
    return '<a href="' + href + '" data-language-link="' + href + '" lang="' + lang
      + '" hreflang="' + lang + '"' + current + '>' + html(profiles[lang].language) + '</a>';
  }).join('\n        ');
}

function page(locale) {
  const profile = profiles[locale];
  const t = key => html(profile[key]);
  const prefix = locale === 'kk' ? './' : '../';
  const sectionLinks = sections.map(id => {
    const label = id === 'learning' ? 'coursework' : id;
    return '<a href="#' + id + '">' + t(label) + '</a>';
  }).join('\n        ');
  const education = profile.education.map(([heading, body]) =>
    '<li><h3>' + html(heading) + '</h3><p>' + html(body) + '</p></li>'
  ).join('\n          ');
  const alternates = locales.map(lang =>
    '<link rel="alternate" hreflang="' + lang + '" href="' + prefix + routes[lang] + 'index.html">'
  ).join('\n  ');
  const markup = {
    locale,
    prefix,
    alternates,
    education,
    sectionLinks,
    styleVersion,
    address: html(contact),
    languagesMenu: languageMenu(locale, prefix),
    displayName: profile.name.split(' ').map(part => '<span>' + html(part) + '</span>').join(' '),
  };
  return TEMPLATE.replaceAll(/\{\{([a-zA-Z]+)\}\}/g, (_, key) => markup[key] ?? t(key));
}

const TEMPLATE = [
  '<!doctype html>',
  '<html lang="{{locale}}">',
  '<head>',
  '  <meta charset="utf-8">',
  '  <meta name="viewport" content="width=device-width, initial-scale=1">',
  '  <meta name="description" content="{{description}}">',
  '  <title>{{name}} · {{role}}</title>',
  '  {{alternates}}',
  '  <link rel="stylesheet" href="{{prefix}}assets/site.css?v={{styleVersion}}">',
  '  <script src="{{prefix}}assets/language.js" defer></script>',
  '</head>',
  '<body>',
  '  <a class="skip" href="#main">{{skip}}</a>',
  '  <header class="header" id="top"><div class="shell">',
  '    <div class="top">',
  '      <a class="wordmark" href="index.html" aria-label="{{name}} · {{home}}"><span class="brand-mark" aria-hidden="true">AN</span><span class="brand-name">{{name}}</span></a>',
  '      <nav class="languages" aria-label="{{languages}}">',
  '        {{languagesMenu}}',
  '      </nav>',
  '    </div>',
  '    <nav class="menu" aria-label="{{navigation}}">',
  '      {{sectionLinks}}',
  '    </nav>',
  '  </div></header>',
  '  <main id="main" tabindex="-1">',
  '    <section class="hero" aria-labelledby="intro-heading"><div class="shell hero-layout">',
  '      <div class="hero-text">',
  '        <p class="eyebrow role">{{role}}</p>',
  '        <h1 id="intro-heading">{{displayName}}</h1>',
  '        <p class="hero-copy">{{intro}}</p>',
  '        <a class="button" href="#work">{{jump}}</a>',
  '      </div>',
  '      <figure class="hero-figure">',
  '        <img src="{{prefix}}assets/almaty.webp" width="900" height="1060" alt="{{coverAlt}}" fetchpriority="high">',
  '        <figcaption><span>{{location}}</span><span>{{coverCredit}}</span></figcaption>',
  '      </figure>',
  '    </div></section>',
  '    <section class="section shell education" id="study" aria-labelledby="study-heading">',
  '      <h2 id="study-heading">{{study}}</h2>',
  '      <div class="education-content">',
  '        <ol class="timeline" role="list">',
  '          {{education}}',
  '        </ol>',
  '        <div class="course" id="learning">',
  '          <div><p class="eyebrow">{{coursework}}</p><h3>{{course}}</h3></div>',
  '          <p>{{courseText}}</p>',
  '        </div>',
  '      </div>',
  '    </section>',
  '    <section class="section shell project" id="work" aria-labelledby="work-heading"><div class="project-layout">',
  '      <div class="project-copy"><p class="eyebrow">{{projectKind}}</p><h2 id="work-heading">{{project}}</h2><p>{{projectText}}</p></div>',
  '      <figure class="project-figure">',
  '        <figcaption id="sample-data">{{scheduleCaption}}</figcaption>',
  '        <table class="schedule" aria-describedby="sample-data">',
  '          <caption>{{scheduleTitle}}</caption>',
  '          <thead><tr><th scope="col">{{room}}</th><th scope="col"><time datetime="10:00">10:00</time></th></tr></thead>',
  '          <tbody>',
  '            <tr class="schedule-row"><th scope="row">201</th><td><span class="available">{{available}}</span></td></tr>',
  '            <tr class="schedule-row"><th scope="row">204</th><td><span class="occupied">{{occupied}}</span></td></tr>',
  '            <tr class="schedule-row"><th scope="row">207</th><td><span class="available">{{available}}</span></td></tr>',
  '          </tbody>',
  '        </table>',
  '      </figure>',
  '    </div></section>',
  '    <section class="section shell interests" id="life" aria-labelledby="life-heading">',
  '      <h2 id="life-heading">{{life}}</h2>',
  '      <div class="interests-grid">',
  '        <article><h3>{{achievement}}</h3><p>{{achievementText}}</p></article>',
  '        <article><h3>{{hobby}}</h3><p>{{hobbyText}}</p></article>',
  '      </div>',
  '    </section>',
  '    <section class="section shell future" id="future" aria-labelledby="future-heading">',
  '      <h2 id="future-heading">{{future}}</h2>',
  '      <div><h3>{{career}}</h3><p>{{careerText}}</p></div>',
  '    </section>',
  '    <section class="section shell contact" id="reach" aria-labelledby="contact-heading">',
  '      <h2 id="contact-heading">{{reach}}</h2>',
  '      <div class="stack"><div><p>{{contactText}}</p><a class="email" href="mailto:{{address}}">{{address}}</a></div>',
  '      <p class="privacy">{{privacy}}</p></div>',
  '    </section>',
  '  </main>',
  '  <footer class="footer"><div class="shell"><small>© {{name}} · 2026</small></div></footer>',
  '</body>',
  '</html>',
  '',
].join('\n');

function notFound() {
  return [
    '<!doctype html>',
    '<html lang="kk"><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<meta name="robots" content="noindex">',
    '<title>' + html(profiles.kk.missing) + '</title>',
    '<link rel="stylesheet" href="/assets/site.css?v=' + styleVersion + '"></head>',
    '<body><main class="fallback shell">',
    '<h1>' + html(profiles.kk.missing) + '</h1>',
    ...locales.map(lang => '<p lang="' + lang + '">' + html(profiles[lang].recovery) + '</p>'),
    '<nav class="languages" aria-label="' + html(profiles.kk.languages) + '">' + languageMenu(null, '/') + '</nav>',
    '</main></body></html>',
    '',
  ].join('\n');
}

for (const locale of locales) {
  const directory = new URL(routes[locale] || './', output);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), page(locale));
}

await mkdir(new URL('assets/', output), { recursive: true });
await copyFile(new URL('./assets/almaty.webp', import.meta.url), new URL('assets/almaty.webp', output));
await writeFile(new URL('assets/site.css', output), stylesheet);
const languageScript = await readFile(new URL('./assets/language.js', import.meta.url), 'utf8');
await writeFile(new URL('assets/language.js', output), languageScript.replaceAll('\r\n', '\n'));

await writeFile(new URL('404.html', output), notFound());
await writeFile(new URL('.htaccess', output), 'ErrorDocument 404 /404.html\n');
