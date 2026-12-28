import { mkdir, readFile, unlink, writeFile } from 'node:fs/promises';

const origin = 'https://cenivxpert.com';
const image = origin + '/assets/share/ceniv-plus-qu-un-media.jpg';
const locales = ['fr', 'en', 'ar'];
const ogLocales = { fr: 'fr_FR', en: 'en_GB', ar: 'ar_MA' };
const pages = JSON.parse(await readFile('src/seo-pages.json', 'utf8'));
const activitySeo = JSON.parse(await readFile('src/data/activity-seo.json', 'utf8'));
const template = await readFile('dist/index.html', 'utf8');
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const url = (path, locale) => origin + path + (locale ? '?lang=' + locale : '');
const alternates = (path) => [...locales.map((locale) => [locale, url(path, locale)]), ['x-default', url(path)]];
const helmet = 'data-rh="true"';
const entries = [];
await mkdir('dist/_seo', { recursive: true });

for (const [path, page] of Object.entries(pages)) {
  for (const locale of locales) {
    const { title, description } = page[locale];
    const canonical = url(path, locale);
    const links = alternates(path);
    const head = [
      `<title ${helmet}>${escape(title)}</title>`,
      `<meta ${helmet} name="description" content="${escape(description)}">`,
      `<link ${helmet} rel="canonical" href="${escape(canonical)}">`,
      ...links.map(([lang, href]) => `<link ${helmet} rel="alternate" hreflang="${lang}" href="${escape(href)}">`),
      ...Object.entries({
        title, description, image, url: canonical, type: 'website', locale: ogLocales[locale],
        'image:type': 'image/jpeg', 'image:width': '1200', 'image:height': '1200', site_name: 'CENIV',
      }).map(([key, value]) => `<meta ${helmet} property="og:${key}" content="${escape(value)}">`),
      `<meta ${helmet} name="twitter:card" content="summary_large_image">`,
      ...(locale !== 'ar' ? ['<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/merriweather-5.woff2" crossorigin>'] : []),
      ...(path === '/' ? [
        '<link rel="preload" as="image" href="/assets/image/ceniv-banner-mobile.webp" media="(max-width: 1023px)" fetchpriority="high">',
        '<link rel="preload" as="image" href="/assets/image/ceniv-banner-desktop.webp" media="(min-width: 1024px)" fetchpriority="high">',
      ] : []),
    ].join('\n    ');
    // Provide useful, equivalent page content even when JavaScript cannot execute.
    // React replaces this initial content during mount (no extra hidden text).
    const navLabel = { fr: 'Pages CENIV', en: 'CENIV pages', ar: 'صفحات سينيف' }[locale];
    const navigation = Object.entries(pages).filter(([target]) => target !== path)
      .map(([target, entry]) => `<li><a href="${escape(url(target, locale))}">${escape(entry[locale].title)}</a></li>`).join('');
    const activityContent = path === '/' ? `<p>${escape(activitySeo.home[locale])}</p>` : path === '/branch'
      ? `<p>${escape(activitySeo.branch[locale])}</p>` + activitySeo.activities.map((activity) => `<section><h2>${escape(activity.name)}</h2><p>${escape(activity[locale])}</p></section>`).join('')
      : '';
    const fallback = `<main style="max-width:60rem;margin:2rem auto;padding:1rem"><h1>${escape(title)}</h1><p>${escape(description)}</p>${activityContent}<nav aria-label="${navLabel}"><ul>${navigation}</ul></nav><nav aria-label="Languages"><a href="${escape(url(path, 'fr'))}" lang="fr">Français</a> · <a href="${escape(url(path, 'en'))}" lang="en">English</a> · <a href="${escape(url(path, 'ar'))}" lang="ar">العربية</a></nav></main>`;
    const structuredData = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Organization', '@id': origin + '/#organization', name: 'CENIV', alternateName: 'Cenivxpert', url: origin + '/', description: pages['/'][locale].description, sameAs: ['https://www.linkedin.com/company/ceniv-design-digital-communication', 'https://www.instagram.com/ceniv_official/', 'https://www.youtube.com/@CENIV-Diaspora'] },
        { '@type': 'WebSite', '@id': origin + '/#website', name: 'CENIV', url: origin + '/', publisher: { '@id': origin + '/#organization' }, inLanguage: locales },
      ],
    }).replaceAll('<', '\\u003c');
    const html = template
      .replace(/<html lang="fr">/, `<html lang="${locale}" dir="${locale === 'ar' ? 'rtl' : 'ltr'}">`)
      .replace(/^\s*<meta (?:name="(?:description|twitter:card)"|property="og:[^"]+")[^>]*>/gm, '')
      .replace(/<title>[^<]*<\/title>/, head + '\n    <script type="application/ld+json">' + structuredData + '</script>')
      .replace('<div id="root"></div>', `<div id="root">${fallback}</div>`);
    await writeFile(`dist/_seo/${path === '/' ? 'home' : path.slice(1)}-${locale}.html`, html);
    entries.push(`  <url>\n    <loc>${escape(canonical)}</loc>\n${links.map(([lang,href]) =>
      `    <xhtml:link rel="alternate" hreflang="${lang}" href="${escape(href)}"/>`).join('\n')}\n  </url>`);
  }
}

await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`);

// Let the localized Vercel rewrites handle the root URL before the SPA fallback.
if (process.argv.includes('--vercel')) {
  const fallback = template
    .replace(/^\s*<meta (?:name="(?:description|twitter:card)"|property="og:[^"]+")[^>]*>/gm, '')
    .replace(/<title>[^<]*<\/title>/, `<title>CENIV</title>\n    <meta ${helmet} name="robots" content="noindex,follow">`);
  await writeFile('dist/_spa.html', fallback);
  // Vercel serves this file with an HTTP 404 for unmatched non-API requests.
  // The React router keeps the existing localized NotFound experience.
  await writeFile('dist/404.html', fallback.replace('<title>CENIV</title>', '<title>Page introuvable | CENIV</title>'));
  await unlink('dist/index.html');
}
