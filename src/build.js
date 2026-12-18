// DriveGo static site generator: node src/build.js  ->  dist/
const fs = require('fs'), path = require('path');
const DIST = path.join(__dirname, '..', 'docs');
const VER = require('crypto').createHash('md5').update(fs.readFileSync(path.join(__dirname,'style.css'))).update(fs.readFileSync(path.join(__dirname,'main.js'))).digest('hex').slice(0,8);
const SITE = 'https://drivego.com.ua';
const PHONE = { tel: '+380668899792', view: '+38 (066) 889-97-92' };
const PHONE_RENT = { tel: '+380668899792', view: '+38 (066) 88-99-792' };
const PHONE_STO = { tel: '+380687926615', view: '(068) 792-66-15' };
const TG = 'https://t.me/DriveGo_zp', WA = 'https://wa.me/+380676128505';
const ROUTE = a => `https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=${encodeURIComponent(a + ', Запоріжжя')}`;
const MAPS = 'https://maps.app.goo.gl/GHa29Fp6hmWR9HpKA';

/* ------------------------------------------------------------ icons */
const ICONS = {
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  arrow: '<path d="M4 12h15m-6-6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  up: '<path d="M12 20V5m-6 6l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  clock: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.800 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  tg: '<path d="M21 4L3 11l5.500 2L10 19l3-3.500 4.500 3.500L21 4zM8.500 13L18 7l-7 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>',
  wa: '<path d="M4 20l1.200-4.200A8 8 0 1112 20a8 8 0 01-3.800-1L4 20z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.800-2-1-.9.900c-.9-.4-1.700-1.200-2.100-2.100l.9-.9-1-2L9 8.500z" fill="currentColor"/>',
  x: '<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  search: '<circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M16.500 16.500L21 21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  zoom: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  fuel: '<path d="M5 20V5a1 1 0 011-1h7a1 1 0 011 1v15M5 20h9M14 9h2.500a1.500 1.500 0 011.500 1.500V16a1.500 1.500 0 003 0V8l-3-3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.500 8h4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  gear: '<circle cx="6" cy="6" r="2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="18" cy="6" r="2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="6" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="18" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M6 8v8M18 8v8M6 12h12" fill="none" stroke="currentColor" stroke-width="1.7"/>',
  seat: '<circle cx="9" cy="7" r="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 20c0-3.500 2.700-6 6-6s6 2.500 6 6M16 4.500a3 3 0 010 5.500M18 14.500c1.800.8 3 2.700 3 5.500" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  chev: '<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>',
  left: '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>',
  right: '<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>',
  ok: '<path d="M5 12.500l4.500 4.500L19 7.500" fill="none" stroke="#0b1122" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'
};
const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(ICONS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')}</svg>`;
const ic = (n, cls = '') => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${n}"/></svg>`;

/* ------------------------------------------------------------ images */
const IMG_DIR = path.join(DIST, 'assets/img');
const imgFiles = fs.readdirSync(IMG_DIR);
function widths(name) { return imgFiles.map(f => f.match(new RegExp('^' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '-(\\d+)\\.webp$'))).filter(Boolean).map(m => +m[1]).sort((a, b) => a - b); }
function img(P, name, alt, { cls = '', sizes = '100vw', lazy = true, prio = false } = {}) {
  const ws = widths(name); if (!ws.length) throw new Error('missing image ' + name);
  const max = ws[ws.length - 1];
  const srcset = ws.length > 1 ? ` srcset="${ws.map(w => `${P}assets/img/${name}-${w}.webp ${w}w`).join(', ')}" sizes="${sizes}"` : '';
  const dim = (() => { const b = fs.readFileSync(path.join(IMG_DIR, `${name}-${max}.webp`)); return null; })();
  return `<img src="${P}assets/img/${name}-${max}.webp"${srcset} alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''} ${prio ? 'fetchpriority="high"' : lazy ? 'loading="lazy"' : ''} decoding="async">`;
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const money = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');

/* ------------------------------------------------------------ data */
const CARS = [
  { slug: 'chevrolet-lacetti', name: 'Шевроле Лачетті', variant: '', price: 3200, from: false, card: 'lacetti-card', imgs: ['lacetti-1', 'lacetti-2', 'lacetti-3', 'lacetti-4'], alt: 'Шевроле Лачетті червоний хетчбек',
    cond: { type: 'line', lines: ['3 200 грн / тиждень – ремонт авто за рахунок компанії.'] } },
  { slug: 'shevrole-aveo', name: 'Шевроле Авео', variant: 'Червоний', price: 2500, from: false, card: 'aveo-red-4', imgs: ['aveo-red-1', 'aveo-red-2', 'aveo-red-3', 'aveo-red-4', 'aveo-red-5'], alt: 'Шевроле Авео червоний',
    cond: { type: 'opts', title: 'Маємо декілька варіантів оренди:', opts: ['2500 грн / тиждень – ремонт авто за рахунок компанії.', '2500 грн /тиждень – під викуп на 2 роки, ремонт за рахунок водія.', '60/40% від каси та ремонт за рахунок компанії.'] } },
  { slug: 'chevrolet-aveo-blue', name: 'Шевроле Авео', variant: 'Синій', price: 3000, from: false, card: 'aveo-blue-2', imgs: ['aveo-blue-1', 'aveo-blue-2', 'aveo-blue-3'], alt: 'Шевроле Авео синій',
    cond: { type: 'line', lines: ['3 000 грн / тиждень – ремонт авто за рахунок компанії.'] } },
  { slug: 'deo-lanos', name: 'Део Ланос', variant: '', price: 2400, from: true, card: 'lanos-3', imgs: ['lanos-1', 'lanos-2', 'lanos-3', 'lanos-4', 'lanos-5'], alt: 'Део Ланос сріблястий',
    cond: { type: 'lanos' } }
];
const carUrl = c => `2025/03/30/${c.slug}/`;
const carTitle = c => c.name + (c.variant ? ' ' + c.variant : '');

const STO = [
  ['Покраска та рихтування автомобілів', 'Ваша машина постраждала у ДТП? Потрібно оновити колір чи усунути вм’ятину? Ми допоможемо швидко, якісно та за розумною ціною', 'sto-paint'],
  ['Чистка радіатора пічки не знімаючи', 'Фахівці проведуть повноцінну чистку радіатора пічки вашого авто', 'sto-radiator'],
  ['Заправка та Ремонт автокондиціонерів', 'Фахівці проведуть повноцінну діагностику, заміну фільтрів та заправку кондиціонера', 'sto-ac'],
  ['Заміна мастила у коробці автомат', 'Заміна мастил в Запоріжжі. У нас це можна зробити протягом 10-15 хвилин з мінімальними витратами.', 'sto-atf'],
  ['Заміна мастила', 'Заміна мастил в Запоріжжі. У нас це можна зробити протягом 10-15 хвилин з мінімальними витратами.', 'sto-oil'],
  ['Діагностика автомобіля', 'Діагностика автомобіля в Запоріжжі на наявність дефектів або поломок: гальмівної системи, двигуна, системи запалювання, ходової частини та інших складових автомобіля.', 'sto-diag'],
  ['Заміна рідин', 'Існує 5 видів рідин, які потребують періодичної заміни. Ми проводимо швидку і якісну заміну будь-якої рідини вашого авто, за необхідності робимо промивку системи.', 'sto-fluids'],
  ['Заміна фільтрів', 'Фахівці оглядають автомобіль на витягі. Після клієнту видають перелік рекомендацій щодо ремонту ходової', 'sto-filters'],
  ['Ремонт двигуна', 'Фахівці проведуть повноцінну діагностику вашого двигуна та нададуть висновок про доцільність його ремонту', 'sto-engine'],
  ['Ремонт генератора', 'Фахівці проведуть повноцінну діагностику генератора та нададуть висновок про доцільність його ремонту', 'sto-alternator'],
  ['Ремонт КПП', 'Фахівці проведуть повноцінну діагностику та нададуть висновок про доцільність ремонту', 'sto-gearbox'],
  ['Ремонт Гальмівної системи', 'Фахівці проведуть повноцінну діагностику та нададуть висновок про доцільність ремонту', 'sto-brakes'],
  ['Ремонт рульової системи', 'Фахівці проведуть повноцінну діагностику та нададуть висновок про доцільність ремонту', 'sto-steering'],
  ['Чистка форсунок', 'Фахівці проведуть повноцінну діагностику та нададуть висновок про доцільність ремонту, та проведуть чистку', 'sto-injectors'],
  ['Комп\'ютерна діагностика', 'Провівши комп’ютерну діагностику у нас, ви зрозумієте, які є проблеми у авто і як скоро їх потрібно вирішити, щоб не погіршити проблеми з машиною', 'sto-computer'],
  ['Автоелектрик', 'Ремонт або заміна електропроводки;\nЗаміна несправних датчиків;\nЗаміна несправних реле;\nта багато інших видів робіт', 'sto-electric'],
  ['Установка ГБО', 'Правильно підібремо ГБО;\nЯкісно встановимо обладнання на автомобіль;\nЗдійснюємо індивідуальне налаштування в русі.', 'sto-gbo'],
  ['Шиномонтаж', 'Проведемо шиномонтаж вашого авто', 'sto-tyres']
];

/* ------------------------------------------------------------ components */
const NAV = [
  ['Головна', ''], ['Вантажні перевезення', 'trucking/'], ['Оренда авто', 'rentcar/', 'cars'], ['Робота водієм таксі', 'cabdriver/'], ['СТО', 'sto/']
];
function header(P, page, cta) {
  const cur = key => (page.nav === key ? ' aria-current="page"' : '');
  const items = NAV.map(([t, h, sub]) => `<li${sub ? ' class="has-sub"' : ''}><a class="nl" href="${P}${h}"${cur(h)}>${t}${sub ? ic('chev', 'chev') : ''}</a>${sub ? `<ul class="sub">${CARS.map(c => `<li><a href="${P}${carUrl(c)}">${carTitle(c)}${ic('arrow')}</a></li>`).join('')}</ul>` : ''}</li>`).join('');
  const m = NAV.map(([t, h, sub]) => `<a class="m" href="${P}${h}"${cur(h)}>${t}</a>${sub ? `<div class="msub">${CARS.map(c => `<a href="${P}${carUrl(c)}">${carTitle(c)}</a>`).join('')}</div>` : ''}`).join('');
  return `<header class="hdr"><div class="wrap">
<a class="logo" href="${P || './'}" aria-label="DriveGo — на головну"><img class="l-white" src="${P}assets/img/logo-white.png" width="750" height="221" alt="DriveGo"><img class="l-dark" src="${P}assets/img/logo.png" width="750" height="221" alt="" aria-hidden="true"></a>
<nav aria-label="Основне меню"><ul class="nav">${items}</ul></nav>
<div class="hdr-cta"><a class="hdr-tel" href="tel:${page.phone.tel}">${ic('phone')}${page.phone.view}</a><button class="btn sm" type="button" data-modal data-subject="">${cta}</button></div>
<button class="burger" type="button" aria-label="Відкрити меню" aria-expanded="false" aria-controls="mnav"><i></i><i></i></button>
</div><div class="progress" aria-hidden="true"></div></header>
<div class="mnav" id="mnav"><div>${m}</div><div class="mfoot"><a class="tel" href="tel:${page.phone.tel}">${page.phone.view}</a><button class="btn block" type="button" data-modal data-subject="">${cta}${ic('arrow')}</button></div></div>`;
}
const tgwa = (cls = '') => `<div class="msgrs"><a class="msgr ${cls}" href="${TG}" target="_blank" rel="noopener">${ic('tg')}Telegram</a><a class="msgr ${cls}" href="${WA}" target="_blank" rel="noopener">${ic('wa')}Whatsapp</a></div>`;
function footer(P, f) {
  const meta = [];
  if (f.hours) meta.push(`<span>${ic('clock')}<span style="white-space:pre-line">${f.hours}</span></span>`);
  if (f.hours2) meta.push(`<span>${ic('clock')}${f.hours2}</span>`);
  if (f.addr) meta.push(`<span>${ic('pin')}${f.maps ? `<a href="${MAPS}" target="_blank" rel="noopener">${f.addr}</a>` : f.route ? `<a href="${ROUTE(f.route)}" target="_blank" rel="noopener" title="Прокласти маршрут">${f.addr} — маршрут</a>` : f.addr}</span>`);
  return `<footer class="ftr"><div class="bgf" aria-hidden="true">${img(P, 'bg-road', '', { sizes: '100vw' })}</div><div class="dash dim" aria-hidden="true"></div>
<div class="wrap">${f.title ? `<p class="big">${f.title}</p>` : '<div style="height:56px"></div>'}
<div class="cols"><div><a class="logo" href="${P || './'}"><img src="${P}assets/img/logo-white.png" width="750" height="221" alt="DriveGo" loading="lazy"></a></div>
<div><h4>Розділи</h4><ul class="links">${NAV.map(([t, h]) => `<li><a href="${P}${h}">${t}</a></li>`).join('')}${CARS.map(c => `<li><a href="${P}${carUrl(c)}">${carTitle(c)}</a></li>`).join('')}</ul></div>
<div class="ct"><h4>Контакти</h4><a class="tel" href="tel:${f.phone.tel}">${f.phone.view}</a><div class="meta">${meta.join('')}</div>${f.msgr ? tgwa() : ''}</div></div>
<div class="bot"><span>© DriveGo, Запоріжжя</span><button class="totop" type="button" data-top>вгору ${ic('up')}</button></div></div></footer>
<a class="fab" href="tel:${f.phone.tel}" aria-label="Зателефонувати ${f.phone.view}">${ic('phone')}</a>`;
}
function modal(P, { email, desc, key }) {
  return `<dialog class="modal" id="callback" aria-labelledby="cb-t"><button class="x" type="button" data-close aria-label="Закрити">${ic('x')}</button>
<div class="mg"><div class="side">${img(P, key ? 'key' : 'bg-city', '', {})}<small>Телефон</small><a class="tel" href="tel:${PHONE.tel}">${PHONE.view}</a></div>
<div class="body"><div class="done" role="status"><div class="ok">${ic('ok')}</div><h2>Дякуємо!</h2><p class="desc">Заявку сформовано. Якщо вікно месенджера не відкрилось — зателефонуйте нам: <a href="tel:${PHONE.tel}"><b>${PHONE.view}</b></a>.</p><button class="btn ink" type="button" data-close>Закрити</button></div>
<h2 id="cb-t">Зворотній дзвінок</h2><p class="desc">${desc}</p><div class="subj" aria-live="polite"></div>
<form novalidate><input type="hidden" name="subject">
<div class="fld"><label for="f-name">Ім'я*</label><input id="f-name" name="name" autocomplete="name" required><span class="em">Вкажіть ім’я</span></div>
<div class="fld"><label for="f-phone">Телефон*</label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+38 (0__) ___-__-__" required><span class="em">Вкажіть коректний номер телефону</span></div>
${email ? `<div class="fld"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email"><span class="em">Перевірте адресу електронної пошти</span></div>` : ''}
<div class="fld"><label for="f-comment">Коментар</label><textarea id="f-comment" name="comment"></textarea></div>
<button class="btn block" type="submit">Відправити${ic('arrow')}</button></form></div></div></dialog>`;
}
function head(P, p) {
  const url = SITE + '/' + p.url;
  return `<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)}</title><meta name="claude:search" content="Многосторінковий сайт української компанії DriveGo із Запоріжжя: вантажні перевезення, оренда авто, робота водієм таксі та автосервіс (СТО). Темно-синій дизайн з м'ятним акцентом, каталог авто, форми зворотного дзвінка."><meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${url}"><meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#0b1122">
<meta property="og:type" content="website"><meta property="og:site_name" content="DriveGo"><meta property="og:locale" content="uk_UA"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/assets/img/${p.og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="${P}assets/img/favicon-64.png"><link rel="apple-touch-icon" href="${P}assets/img/apple-touch-icon.png">
<link rel="preload" href="${P}assets/fonts/unbounded-cyrillic.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="${P}assets/fonts/onest-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${P}assets/css/fonts.css"><link rel="stylesheet" href="${P}assets/css/style.css?v=${VER}">
<script>document.documentElement.classList.add('js')</script>
<script type="application/ld+json">${JSON.stringify(p.ld)}</script></head>`;
}
function page(p) {
  const P = '../'.repeat(p.url.split('/').filter(Boolean).length);
  const html = `${head(P, p)}<body class="${p.light ? 'light-top' : ''}" data-endpoint="">
<a class="skip" href="#main">Перейти до змісту</a>${sprite}
${header(P, p, p.cta)}
<main id="main">${p.body(P)}</main>
${footer(P, p.footer)}
${modal(P, p.modal)}${p.extra ? p.extra(P) : ''}
<script src="${P}assets/js/main.js?v=${VER}" defer></script></body></html>`;
  const out = path.join(DIST, p.url, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, html);
  return p.url;
}
const rv = (d) => `class="rv" style="--d:${d}s"`;
const ORG = { '@type': 'LocalBusiness', name: 'DriveGo', url: SITE, telephone: PHONE.tel, areaServed: 'Запоріжжя', address: { '@type': 'PostalAddress', addressLocality: 'Запоріжжя', addressCountry: 'UA' }, image: SITE + '/assets/img/logo.png' };
const ld = extra => ({ '@context': 'https://schema.org', '@graph': [ORG, ...(extra ? [extra] : [])] });

/* ------------------------------------------------------------ pages */
const pages = [];

/* HOME */
pages.push({
  url: '', nav: '', phone: PHONE, cta: 'Замовити дзвінок', og: 'bg-home-960.webp',
  title: 'DriveGo — багатопрофільна компанія у Запоріжжі: вантажні перевезення, оренда авто, автосервіс',
  desc: 'DriveGo — багатопрофільна компанія у Запоріжжі: вантажні перевезення, оренда авто та автосервіс (СТО). Телефонуйте: ' + PHONE.view,
  ld: ld(), modal: { email: false, desc: 'Залиште свої контактні дані і наш оператор зв’яжеться з Вами.' },
  footer: { title: 'Багатопрофільна компанія у Запоріжжі', phone: PHONE, hours: 'Пн – Сб\nз 8:00 – до 18:00,\nцілодобово', addr: 'м. Запоріжжя', maps: true },
  body: P => `
<section class="hero home-hero" data-hero><div class="wrap">
  <div class="top"><h1 ${rv(0)}>Багатопрофільна компанія <span>у Запоріжжі</span></h1>
  </div>
  <div class="hero-contacts rv" style="--d:.15s"><div class="call"><span class="ico">${ic('phone')}</span><div><small>Телефон</small><a href="tel:${PHONE.tel}">${PHONE.view}</a></div></div>
  <div class="hc"><small>Графік</small><span>Пн – Сб з 8:00 – до 18:00, цілодобово</span></div>
  <div class="hc"><small>Локація</small><a href="${MAPS}" target="_blank" rel="noopener">м. Запоріжжя ↗</a></div></div>
  <div class="panels rv" style="--d:.25s">
    <a class="panel" href="${P}trucking/"><span class="num">01<b>${ic('arrow')}</b></span>${img(P, 'movers', 'Вантажні перевезення — вантажники та авто', { sizes: '(max-width:900px) 100vw, 45vw', prio: true })}<h2>Вантажні перевезення</h2></a>
    <a class="panel" href="${P}rentcar/"><span class="num">02<b>${ic('arrow')}</b></span>${img(P, 'aveo-red-4', 'Оренда авто — Шевроле Авео', { sizes: '(max-width:900px) 100vw, 45vw', prio: true })}<h2>Оренда авто</h2></a>
    <a class="panel" href="${P}sto/"><span class="num">03<b>${ic('arrow')}</b></span>${img(P, 'slide-engine', 'Автосервіс — моторний ремонт та діагностика', { sizes: '(max-width:900px) 100vw, 45vw', prio: true, cls: 'pos-r' })}<h2>Автосервіс</h2></a>
  </div></div></section>
<div class="marquee" aria-hidden="true"><div class="track">${'<span>Автосервіс</span><span>Вантажні перевезення</span><span>Оренда авто</span>'.repeat(4)}</div></div>
<section class="sec contact-band"><div class="bg" aria-hidden="true">${img(P, 'bg-city', '')}</div><div class="wrap">
  <div class="sec-head rv"><span class="kicker">DriveGo</span><h2>Контакти</h2></div>
  <div class="contact-grid rv"><div><small>Телефон</small><a class="big" href="tel:${PHONE.tel}">${PHONE.view}</a></div><div><small>Графік</small><span class="big">Пн – Сб<br>з 8:00 – до 18:00,<br>цілодобово</span></div><div><small>Локація</small><a class="big" href="${MAPS}" target="_blank" rel="noopener">м. Запоріжжя</a><a class="link-arrow" href="${MAPS}" target="_blank" rel="noopener">Відкрити на карті ${ic('arrow')}</a></div></div>
</div></section>`
});

/* TRUCKING */
const TRUCK_CHIPS = ['Квартирний переїзд', 'Офісний переїзд', 'Вантажне таксі', 'Вантажники'];
const chips = cls => `<div class="chips ${cls}">${TRUCK_CHIPS.map(c => `<span class="chip">${c}</span>`).join('')}</div>`;
pages.push({
  url: 'trucking/', nav: 'trucking/', phone: PHONE, cta: 'Замовити дзвінок', og: 'bg-movers-960.webp',
  title: 'Вантажні перевезення у Запоріжжі — DriveGo',
  desc: 'Вантажні перевезення у Запоріжжі: власний вантажний транспорт, середня ціна в межах міста — 550 грн. Квартирний та офісний переїзд, вантажне таксі, вантажники.',
  ld: ld({ '@type': 'Service', name: 'Вантажні перевезення у Запоріжжі', provider: { '@type': 'LocalBusiness', name: 'DriveGo' }, areaServed: 'Запоріжжя', offers: { '@type': 'Offer', priceCurrency: 'UAH', price: '550', description: '550 грн / година у Запоріжжі' } }),
  modal: { email: false, desc: 'Залиште свої контактні дані і наш оператор зв’яжеться з Вами.' },
  footer: { title: '', phone: PHONE, hours2: 'Пн - Нд: 09.00 - 19.00', addr: 'вул. Червоногвардійська 40/225', route: 'вул. Червоногвардійська 40/225' },
  body: P => `
<section class="hero"><div class="bg" aria-hidden="true">${img(P, 'bg-movers', '', { prio: true })}</div><div class="wrap"><div class="inner">
  <span class="kicker rv">Власний вантажний транспорт</span>
  <h1 class="rv" style="--d:.1s">Вантажні перевезення <em>у Запоріжжі</em></h1>
  <p class="lead rv" style="--d:.2s">Середня ціна на перевезення в межах міста – 550 грн.</p>
  <div class="row rv" style="--d:.3s"><div class="call"><span class="ico">${ic('phone')}</span><div><small>Пн - Нд: 09.00 - 19.00</small><a href="tel:${PHONE.tel}">${PHONE.view}</a></div></div></div>
  <div class="rv" style="--d:.35s">${chips('')}</div>
  <div class="row rv" style="--d:.4s"><button class="btn" type="button" data-modal data-subject="Розрахунок вартості">Розрахунок вартості${ic('arrow')}</button></div>
</div></div><div class="dash dim" aria-hidden="true"></div></section>

<section class="sec"><div class="wrap">
  <div class="sec-head rv"><span class="kicker on-light">Ціна</span><div class="price-hero" style="color:var(--ink)"><b style="color:var(--ink)">550</b><span style="color:var(--muted)">Ціна - 550 грн / година у запоріжжі</span></div></div>
  <div class="fleet">
    <article class="veh rv"><div class="im">${img(P, 'truck-box', 'Вантажний автомобіль із фургоном')}</div><div class="sp"></div></article>
    <article class="veh rv" style="--d:.1s"><div class="im">${img(P, 'truck-van', 'Вантажний мікроавтобус')}</div><ul><li><span>Висота</span><b>2.1 м</b></li><li><span>Ширина</span><b>2.1 м</b></li><li><span>Довжина</span><b>4.5 м</b></li></ul></article>
    <article class="veh rv" style="--d:.2s"><div class="im">${img(P, 'truck-dump', 'Самоскид')}</div><ul><li><span>Висота</span><b>2.1 м</b></li><li><span>Ширина</span><b>2.1 м</b></li><li><span>Довжина</span><b>4.5 м</b></li></ul></article>
  </div></div></section>

<section class="sec dark"><div class="wrap">
  <div class="sec-head rv"><span class="kicker">Вантажні перевезення</span><h2>Доступні вантажоперевезення у Запоріжжі</h2>
  <p>Доступні <strong>вантажоперевезення у Запоріжжі</strong> без посередників та комісій. Ми допоможемо впоратися з будь – яким перевезенням, починаючи від вивозу будівельного сміття, закінчуючи квартирним переїздом. 3 класу вантажних автомобілів під будь – який вигляд вантажних перевезень. За потребою ми надаємо вантажників до 10 осіб на один об’єкт.</p></div>
  <div class="stats rv"><div class="stat"><b data-count="4365">4 365</b><span>Виконаних замовлень</span></div><div class="stat"><b data-count="20973">20 973</b><span>Тон вивезеного вантажу</span></div><div class="stat"><b data-count="11">11</b><span>Років роботи у цій сфері</span></div></div>
  <div style="display:grid;gap:28px;margin-top:48px" class="rv">${chips('')}<div><button class="btn" type="button" data-modal data-subject="Замовити перевезення">Замовити перевезення${ic('arrow')}</button></div></div>
</div></section>

<section class="sec"><div class="wrap split">
  <div class="rv"><span class="kicker on-light">Вантажники</span><h2 style="font-size:clamp(28px,4.2vw,56px);margin:18px 0 20px">Послуги вантажників</h2><p style="font-size:19px;color:var(--muted);margin-bottom:22px">Послуги досвідчених, непитущих, пунктуальних та дуже акуратних вантажників:</p>
  <ul class="checks" style="margin-bottom:34px"><li>Такелажні роботи</li><li>Будь-які переїзди</li><li>Укладання та кріплення вантажу в авто</li><li>Підйом, доставка будівельних матеріалів, побутової техніки, та інше.</li><li>Складання, винесення / занесення, пакування</li><li>Вантажно-розвантажувальні роботи фур, бичків, зилів, мазів, газелей і т.д.</li></ul>
  <button class="btn ink" type="button" data-modal data-subject="Послуги вантажників">Замовити послугу${ic('arrow')}</button></div>
  <div class="movers rv" style="--d:.15s">${img(P, 'movers', 'Вантажники завантажують авто', { sizes: '(max-width:900px) 100vw, 50vw' })}</div>
</div></section>

<section class="sec alt"><div class="wrap">
  <div class="sec-head rv"><span class="kicker on-light">Переваги</span><h2>Нас обирають</h2></div>
  <div class="feats">
    <div class="feat rv"><span class="n">01</span><h3>У зручний час</h3><p>Не потрібно чекати поки звільнитися водій, зателефонувавши заздалегідь ви бронюєте машину на зручний для вас час.</p></div>
    <div class="feat rv" style="--d:.08s"><span class="n">02</span><h3>Завантажимо за вас</h3><p>За потребою ми надаємо вантажників до 10 осіб на один об'єкт.</p></div>
    <div class="feat rv" style="--d:.16s"><span class="n">03</span><h3>3 класи вантажних машин</h3><p>Ми пропонуємо 3 класи автомобілів під будь-який вид вантажних перевезень.</p></div>
    <div class="feat rv" style="--d:.24s"><span class="n">04</span><h3>Досвід 9 років</h3><p>Ми на ринку таксомоторних перевезень вже понад 9 років. Довірте справу професіоналам!</p></div>
  </div></div></section>

<section class="sec big-cta"><div class="bg" aria-hidden="true">${img(P, 'bg-road', '')}</div><div class="wrap"><div class="cta-in">
  <h2 class="rv">Замовити вантажні перевезення у Запоріжжі</h2>
  <a class="call rv" href="tel:${PHONE.tel}" style="--d:.1s"><span class="ico">${ic('phone')}</span><span style="font:500 clamp(24px,3.4vw,40px) var(--f-display)">${PHONE.view}</span></a>
  <button class="btn rv" style="--d:.2s" type="button" data-modal data-subject="Замовити перевезення">Замовити перевезення${ic('arrow')}</button>
  <a class="link-arrow rv" style="--d:.25s" href="${ROUTE('вул. Червоногвардійська 40/225')}" target="_blank" rel="noopener">вул. Червоногвардійська 40/225 — прокласти маршрут ${ic('arrow')}</a></div></div></section>`
});

/* RENT */
const carCard = (P, c, cur) => `<article class="car rv${cur ? ' current' : ''}">${cur ? '<span class="here">Ви переглядаєте</span>' : ''}<a class="cover" href="${P}${carUrl(c)}" aria-label="${carTitle(c)}"></a><div class="ph">${img(P, c.card, carTitle(c) + ' — оренда у Запоріжжі', { sizes: '(max-width:700px) 100vw, 25vw' })}</div>
<div class="bd"><h3>${c.name}${c.variant ? `<span class="col">${c.variant}</span>` : ''}</h3><div class="pr">Ціна: ${c.from ? '<span class="from">від</span>' : ''}<b>${money(c.price)}</b> грн / тиждень</div><div class="go"><span>Детальніше</span><i>${ic('arrow')}</i></div></div></article>`;
const carsGrid = (P, cur) => `<div class="cars">${CARS.map(c => carCard(P, c, c === cur)).join('')}</div>`;
pages.push({
  url: 'rentcar/', nav: 'rentcar/', phone: PHONE_RENT, cta: 'Забронювати', og: 'bg-rent-960.webp',
  title: 'Оренда авто у Запоріжжі — DriveGo',
  desc: 'DriveGo — сів, завів, поїхав! Оренда авто у Запоріжжі: Шевроле Лачетті, Шевроле Авео, Део Ланос. Зручне оформлення, прозорі ціни, надійні авто.',
  ld: ld({ '@type': 'ItemList', name: 'Авто в оренду', itemListElement: CARS.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + '/' + carUrl(c), name: carTitle(c) })) }),
  modal: { email: true, key: true, desc: 'Залиште свої контактні дані і наш оператор зв’яжеться з Вами.' },
  footer: { title: 'Оренда авто у Запоріжжі', phone: PHONE, hours2: 'Цілодобово', addr: 'вул. Вишнева, 42', route: 'вул. Вишнева 42', msgr: true },
  body: P => `
<section class="hero"><div class="bg" aria-hidden="true">${img(P, 'bg-rent', '', { prio: true })}</div><div class="wrap"><div class="inner">
  <span class="kicker rv">Оренда авто на ваш смак у м. Запоріжжя</span>
  <h1 class="rv" style="--d:.1s">DriveGo – <em>сів, завів, поїхав!</em></h1>
  <p class="lead rv" style="--d:.2s">Оренда авто на ваш смак у м. Запоріжжя</p>
  <div class="row rv" style="--d:.3s"><div class="call"><span class="ico">${ic('phone')}</span><div><small>Забронюй авто за номером</small><a href="tel:${PHONE_RENT.tel}">${PHONE_RENT.view}</a></div></div></div>
  <div class="row rv" style="--d:.4s"><button class="btn" type="button" data-modal data-subject="Бронювання авто">Забронювати${ic('arrow')}</button>${tgwa()}</div>
</div></div><div class="dash dim" aria-hidden="true"></div></section>

<section class="sec"><div class="wrap"><div class="feats">
  <div class="feat rv"><span class="n">01</span><h3>Зручне оформлення</h3><p>Мінімум часу та документів для отримання авто</p></div>
  <div class="feat rv" style="--d:.1s"><span class="n">02</span><h3>Прозорі ціни</h3><p>Жодних прихованих платежів, тільки чесні тарифи</p></div>
  <div class="feat rv" style="--d:.2s"><span class="n">03</span><h3>Надійні авто</h3><p>Тільки перевірені авто в гарному технічному стані</p></div>
</div></div></section>

<section class="sec alt" style="padding-top:clamp(56px,7vw,96px)" id="cars"><div class="wrap">
  <div class="sec-head rv"><span class="kicker on-light">Автопарк</span><h2>Ознайомтесь з нашими авто</h2></div>
  ${carsGrid(P)}
  <div class="rv" style="display:flex;flex-wrap:wrap;gap:14px;margin-top:40px"><button class="btn ink" type="button" data-modal data-subject="Бронювання авто">Забронювати${ic('arrow')}</button>${tgwa('on-light')}</div>
</div></section>

<section class="sec"><div class="wrap"><a class="banner-link rv" href="${P}cabdriver/" aria-label="Робота водієм таксі">
  <picture><source media="(max-width:700px)" srcset="${P}assets/img/banner-cab-mob-900.webp"><img src="${P}assets/img/banner-cab-1920.webp" width="1920" height="727" style="height:auto;width:100%" alt="Шукаємо водія для роботи в таксі у м. Запоріжжя" loading="lazy" decoding="async"></picture></a></div></section>`
});

/* CAR DETAIL */
for (const c of CARS) {
  const cond = c.cond.type === 'line' ? `<div class="cond">${c.cond.lines.map(l => `<p>${l}</p>`).join('')}</div>`
    : c.cond.type === 'opts' ? `<div class="cond"><p><b>${c.cond.title}</b></p><ol>${c.cond.opts.map((o, i) => `<li class="opt"><i>${i + 1}.)</i><span>${o}</span></li>`).join('')}</ol></div>`
    : `<div class="cond"><p><b>Для оренди авто, необхідно:</b></p><ul class="checks"><li>Паспорт;</li><li>Посвідчення водія;</li><li>Завдаток 2 500 грн.</li></ul><p>Оренда авто на будь-який термін.</p><p>Ціна договірна, від 2 400 за тиждень.</p><p>Весь ремонт за рахунок компанії.</p></div>`;
  const t = carTitle(c);
  pages.push({
    url: carUrl(c), nav: 'rentcar/', phone: PHONE_RENT, cta: 'Забронювати', og: c.imgs[0] + '-900.webp', light: true,
    title: `${t} — оренда авто у Запоріжжі | DriveGo`,
    desc: `${t}: ${c.from ? 'від ' : ''}${money(c.price)} грн / тиждень. Бензин, механічна коробка, до 5 осіб. Свіжі авто з Польщі, розмитнені. Запоріжжя, вул. Вишнева, 42.`,
    ld: ld({ '@type': 'Product', name: t, image: c.imgs.map(i => `${SITE}/assets/img/${i}-900.webp`), brand: { '@type': 'Brand', name: c.name.split(' ')[0] }, offers: { '@type': 'Offer', priceCurrency: 'UAH', price: String(c.price), availability: 'https://schema.org/InStock', description: 'Оренда, грн / тиждень' } }),
    modal: { email: true, key: true, desc: 'Залиште свої контактні дані і наш оператор зв’яжеться з Вами.' },
    footer: { title: 'Оренда авто у Запоріжжі', phone: PHONE, hours2: 'Цілодобово', addr: 'вул. Вишнева, 42', route: 'вул. Вишнева 42', msgr: true },
    body: P => `
<section class="car-top"><div class="wrap">
  <nav class="crumbs" aria-label="Навігація"><span><a href="${P || './'}">Головна</a></span><span><a href="${P}rentcar/">Оренда авто</a></span><span aria-current="page">${t}</span></nav>
  <div class="car-grid">
    <div class="gal rv"><button class="main" type="button" aria-label="Збільшити фото"><img src="${P}assets/img/${c.imgs[0]}-900.webp" alt="${esc(c.alt)}" width="900" height="675" fetchpriority="high"><span class="zoom">${ic('zoom')}</span></button>
    <div class="thumbs">${c.imgs.map((i, k) => `<button type="button" data-full="${P}assets/img/${i}-900.webp" data-alt="${esc(c.alt)} — фото ${k + 1}" aria-label="Фото ${k + 1}" aria-current="${k === 0}"><img src="${P}assets/img/${i}-480.webp" alt="" loading="lazy" width="480" height="360"></button>`).join('')}</div></div>
    <div class="car-info rv" style="--d:.1s"><h1>${c.name}</h1>${c.variant ? `<span class="variant">${c.variant}</span>` : ''}
      <div class="price-tag"><span>Ціна:</span>${c.from ? '<span>від</span>' : ''}<b>${money(c.price)}</b><span>грн / тиждень</span></div>
      ${cond}
      <div class="note"><p>Пропонуємо свіжі авто в оренду. Авто привезені з Польщі, та розмитнені.</p><p><b>Наша адреса:</b> <a href="${ROUTE('вул. Вишнева 42')}" target="_blank" rel="noopener" style="text-decoration:underline;text-underline-offset:3px">м. Запоріжжя, вул.Вишнева, 42</a> (р-н центрального РАГСу)</p><a class="link-arrow" href="${ROUTE('вул. Вишнева 42')}" target="_blank" rel="noopener">Прокласти маршрут ${ic('arrow')}</a></div>
      <div class="specs"><div class="spec">${ic('fuel')}<small>Тип палива</small><b>Бензин</b></div><div class="spec">${ic('gear')}<small>Коробка передач</small><b>Механічна</b></div><div class="spec">${ic('seat')}<small>Посадкові місця</small><b>До 5 осіб</b></div></div>
      <div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:30px"><button class="btn" type="button" data-modal data-subject="Бронювання: ${t}">Забронювати${ic('arrow')}</button><a class="btn ghost" href="tel:${PHONE_RENT.tel}">${ic('phone')}${PHONE_RENT.view}</a></div>
      <div class="ask"><h3>Бажаєте дізнатись деталі умов аренди авто?</h3><p style="color:var(--muted-d)">Напишіть нам у месенджер</p>${tgwa()}</div>
    </div></div></div></section>
<section class="sec"><div class="wrap"><div class="sec-head rv"><span class="kicker on-light">Автопарк</span><h2>Інші авто в оренду</h2></div>${carsGrid(P, c)}</div></section>`,
    extra: P => `<dialog class="lb" id="lightbox" aria-label="Галерея"><div class="stage"><img alt=""></div><button class="x" type="button" aria-label="Закрити">${ic('x')}</button><button class="p" type="button" aria-label="Попереднє фото">${ic('left')}</button><button class="nx" type="button" aria-label="Наступне фото">${ic('right')}</button><div class="cnt"></div></dialog>`
  });
}

/* CAB DRIVER */
pages.push({
  url: 'cabdriver/', nav: 'cabdriver/', phone: PHONE_RENT, cta: 'Залишити заявку', og: 'bg-taxi-960.webp',
  title: 'Робота водієм таксі у Запоріжжі — DriveGo',
  desc: 'Шукаємо водія для роботи в таксі на авто компанії. Заробітна плата — 60% від каси + чайові. Власна диспетчерська служба. Дзвоніть та пишіть з 9 до 17.',
  ld: ld({ '@type': 'JobPosting', title: 'Водій таксі на авто компанії', description: 'Шукаємо водія для роботи в таксі на авто компанії. Заробітна плата — 60% від каси + чайові.', hiringOrganization: { '@type': 'Organization', name: 'DriveGo', sameAs: SITE }, jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: 'Запоріжжя', addressCountry: 'UA' } }, datePosted: '2025-03-30' }),
  modal: { email: true, key: true, desc: 'Залиште свої контактні дані і наш оператор зв’яжеться з Вами.' },
  footer: { title: 'Робота водієм таксі у Запоріжжі', phone: PHONE, hours: 'Дзвоніть та пишіть з 9 до 17', hours2: 'Цілодобово', msgr: true },
  body: P => `
<section class="hero cab-hero"><div class="bg" aria-hidden="true">${img(P, 'bg-taxi', '', { prio: true })}</div><div class="wrap"><div class="inner">
  <span class="kicker rv">DriveGo – сів, завів, поїхав!</span>
  <h1 class="rv" style="--d:.1s">Шукаємо водія для роботи в <em>таксі</em> на авто компанії.</h1>
  <p class="lead rv" style="--d:.2s">Дзвоніть та пишіть з 9 до 17</p>
  <div class="row rv" style="--d:.3s"><div class="call"><span class="ico">${ic('phone')}</span><div><small>Телефон</small><a href="tel:${PHONE_RENT.tel}">${PHONE_RENT.view}</a></div></div><button class="btn" type="button" data-modal data-subject="Заявка: водій таксі">Залишити заявку${ic('arrow')}</button></div>
</div></div><div class="dash dim" aria-hidden="true"></div></section>

<section class="sec dark" style="padding-top:clamp(56px,7vw,96px)"><div class="wrap">
  <div class="cab-cards">
    <article class="cab-card rv"><span class="n">01</span><h3>Гарні умови співпраці</h3><p>Машини в хорошому стані (маємо особисте СТО).</p><p>Заробітна плата -</p><span class="big">60% від каси + чайові</span></article>
    <article class="cab-card rv" style="--d:.1s"><span class="n">02</span><h3>Власна диспетчерська служба</h3><p>Досвідчені оператори диспетчерської служби</p></article>
    <article class="cab-card rv" style="--d:.2s"><span class="n">03</span><h3>Оформлення</h3><p>Для оформлення достатньо лише:</p><ul class="checks"><li>паспорт;</li><li>посвідчення водія.</li></ul></article>
  </div>
  <div class="split rv" style="margin-top:clamp(48px,6vw,88px)"><div><h2 style="font-size:clamp(26px,3.6vw,46px);margin-bottom:26px">Залиште заявку у формі, або напишіть нам у месенджер</h2><div class="row" style="display:flex;flex-wrap:wrap;gap:14px;align-items:center"><button class="btn" type="button" data-modal data-subject="Заявка: водій таксі">Залишити заявку${ic('arrow')}</button>${tgwa()}</div></div>
  <div style="border-radius:var(--r);overflow:hidden">${img(P, 'key', 'Ключі від авто', { sizes: '(max-width:900px) 100vw, 40vw' })}</div></div>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap"><picture class="rv" style="display:block;border-radius:var(--r);overflow:hidden"><source media="(max-width:700px)" srcset="${P}assets/img/banner-cab-mob-900.webp"><img src="${P}assets/img/banner-cab-1920.webp" width="1920" height="727" style="height:auto;width:100%" alt="Шукаємо водія для роботи в таксі: авто компанії, власна диспетчерська служба, заробітна плата — 60% від каси + чайові" loading="lazy" decoding="async"></picture></div></section>`
});

