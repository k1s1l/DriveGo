/* DriveGo — interactions (no dependencies) */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CONFIG = { endpoint: document.body.dataset.endpoint || '', waPhone: '380676128505' };

  /* header: solid on scroll + progress line + back-to-top */
  const hdr = $('.hdr'), bar = $('.progress');
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('solid', y > 40);
    if (bar) bar.style.transform = `scaleX(${h > 0 ? Math.min(y / h, 1) : 0})`;
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  $$('[data-top]').forEach(b => b.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })));

  /* mobile menu */
  const burger = $('.burger'), mnav = $('.mnav');
  const setMenu = open => {
    root.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    document.body.style.overflow = open ? 'hidden' : '';
    mnav.toggleAttribute('inert', !open);
  };
  if (burger) {
    mnav.setAttribute('inert', '');
    burger.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
    $$('a, button[data-modal]', mnav).forEach(a => a.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
    matchMedia('(min-width:1081px)').addEventListener('change', e => e.matches && setMenu(false));
  }

  /* scroll reveal */
  const rvs = $$('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    rvs.forEach(el => io.observe(el));
  } else rvs.forEach(el => el.classList.add('in'));

  /* count-up numbers */
  const fmt = n => n.toLocaleString('uk-UA').replace(/\u00a0|\u202f/g, ' ');
  $$('[data-count]').forEach(el => {
    const to = +el.dataset.count;
    if (reduce || !('IntersectionObserver' in window)) return;
    el.textContent = '0';
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return; o.disconnect();
      const t0 = performance.now(), dur = 1800;
      const step = t => { const p = Math.min((t - t0) / dur, 1), v = 1 - Math.pow(1 - p, 4); el.textContent = fmt(Math.round(to * v)); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: .5 }).observe(el);
  });

  /* modal + form */
  const modal = $('#callback');
  if (modal) {
    const form = $('form', modal), subj = $('.subj', modal), done = $('.done', modal);
    const open = s => {
      modal.classList.remove('is-sent'); done.classList.remove('show');
      $$('.fld', form).forEach(f => f.classList.remove('err'));
      subj.classList.toggle('show', !!s); subj.textContent = s || '';
      form.elements.subject.value = s || '';
      modal.showModal(); setTimeout(() => form.elements.name.focus(), 60);
    };
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-modal]'); if (!t) return;
      e.preventDefault(); open(t.dataset.subject || '');
    });
    $$('[data-close]', modal).forEach(b => b.addEventListener('click', () => modal.close()));
    modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

    const phone = form.elements.phone;
    phone.addEventListener('input', () => {
      let d = phone.value.replace(/\D/g, '');
      if (d.startsWith('380')) d = d.slice(2); else if (d.startsWith('38')) d = d.slice(2); else if (d.startsWith('0')) { /* ok */ } else if (d) d = '0' + d;
      d = d.slice(0, 10);
      let o = d ? '+38 ' : '';
      if (d.length) o += '(' + d.slice(0, 3);
      if (d.length >= 3) o += ') ';
      if (d.length > 3) o += d.slice(3, 6);
      if (d.length > 6) o += '-' + d.slice(6, 8);
      if (d.length > 8) o += '-' + d.slice(8, 10);
      phone.value = o;
    });
    const check = () => {
      let ok = true;
      const rule = {
        name: v => v.trim().length >= 2,
        phone: v => v.replace(/\D/g, '').length === 12,
        email: v => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
      };
      for (const k in rule) { const el = form.elements[k]; if (!el) continue; const good = rule[k](el.value); el.closest('.fld').classList.toggle('err', !good); if (!good) { ok = false; } }
      return ok;
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!check()) { const bad = $('.fld.err input', form); bad && bad.focus(); return; }
      const data = Object.fromEntries(new FormData(form));
      data.page = document.title; data.url = location.href;
      const text = ['Заявка з сайту DriveGo', data.subject && `Тема: ${data.subject}`, `Ім'я: ${data.name}`, `Телефон: ${data.phone}`, data.email && `Email: ${data.email}`, data.comment && `Коментар: ${data.comment}`, `Сторінка: ${document.title}`].filter(Boolean).join('\n');
      const btn = $('button[type=submit]', form); btn.disabled = true;
      let sent = false;
      if (CONFIG.endpoint) {
        try { const r = await fetch(CONFIG.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) }); sent = r.ok; } catch (_) { }
      }
      if (!sent) window.open(`https://wa.me/${CONFIG.waPhone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      btn.disabled = false; form.reset(); modal.classList.add('is-sent'); done.classList.add('show');
    });
  }

  /* gallery + lightbox (car pages) */
  const gal = $('.gal');
  if (gal) {
    const main = $('.main img', gal), thumbs = $$('.thumbs button', gal), lb = $('#lightbox');
    let i = 0;
    const set = n => {
      i = (n + thumbs.length) % thumbs.length;
      const b = thumbs[i]; main.src = b.dataset.full; main.srcset = ''; main.alt = b.dataset.alt;
      thumbs.forEach((t, k) => t.setAttribute('aria-current', k === i));
      if (lb && lb.open) { $('img', lb).src = b.dataset.full; $('img', lb).alt = b.dataset.alt; $('.cnt', lb).textContent = `${i + 1} / ${thumbs.length}`; }
    };
    thumbs.forEach((b, k) => b.addEventListener('click', () => set(k)));
    $('.main', gal).addEventListener('click', () => { lb.showModal(); set(i); });
    if (lb) {
      $('.x', lb).addEventListener('click', () => lb.close());
      $('.p', lb).addEventListener('click', () => set(i - 1));
      $('.nx', lb).addEventListener('click', () => set(i + 1));
      lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('stage')) lb.close(); });
      lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') set(i - 1); if (e.key === 'ArrowRight') set(i + 1); });
    }
  }

  /* STO: slider + live search */
  const slider = $('.slider');
  if (slider) {
    const slides = $$('.s', slider), dots = $$('.dots button', slider);
    let k = 0, t;
    const go = n => { k = (n + slides.length) % slides.length; slides.forEach((s, j) => s.classList.toggle('on', j === k)); dots.forEach((d, j) => { d.classList.toggle('on', j === k); d.setAttribute('aria-current', j === k); }); };
    const play = () => { if (!reduce) t = setInterval(() => go(k + 1), 5500); };
    dots.forEach((d, j) => d.addEventListener('click', () => { clearInterval(t); go(j); play(); }));
    go(0); play();
  }
  const q = $('#svc-search');
  if (q) {
    const cards = $$('.svc'), none = $('.noresult');
    q.addEventListener('input', () => {
      const v = q.value.trim().toLowerCase(); let n = 0;
      cards.forEach(c => { const hit = !v || c.textContent.toLowerCase().includes(v); c.hidden = !hit; if (hit) n++; });
      none.classList.toggle('show', n === 0);
    });
  }
})();
