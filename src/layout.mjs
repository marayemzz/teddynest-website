import fs from 'node:fs';

const cache = {};
/** Inline an illustration so its parts can be animated from styles.css. */
export function art(name, cls = '') {
  cache[name] ??= fs.readFileSync(new URL(`./art/${name}.svg`, import.meta.url), 'utf8').trim();
  return cache[name].replace('<svg ', `<svg class="art art-${name} ${cls}" aria-hidden="true" focusable="false" `);
}

const nav = [
  ['our-school', 'Our school', 'مدرستنا'],
  ['programs', 'Programs', 'البرامج'],
  ['life-at-school', 'Life at school', 'الحياة في المدرسة'],
  ['admissions', 'Admissions', 'القبول'],
  ['visit-contact', 'Visit & Contact', 'الزيارة والتواصل'],
  ['careers', 'Careers', 'الوظائف'],
];

/** Helpers handed to every page: t() picks the language, url() builds a relative link. */
export function helpers(slug, lang, base) {
  const depth = (slug ? 1 : 0) + (lang === 'ar' ? 1 : 0);
  const up = base ?? ('../'.repeat(depth) || './');
  const t = (en, ar) => (lang === 'ar' ? ar : en);
  const url = (to = '', l = lang) => {
    const [page, hash] = to.split('#');
    return `${up}${l === 'ar' ? 'ar/' : ''}${page ? page + '/' : ''}${hash ? '#' + hash : ''}`;
  };
  const img = (name, alt, w, h, extra = '') =>
    `<img src="${up}img/${name}.webp" alt="${alt}" width="${w}" height="${h}" ${/loading=/.test(extra) ? '' : 'loading="lazy"'} decoding="async" ${extra}>`;
  const btn = (to, label, kind = 'primary') => `<a class="btn btn-${kind}" href="${to.startsWith('mailto:') ? to : url(to)}">${label}</a>`;
  return { t, url, img, btn, art, up, lang };
}

/** Split a heading into words so they can rise one after another. */
export const words = (text) =>
  text.split(' ').map((w, i) => `<span class="w" style="--i:${i}"><span>${w}</span></span>`).join(' ');

export function layout(page, lang, { notFound = false, base } = {}) {
  const h = helpers(page.slug, lang, base);
  const { t, url, up } = h;
  const other = lang === 'ar' ? 'en' : 'ar';
  // The bear leads the name in reading order, so Arabic uses the mirrored lockup.
  const logo = lang === 'ar' ? art('logo-ar', 'art-logo') : art('logo');
  const current = page.nav ?? page.slug;
  const title = notFound ? 'Page not found' : t(page.title[0], page.title[1]);
  const desc = t(page.desc[0], page.desc[1]);
  const links = nav.map(([slug, en, ar], i) =>
    `<li style="--i:${i}"><a href="${url(slug)}"${current === slug && !notFound ? ` aria-current="${page.slug === slug ? 'page' : 'true'}"` : ''}><span class="nav-dot" aria-hidden="true"></span>${t(en, ar)}</a></li>`).join('');
  const body = notFound
    ? `<section class="sec sec-tint center lost"><div class="wrap">${art('mark', 'lost-bear')}<h1>${words('This page wandered off')}</h1><p class="lead">Let’s walk you back home.</p><div class="row center">${h.btn('', 'Back to home')}</div></div></section>`
    : page.body(h);

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${t('ltr', 'rtl')}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title === 'TeddyNest' ? title : `${title} | TeddyNest`}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta name="theme-color" content="#5b245f">
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
<link rel="alternate" hreflang="${other}" href="${url(page.slug, other)}">
<link rel="preload" href="${up}fonts/${t('nunito-latin', 'beiruti-arabic')}-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}styles.css">
<script>(function(d){d.classList.add('js');try{if(localStorage.getItem('tn-motion')==='off')d.classList.add('still');if(sessionStorage.getItem('tn-hop')){d.classList.add('arriving')}}catch(e){}})(document.documentElement)</script>
<script src="${up}site.js" defer></script>
</head>
<body class="page-${page.slug || 'home'}">
<a class="skip" href="#main">${t('Skip to content', 'انتقل إلى المحتوى')}</a>
<header class="top" data-top>
  <div class="top-in">
    <a class="logo" href="${url('')}" aria-label="${t('TeddyNest home', 'الصفحة الرئيسية لتيدي نست')}">${logo}</a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="menu"><span class="sr">${t('Menu', 'القائمة')}</span><i></i><i></i><i></i></button>
    <div class="menu" id="menu">
      <nav aria-label="${t('Main', 'الرئيسية')}"><ul class="nav" data-nav>${links}</ul></nav>
      <a class="lang" href="${url(page.slug, other)}" lang="${other}" hreflang="${other}">${t('عربي', 'English')}</a>
      <div class="top-cta">
        <a class="btn btn-plain" href="${url('parent-portal')}">${t('Parent portal', 'بوابة ولي الأمر')}</a>
        <a class="btn btn-primary" href="${url('apply')}">${t('Apply online', 'قدّم الآن')}</a>
      </div>
    </div>
  </div>
  <div class="read" aria-hidden="true"><i></i></div>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="foot">
  <div class="foot-in">
    <a class="logo" href="${url('')}" aria-label="${t('TeddyNest home', 'الصفحة الرئيسية لتيدي نست')}">${logo}</a>
    <nav aria-label="${t('Explore', 'استكشف')}"><h2>${t('Explore', 'استكشف')}</h2><ul>
      <li><a href="${url('our-school')}">${t('About', 'عن المدرسة')}</a></li>
      <li><a href="${url('programs')}">${t('Programs', 'البرامج')}</a></li>
      <li><a href="${url('life-at-school')}">${t('Daily life', 'الحياة اليومية')}</a></li>
      <li><a href="${url('admissions')}">${t('Admissions', 'القبول')}</a></li></ul></nav>
    <nav aria-label="${t('For families', 'للأسر')}"><h2>${t('For families', 'للأسر')}</h2><ul>
      <li><a href="${url('our-school#safety')}">${t('Safety', 'السلامة')}</a></li>
      <li><a href="${url('our-school#policies')}">${t('Policies', 'السياسات')}</a></li>
      <li><a href="${url('admissions#faq')}">${t('FAQ', 'الأسئلة الشائعة')}</a></li>
      <li><a href="${url('visit-contact')}">${t('Contact', 'التواصل')}</a></li>
      <li><a href="${url('careers')}">${t('Careers', 'الوظائف')}</a></li></ul></nav>
  </div>
  <div class="foot-end">
    <p>${t('Fictional portfolio concept. Not a real school or admissions service.', 'مشروع افتراضي للعرض وليس مدرسة أو خدمة قبول فعلية.')} <a href="${url('privacy')}">${t('Privacy notice', 'إشعار الخصوصية')}</a></p>
    <button type="button" class="motion" data-motion aria-pressed="false" data-on="${t('Play animations', 'تشغيل الحركة')}" data-off="${t('Pause animations', 'إيقاف الحركة')}">${t('Pause animations', 'إيقاف الحركة')}</button>
  </div>
</footer>
<div class="hop" aria-hidden="true">${art('mark')}<b></b></div>
<template id="walker">${art('mark')}</template>
</body>
</html>
`;
}
