import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';
import { contact, profiles } from '../content.mjs';
import { escapeHtml } from './html.mjs';

const dist = new URL('../dist/', import.meta.url);
const files = { kk: 'index.html', ru: 'ru/index.html', en: 'en/index.html' };
const pages = Object.fromEntries(await Promise.all(Object.entries(files).map(async ([lang, pathname]) =>
  [lang, await readFile(new URL(pathname, dist), 'utf8')]
)));
const entries = await readdir(dist, { recursive: true });
const sectionIds = ['main', 'study', 'learning', 'work', 'life', 'future', 'reach'];

test('the three pages declare UTF-8, localized metadata and locale alternatives', () => {
  const titles = [];
  for (const [lang, page] of Object.entries(pages)) {
    assert.ok(page.includes('<html lang="' + lang + '">'));
    assert.match(page, /<meta charset="utf-8">/);
    assert.match(page, /<meta name="description" content="[^"]+">/);
    assert.doesNotMatch(page, /\uFFFD|\{\{[a-zA-Z]+\}\}/);
    titles.push(page.match(/<title>([^<]+)<\/title>/)[1]);
    for (const alternate of Object.keys(files)) {
      assert.ok(page.includes('rel="alternate" hreflang="' + alternate + '"'));
    }
  }
  assert.equal(new Set(titles).size, 3);
  assert.match(pages.kk, /Алинұр Нұрадин|Қазақша/u);
});

test('every locale has an equal data schema with complete original content', () => {
  const expected = Object.keys(profiles.kk);
  for (const [lang, profile] of Object.entries(profiles)) {
    assert.deepEqual(Object.keys(profile), expected);
    assert.equal(profile.education.length, 3);
    assert.ok(profile.education.flat().every(text => text.trim().length));
    assert.ok(Object.values(profile).filter(value => typeof value === 'string').every(text => text.trim()));
    assert.ok(pages[lang].includes(profile.name));
    assert.ok(pages[lang].includes(profile.project));
    assert.ok(pages[lang].includes(profile.careerText));
    assert.ok(pages[lang].includes('<figcaption id="sample-data">' + escapeHtml(profile.scheduleCaption) + '</figcaption>'));
    assert.ok(pages[lang].includes('<table class="schedule" aria-describedby="sample-data">'));
    assert.ok(pages[lang].includes('<caption>' + escapeHtml(profile.scheduleTitle) + '</caption>'));
  }
});

test('section navigation and accessibility targets are unique and valid', () => {
  for (const [lang, page] of Object.entries(pages)) {
    assert.equal([...page.matchAll(/<h1\b/g)].length, 1);
    assert.match(page, /<a class="skip" href="#main"/);
    assert.match(page, /<main id="main" tabindex="-1">/);
    const identifiers = [...page.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(identifiers).size, identifiers.length);
    for (const id of sectionIds) {
      assert.ok(identifiers.includes(id));
      assert.ok(page.includes('href="#' + id + '"'));
    }
    const navigation = page.match(/<nav class="menu" aria-label="([^"]+)">([\s\S]*?)<\/nav>/);
    assert.equal(navigation[1], profiles[lang].navigation);
    assert.deepEqual([...navigation[2].matchAll(/href="#([^"]+)"/g)].map(match => match[1]), sectionIds.slice(1));
    for (const match of page.matchAll(/aria-labelledby="([^"]+)"/g)) {
      assert.ok(identifiers.includes(match[1]));
    }
  }
});

test('language links are functional paths without JavaScript', async () => {
  for (const [lang, page] of Object.entries(pages)) {
    const url = new URL(files[lang], dist);
    const links = [...page.matchAll(/href="([^"]+)" data-language-link="[^"]+" lang="([^"]+)"/g)];
    assert.equal(links.length, 3);
    for (const [, href, target] of links) {
      assert.equal(new URL(href, url).href, new URL(files[target], dist).href);
      await access(new URL(href, url));
    }
    assert.equal([...page.matchAll(/aria-current="page"/g)].length, 1);
  }
});