/* STO */
pages.push({
  url: 'sto/', nav: 'sto/', phone: PHONE_STO, cta: 'Замовити дзвінок', og: 'slide-engine-1415.webp',
  title: 'СТО у Запоріжжі на Вишневій 42 — багатопрофільний автосервіс | DriveGo',
  desc: 'Багатопрофільний автосервіс у Запоріжжі, вул. Вишнева 42: діагностика, ремонт двигуна, КПП, ходової, ГБО, шиномонтаж, покраска. Гарантія на всі роботи. Консультація та запис: ' + PHONE_STO.view,
  ld: { '@context': 'https://schema.org', '@type': 'AutoRepair', name: 'DriveGo СТО', url: SITE + '/sto/', telephone: PHONE_STO.tel, address: { '@type': 'PostalAddress', streetAddress: 'вул. Вишнева, 42', addressLocality: 'Запоріжжя', addressCountry: 'UA' }, image: SITE + '/assets/img/slide-engine-1415.webp', hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Наші послуги', itemListElement: STO.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s[0] } })) } },
  modal: { email: false, desc: 'Залиште свої контактні дані і наш менеджер зв’яжеться з Вами.' },
  footer: { title: '', phone: PHONE, hours: 'Пн – Сб\nз 8:00 – до 18:00, запис (цілодобово)', addr: 'вул. Вишнева 42', route: 'вул. Вишнева 42' },
  body: P => `
<section class="hero sto-hero"><div class="wrap"><div class="grid">
  <div><span class="kicker rv">Багатопрофільний автосервіс м.Запоріжжя</span><h1 class="rv" style="--d:.1s;margin-top:20px">СТО</h1><p class="addr rv" style="--d:.15s"><a href="${ROUTE('вул. Вишнева 42')}" target="_blank" rel="noopener" title="Прокласти маршрут">Вишнева 42 ↗</a></p><p class="sub rv" style="--d:.2s">Багатопрофільний автосервіс м.Запоріжжя</p>
  <div class="row rv" style="--d:.3s;display:flex;flex-wrap:wrap;gap:20px;align-items:center"><div class="call"><span class="ico">${ic('phone')}</span><div><small>Консультація та запис:</small><a href="tel:${PHONE_STO.tel}">${PHONE_STO.view}</a></div></div><button class="btn" type="button" data-modal data-subject="">Замовити дзвінок${ic('arrow')}</button><a class="btn ghost" href="${ROUTE('вул. Вишнева 42')}" target="_blank" rel="noopener">${ic('pin')}Маршрут</a></div></div>
  <div class="slider rv" style="--d:.2s" role="region" aria-roledescription="слайдер" aria-label="Послуги СТО"><div class="s on">${img(P, 'slide-engine', 'Моторний ремонт, діагностика', { prio: true, sizes: '(max-width:900px) 100vw, 55vw' })}</div><div class="s">${img(P, 'slide-chassis', 'Ремонт ходової частини, діагностика', { sizes: '(max-width:900px) 100vw, 55vw' })}</div>
  <div class="dots"><button type="button" class="on" aria-label="Слайд 1"></button><button type="button" aria-label="Слайд 2"></button></div></div>
</div></div><div class="dash dim" aria-hidden="true"></div></section>

<section class="sec" id="services"><div class="wrap">
  <div class="sec-head rv"><span class="kicker on-light">Автосервіс</span><h2>Наші послуги</h2></div>
  <div class="search rv"><label class="sr" for="svc-search">Пошук послуги</label>${ic('search')}<input id="svc-search" type="search" placeholder="Пошук..." autocomplete="off"></div>
  <div class="svcs">${STO.map(([n, d, im], k) => `<article class="svc rv" style="--d:${(k % 4) * .06}s"><div class="ph">${img(P, im, n, { sizes: '(max-width:600px) 100vw, 280px' })}</div><div class="bd"><h3>${n}</h3><p>${d}</p></div><button class="btn ghost sm" type="button" data-modal data-subject="${esc(n)}">Замовити дзвінок</button></article>`).join('')}</div>
  <p class="noresult" role="status">Нічого не знайдено. Зателефонуйте нам: <a href="tel:${PHONE_STO.tel}"><b>${PHONE_STO.view}</b></a></p>
</div></section>

<section class="sec quick"><div class="bg" aria-hidden="true">${img(P, 'slide-chassis', '')}</div><div class="wrap"><div class="q-in">
  <div><h2 class="rv">Запишіться на СТО в 1 клік</h2><p class="rv" style="--d:.1s">Наш менеджер передзвонить Вам для уточнення списку робіт у зручний для Вас час</p></div>
  <div class="rv" style="--d:.2s"><button class="btn block" type="button" data-modal data-subject="Дізнатись ціну">Дізнатись ціну${ic('arrow')}</button></div></div></div></section>

<section class="sec"><div class="wrap split" style="align-items:start">
  <div class="rv"><span class="kicker on-light">Автосервіс на Вишневій 42</span><h2 style="font-size:clamp(28px,4.2vw,56px);margin-top:18px">СТО у Запоріжжі</h2></div>
  <p class="prose rv" style="--d:.1s">Час забути про щоденні поїздки на СТО в Запоріжжі! Ми робимо роботу якісно, тому надаємо гарантію і гарантійне обслуговування на тривалий період. СТО в Запоріжжі дуже багато, але автосервіс на Вишневій 42 для багатьох наших клієнтів став єдиним. Всі автомобілісти стикалися з проблемою ремонту авто, і тут на ринку сотні пропозицій. Але дійсно якісно, роботу роблять далеко не всі. Майстри нашого СТО в Запоріжжі – це фахівці високого рівня. Ціни на наші послуги знаходяться в середньому діапазоні, і ми не плануємо їх підвищувати. Все це завдяки клієнтам, які стають постійними і радять нас друзям. Ми надаємо широкий спектр послуг з ремонту агрегатів автомобіля в Запоріжжі.</p>
</div></section>
<section class="sec alt" style="padding-top:clamp(56px,7vw,96px)"><div class="wrap"><div class="sec-head rv"><span class="kicker on-light">Переваги</span><h2>Чому наше СТО?</h2></div>
  <div class="why"><div class="rv"><span class="n">01</span><p>якісні та перевірені матеріали та комплектуючі</p></div><div class="rv" style="--d:.08s"><span class="n">02</span><p>високоякісний сервіс</p></div><div class="rv" style="--d:.16s"><span class="n">03</span><p>гарантія на всі роботи, запчастини та комплектуючі</p></div></div></div></section>
<section class="sec dark"><div class="wrap"><p class="sto-end rv">Всі види ремонту авто у Запоріжжі</p></div></section>`
});

/* ------------------------------------------------------------ write */
fs.mkdirSync(path.join(DIST, 'assets/css'), { recursive: true }); fs.mkdirSync(path.join(DIST, 'assets/js'), { recursive: true });
fs.copyFileSync(path.join(__dirname, 'style.css'), path.join(DIST, 'assets/css/style.css'));
fs.copyFileSync(path.join(__dirname, 'main.js'), path.join(DIST, 'assets/js/main.js'));
fs.copyFileSync(path.join(DIST, 'assets/fonts/fonts.css'), path.join(DIST, 'assets/css/fonts.css'));
const urls = pages.map(page);
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemap.org/schemas/sitemap/0.9">\n`.replace('sitemap.org/schemas/sitemap', 'sitemaps.org/schemas/sitemap') + urls.map(u => `  <url><loc>${SITE}/${u}</loc></url>`).join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('built', urls.length, 'pages');