test('contact, privacy and public-scope boundaries are present', () => {
  for (const [lang, page] of Object.entries(pages)) {
    assert.ok(page.includes('href="mailto:' + contact + '"'));
    assert.ok(page.includes(profiles[lang].privacy));
    assert.doesNotMatch(page, /<form\b|<iframe\b|<input\b|\b(?:password|api_key|secret_key)\b/i);
    assert.doesNotMatch(page, /(?:ЕНТ|ҰБТ|IELTS)\s*(?:[:—-]\s*)?(?:94|6\.0|6 бал)/i);
    assert.doesNotMatch(page, /(?:src|href)="https?:\/\//i);
  }
});

test('the approved asset inventory and raw page budget match the release', async () => {
  const expected = ['.htaccess', '404.html', 'assets', 'assets/almaty.webp', 'assets/site.css', 'assets/language.js', 'en', 'en/index.html', 'index.html', 'ru', 'ru/index.html'];
  assert.deepEqual(entries.map(pathname => pathname.replaceAll('\\', '/')).sort(), expected.sort());
  const assetsSize = (await Promise.all(['assets/site.css', 'assets/language.js', 'assets/almaty.webp'].map(pathname =>
    readFile(new URL(pathname, dist))
  ))).reduce((size, data) => size + data.length, 0);
  for (const page of Object.values(pages)) {
    assert.ok(assetsSize + Buffer.byteLength(page) < 500 * 1024);
    assert.match(page, /<img src="[^"]*almaty\.webp"[^>]* alt="[^"]+"/);
  }
});

test('HTML-sensitive characters in model content are escaped', () => {
  assert.equal(escapeHtml('Қазақша <tag> & "quotes" \''), 'Қазақша &lt;tag&gt; &amp; &quot;quotes&quot; &#39;');
});

test('primary text colors meet a 4.5:1 contrast ratio', async () => {
  const style = await readFile(new URL('assets/site.css', dist), 'utf8');
  const hex = name => style.match(new RegExp('--' + name + ': #([a-f0-9]+);'))[1];
  function luminance(color) {
    const rgb = color.match(/.{1,2}/g).map(value => Number.parseInt(value, 16) / 255);
    const [red, green, blue] = rgb.map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
    return red * 0.2126 + green * 0.7152 + blue * 0.0722;
  }
  for (const [foreground, background] of [
    [hex('ink'), hex('paper')],
    [hex('muted'), hex('paper')],
    [hex('muted'), hex('surface')],
    [hex('muted'), hex('soft')],
    [hex('surface'), hex('deep')],
    [hex('hero-copy'), hex('deep')],
    [hex('hero-label'), hex('deep')],
    [hex('ink'), hex('hero-label')],
    [hex('ink'), hex('surface')],
    [hex('accent'), hex('paper')],
    [hex('accent'), hex('soft')],
    ['255c43', 'dbf1e5'],
    ['833725', 'f6dfd9'],
  ]) {
    const colors = [luminance(foreground), luminance(background)].sort((left, right) => right - left);
    assert.ok((colors[0] + 0.05) / (colors[1] + 0.05) >= 4.5);
  }
});

test('local HTTP packaging includes an Apache 404 fallback with three languages', async () => {
  const page = await readFile(new URL('404.html', dist), 'utf8');
  assert.match(await readFile(new URL('.htaccess', dist), 'utf8'), /^ErrorDocument 404 \/404\.html\s*$/);
  const stylesheet = pages.kk.match(/assets\/site\.css\?v=[a-f0-9]{10}/)[0];
  assert.ok(page.includes('href="/' + stylesheet + '"'));
  for (const [lang, pathname] of Object.entries(files)) {
    assert.ok(pages[lang].includes(stylesheet));
    assert.ok(page.includes('href="/' + pathname + '"'));
    assert.ok(page.includes('<p lang="' + lang + '">'));
  }
});
