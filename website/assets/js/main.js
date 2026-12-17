/* Seetal-Print – Interaktion & Bewegung
   Smooth-Scroll (Lenis), Parallaxe, Druckkopf-Einblendung, Menüs, Galerie, Lightbox, Formular */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------- Smooth Scroll ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.095, wheelMultiplier: 0.95, smoothWheel: true });
  }
  const hdr = $('[data-hdr]');
  const offset = () => {
    const sub = $('.subnav');
    return -((hdr ? $('.hdr__bar', hdr).offsetHeight : 0) + (sub ? sub.offsetHeight : 0) + 16);
  };
  const scrollToEl = (el) => {
    if (lenis) lenis.scrollTo(el, { offset: offset(), duration: 1.2 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + offset(), behavior: reduce ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="#"]');
    if (!a || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash) return;
    const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!el) return;
    e.preventDefault();
    closeMobile();
    scrollToEl(el);
    history.pushState(null, '', url.hash);
  });
  // Seite mit Anker geöffnet (z. B. von der Navigation einer anderen Seite)
  if (location.hash) {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) addEventListener('load', () => setTimeout(() => scrollToEl(el), 60), { once: true });
  }

  /* ---------- Header ---------- */
  let lastY = scrollY;
  function updateHeader(y) {
    if (!hdr) return;
    hdr.classList.toggle('is-scrolled', y > 40);
    const menuOpen = $('.nav__item.is-open') || document.body.classList.contains('menu-open');
    if (!menuOpen) {
      if (y > lastY + 4 && y > 320) hdr.classList.add('is-hidden');
      else if (y < lastY - 4 || y < 320) hdr.classList.remove('is-hidden');
    }
    lastY = y;
  }

  /* ---------- Desktop-Navigation (Dropdowns) ---------- */
  const items = $$('.nav__item.has-panel');
  let closeTimer;
  const openItem = (it) => {
    items.forEach((o) => { if (o !== it) closeItem(o); });
    it.classList.add('is-open');
    $('.nav__toggle', it).setAttribute('aria-expanded', 'true');
  };
  const closeItem = (it) => {
    it.classList.remove('is-open');
    $('.nav__toggle', it).setAttribute('aria-expanded', 'false');
  };
  items.forEach((it) => {
    const btn = $('.nav__toggle', it);
    if (finePointer) {
      it.addEventListener('mouseenter', () => { clearTimeout(closeTimer); openItem(it); });
      it.addEventListener('mouseleave', () => { closeTimer = setTimeout(() => closeItem(it), 180); });
    }
    btn.addEventListener('click', () => (it.classList.contains('is-open') ? closeItem(it) : openItem(it)));
    it.addEventListener('focusout', (e) => { if (!it.contains(e.relatedTarget)) closeItem(it); });
    it.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeItem(it); btn.focus(); } });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav__item')) items.forEach(closeItem); });

  /* ---------- Mobile-Menü ---------- */
  const burger = $('.burger');
  const mnav = $('#mnav');
  function closeMobile() {
    if (!mnav || !mnav.classList.contains('is-open')) return;
    mnav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    document.body.style.overflow = '';
    lenis && lenis.start();
  }
  if (burger && mnav) {
    burger.addEventListener('click', () => {
      const open = !mnav.classList.contains('is-open');
      if (!open) return closeMobile();
      mnav.classList.toggle('is-compact', hdr.classList.contains('is-scrolled'));
      mnav.classList.add('is-open');
      burger.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-open');
      document.body.style.overflow = 'hidden';
      hdr.classList.remove('is-hidden');
      lenis && lenis.stop();
    });
    $$('.mnav__acc', mnav).forEach((b) => b.addEventListener('click', () => {
      const li = b.closest('.mnav__item');
      const open = !li.classList.contains('is-open');
      li.classList.toggle('is-open', open);
      b.setAttribute('aria-expanded', String(open));
    }));
    $$('a', mnav).forEach((a) => a.addEventListener('click', () => { if (!a.hash) closeMobile(); }));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mnav.classList.contains('is-open')) { closeMobile(); burger.focus(); } });
    addEventListener('resize', () => { if (innerWidth >= 1100) closeMobile(); });
  }

  /* ---------- Einblenden beim Scrollen ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  $$('.rv, .print, .method').forEach((el) => {
    if (reduce) el.classList.add('is-in');
    else io.observe(el);
  });
  // Bild im Hero sofort "drucken"
  $$('.print.is-hero').forEach((el) => setTimeout(() => el.classList.add('is-in'), 350));

  /* ---------- Parallaxe ---------- */
  const visible = new Set();
  const vio = new IntersectionObserver((entries) => entries.forEach((en) => (en.isIntersecting ? visible.add(en.target) : visible.delete(en.target))), { rootMargin: '20% 0px' });
  const pEls = reduce ? [] : $$('[data-parallax], [data-parallax-bg], .frame--inner');
  pEls.forEach((el) => { el._p = { cur: 0 }; vio.observe(el); });

  function runParallax(vh) {
    visible.forEach((el) => {
      const r = el.getBoundingClientRect();
      const center = r.top + r.height / 2 - vh / 2; // >0 unterhalb der Mitte
      let target;
      if (el.hasAttribute('data-parallax')) {
        target = -center * parseFloat(el.dataset.parallax || 0.06);
        el._p.cur = lerp(el._p.cur, target, 0.14);
        el.style.transform = `translate3d(0, ${el._p.cur.toFixed(2)}px, 0)`;
      } else if (el.hasAttribute('data-parallax-bg')) {
        target = clamp(-center / vh, -1, 1) * vh * 0.12;
        el._p.cur = lerp(el._p.cur, target, 0.14);
        const img = el.querySelector('img');
        if (img) img.style.setProperty('--py', el._p.cur.toFixed(2) + 'px');
      } else {
        // Bild bewegt sich im Rahmen
        target = clamp(-center / vh, -1, 1) * r.height * 0.06;
        el._p.cur = lerp(el._p.cur, target, 0.14);
        const img = el.firstElementChild;
        if (img) img.style.setProperty('--py', el._p.cur.toFixed(2) + 'px');
      }
    });
  }

  /* ---------- Hero: Farben laufen aus dem Register ---------- */
  const passer = $('[data-passer]');

  /* ---------- Laufband ---------- */
  const marquee = $('[data-marquee]');
  let mx = 0, mDir = -1, groupW = 0;
  const measureMarquee = () => { if (marquee) groupW = marquee.firstElementChild.getBoundingClientRect().width; };
  measureMarquee();

  /* ---------- Horizontale Galerie ---------- */
  const hgal = $('.hgal[data-pin]');
  const track = hgal && $('[data-hgal]', hgal);
  const bar = hgal && $('.hgal__bar', hgal);
  const pinMQ = matchMedia('(min-width: 900px)');
  let hgalDist = 0, hx = 0;
  function measureHgal() {
    if (!hgal) return;
    if (pinMQ.matches && !reduce) {
      hgalDist = Math.max(0, track.scrollWidth - innerWidth);
      hgal.style.setProperty('--hgal-h', `${hgalDist + innerHeight}px`);
    } else {
      hgal.style.removeProperty('--hgal-h');
      track.style.removeProperty('--hx');
      hgalDist = 0;
    }
  }
  measureHgal();
  if (track) track.addEventListener('scroll', () => {
    if (hgalDist) return;
    const max = track.scrollWidth - track.clientWidth;
    bar && bar.style.setProperty('--hp', clamp(track.scrollLeft / (max || 1), 0.06, 1));
  }, { passive: true });

  /* ---------- Schnittlinie & Passermarke ---------- */
  const cutPaths = $$('.steps__cut path');
  const spin = $$('[data-spin]');

  /* ---------- Fortschritt ---------- */
  const progress = $('.progress');

  /* ---------- Haupt-Loop ---------- */
  let lastT = performance.now(), lastScroll = scrollY, vel = 0;
  function frame(t) {
    const dt = Math.min(64, t - lastT) / 1000; lastT = t;
    if (lenis) lenis.raf(t);
    const y = scrollY, vh = innerHeight;
    const dy = y - lastScroll; lastScroll = y;
    vel = lerp(vel, dy, 0.2);

    updateHeader(y);
    if (progress) {
      const max = document.documentElement.scrollHeight - vh;
      progress.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    }
    if (!reduce) {
      runParallax(vh);
      if (passer) passer.style.setProperty('--drift', clamp(y / (vh * 0.55), 0, 1.3).toFixed(3));
      if (marquee && groupW) {
        if (Math.abs(dy) > 0.5) mDir = dy > 0 ? -1 : 1;
        mx += (mDir * 60 + -Math.abs(vel) * 6 * (mDir < 0 ? 1 : -1)) * dt;
        if (mx <= -groupW) mx += groupW;
        if (mx > 0) mx -= groupW;
        marquee.style.transform = `translate3d(${mx.toFixed(2)}px,0,0)`;
      }
      if (hgalDist) {
        const r = hgal.getBoundingClientRect();
        const p = clamp(-r.top / (hgal.offsetHeight - vh), 0, 1);
        hx = lerp(hx, -p * hgalDist, 0.16);
        track.style.setProperty('--hx', hx.toFixed(2) + 'px');
        bar && bar.style.setProperty('--hp', Math.max(0.06, p).toFixed(4));
      }
      cutPaths.forEach((p) => { p.style.strokeDashoffset = (-y * 0.25).toFixed(1); });
      spin.forEach((s) => s.style.setProperty('--rot', (y * 0.04).toFixed(2) + 'deg'));
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  let rT;
  addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { measureMarquee(); measureHgal(); }, 150); });
  addEventListener('load', () => { measureMarquee(); measureHgal(); });
  pinMQ.addEventListener && pinMQ.addEventListener('change', measureHgal);

  /* ---------- Bild folgt dem Cursor (Druckprodukte) ---------- */
  const cats = $('[data-cats]');
  const cimg = $('.cursor-img');
  if (cats && cimg && finePointer && !reduce) {
    const rows = $$('.cat', cats);
    const imgs = rows.map((row) => {
      const im = new Image(); im.src = row.dataset.img; im.alt = ''; im.decoding = 'async';
      cimg.appendChild(im); return im;
    });
    let tx = 0, ty = 0, cx = 0, cy = 0, on = false, raf;
    const loop = () => {
      const px = cx;
      cx = lerp(cx, tx, 0.18); cy = lerp(cy, ty, 0.18);
      const rot = clamp((cx - px) * 0.6, -10, 10);
      cimg.style.setProperty('--x', `${cx}px`);
      cimg.style.setProperty('--y', `${cy - 112}px`);
      cimg.style.setProperty('--r', `${rot.toFixed(2)}deg`);
      if (on || Math.abs(cx - tx) > 0.5) raf = requestAnimationFrame(loop);
    };
    rows.forEach((row, i) => {
      row.addEventListener('mouseenter', (e) => {
        if (!on) { cx = tx = e.clientX + 36; cy = ty = e.clientY; }
        on = true; cimg.classList.add('is-on');
        imgs.forEach((im, j) => im.classList.toggle('is-on', j === i));
        cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
      });
      row.addEventListener('mousemove', (e) => { tx = e.clientX + 36; ty = e.clientY; });
    });
    cats.addEventListener('mouseleave', () => { on = false; cimg.classList.remove('is-on'); });
  }

  /* ---------- Magnetische Buttons ---------- */
  if (finePointer && !reduce) {
    $$('[data-magnetic]').forEach((b) => {
      b.addEventListener('mousemove', (e) => {
        const r = b.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        const y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        b.style.setProperty('--mx', (x * 6).toFixed(1) + 'px');
        b.style.setProperty('--my', (y * 5).toFixed(1) + 'px');
      });
      b.addEventListener('mouseleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
    });
  }

  /* ---------- Video ---------- */
  $$('video[autoplay]').forEach((v) => { if (reduce) { v.removeAttribute('autoplay'); v.pause(); } });
  $$('[data-vidtoggle]').forEach((btn) => {
    const v = btn.closest('.sheet').querySelector('video');
    const sync = () => {
      btn.setAttribute('aria-label', v.paused ? 'Video abspielen' : 'Video pausieren');
      btn.firstElementChild.outerHTML = v.paused
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>';
    };
    btn.addEventListener('click', () => { v.paused ? v.play() : v.pause(); });
    v.addEventListener('play', sync); v.addEventListener('pause', sync);
    sync();
  });

  /* ---------- FAQ: weich auf- und zuklappen ---------- */
  $$('.faq details').forEach((d) => {
    const s = $('summary', d), body = $('.faq__body', d);
    s.addEventListener('click', (e) => {
      if (reduce) return;
      e.preventDefault();
      if (d.open) {
        const h = body.offsetHeight;
        body.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 320, easing: 'cubic-bezier(.2,.7,.1,1)' }).onfinish = () => { d.open = false; };
      } else {
        d.open = true;
        const h = body.offsetHeight;
        body.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.7,.1,1)' });
      }
    });
  });

  /* ---------- Unternavigation: aktiver Abschnitt ---------- */
  const spyLinks = $$('[data-spy]');
  if (spyLinks.length) {
    const map = new Map(spyLinks.map((a) => [a.hash.slice(1), a]));
    const sio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        spyLinks.forEach((a) => a.classList.remove('is-active'));
        const a = map.get(en.target.id);
        if (a) {
          a.classList.add('is-active');
          const ul = a.closest('ul');
          ul.scrollTo({ left: a.offsetLeft - ul.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) sio.observe(el); });
  }

  /* ---------- Lightbox ---------- */
  const lb = $('.lb');
  const shots = $$('[data-lb]');
  if (lb && shots.length) {
    const img = $('img', lb), cap = $('figcaption', lb), count = $('.lb__count', lb);
    let idx = 0, opener = null, sx = 0;
    const show = (i) => {
      idx = (i + shots.length) % shots.length;
      const b = shots[idx];
      img.src = b.dataset.lb; img.alt = b.dataset.cap || '';
      cap.textContent = b.dataset.cap || '';
      count.textContent = `${idx + 1} / ${shots.length}`;
    };
    const open = (i, from) => {
      opener = from; show(i);
      lb.hidden = false; requestAnimationFrame(() => lb.classList.add('is-open'));
      document.body.style.overflow = 'hidden'; lenis && lenis.stop();
      $('.lb__close', lb).focus();
    };
    const close = () => {
      lb.classList.remove('is-open');
      setTimeout(() => { lb.hidden = true; }, 350);
      document.body.style.overflow = ''; lenis && lenis.start();
      opener && opener.focus();
    };
    shots.forEach((b, i) => b.addEventListener('click', () => open(i, b)));
    $('.lb__close', lb).addEventListener('click', close);
    $('.lb__prev', lb).addEventListener('click', () => show(idx - 1));
    $('.lb__next', lb).addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'Tab') { // Fokus im Dialog halten
        const f = $$('button', lb); const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) show(idx + (d < 0 ? 1 : -1)); });
  }

  /* ---------- Kontaktformular ---------- */
  const form = $('[data-form]');
  if (form) {
    const thema = new URLSearchParams(location.search).get('thema');
    if (thema) $$('input[name="thema"]', form).forEach((c) => { if (c.value === thema) c.checked = true; });
    const msg = { vorname: 'Bitte geben Sie Ihren Vornamen an.', nachname: 'Bitte geben Sie Ihren Nachnamen an.', email: 'Bitte geben Sie eine gültige E-Mail-Adresse an, damit wir Ihnen antworten können.', nachricht: 'Beschreiben Sie kurz Ihr Vorhaben – ein Satz genügt.' };
    const check = (inp) => {
      const f = inp.closest('.field'); const err = f && $('.field__err', f);
      const ok = inp.checkValidity();
      if (f) f.classList.toggle('is-invalid', !ok);
      if (err) err.textContent = ok ? '' : (msg[inp.name] || 'Bitte ausfüllen.');
      inp.setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    $$('input[required], textarea[required]', form).forEach((i) => {
      if (i.type === 'checkbox') return;
      i.addEventListener('blur', () => i.value && check(i));
      i.addEventListener('input', () => i.closest('.field').classList.contains('is-invalid') && check(i));
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let ok = true, first = null;
      $$('input[required]:not([type=checkbox]), textarea[required]', form).forEach((i) => { if (!check(i)) { ok = false; first = first || i; } });
      const agb = $('input[name="agb"]', form), agbErr = $('[data-agb-err]', form);
      agbErr.textContent = agb.checked ? '' : 'Bitte bestätigen Sie die AGB\'s und Datenschutzbestimmungen.';
      if (!agb.checked) { ok = false; first = first || agb; }
      if (!ok) { first.focus(); return; }

      const d = new FormData(form);
      const themen = d.getAll('thema').join(', ') || 'nicht angegeben';
      const name = `${d.get('vorname')} ${d.get('nachname')}`.trim();
      const text = [
        `Thema: ${themen}`, '',
        `${d.get('nachricht')}`, '',
        '—', `Name: ${name}`,
        d.get('unternehmen') && `Unternehmen: ${d.get('unternehmen')}`,
        d.get('adresse') && `Adresse: ${d.get('adresse')}`,
        `E-Mail: ${d.get('email')}`,
        d.get('telefon') && `Telefon: ${d.get('telefon')}`,
      ].filter(Boolean).join('\n');

      const okBox = $('.form__ok', form);
      const showOk = (msg) => { okBox.textContent = msg; form.classList.add('is-sent'); okBox.focus({ preventScroll: true }); };
      const openMail = (msg) => {
        location.href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent('Angebotsanfrage – ' + name)}&body=${encodeURIComponent(text)}`;
        showOk(msg);
      };
      // Spam-Falle: Menschen sehen dieses Feld nicht
      if (d.get('botcheck')) { showOk('Vielen Dank für Ihre Anfrage.'); return; }

      const { endpoint, key } = form.dataset;
      if (!endpoint || !key) {
        openMail('Vielen Dank für Ihre Nachricht. Ihr E-Mail-Programm wurde mit Ihrer Anfrage geöffnet – bitte dort noch auf «Senden» klicken. Wir melden uns so schnell wie möglich bei Ihnen.');
        return;
      }

      // Direkt senden über den Formular-Dienst (Web3Forms)
      const btn = $('button[type="submit"]', form), label = $('[data-btn-label]', form);
      btn.disabled = true; btn.setAttribute('aria-busy', 'true'); label.textContent = 'Wird gesendet …';
      const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 15000);
      try {
        const r = await fetch(endpoint, {
          method: 'POST', signal: ctrl.signal,
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: key,
            subject: `Angebotsanfrage – ${name}`,
            from_name: 'Website Seetal-Print',
            botcheck: false,
            Thema: themen,
            Name: name,
            Unternehmen: d.get('unternehmen') || '–',
            Adresse: d.get('adresse') || '–',
            email: d.get('email'),
            Telefon: d.get('telefon') || '–',
            Vorhaben: d.get('nachricht'),
          }),
        });
        const res = await r.json().catch(() => ({}));
        if (!r.ok || !res.success) throw new Error(res.message || r.status);
        form.reset();
        showOk('Vielen Dank! Ihre Anfrage ist bei uns angekommen. Wir melden uns so schnell wie möglich bei Ihnen.');
      } catch {
        openMail('Die Anfrage konnte gerade nicht direkt gesendet werden. Ihr E-Mail-Programm wurde deshalb mit der fertigen Anfrage geöffnet – bitte dort auf «Senden» klicken. Oder rufen Sie uns an: +41 76 499 62 95.');
      } finally {
        clearTimeout(timer);
        btn.disabled = false; btn.removeAttribute('aria-busy'); label.textContent = 'Anfrage senden';
      }
    });
  }

  /* ---------- Kleinigkeiten ---------- */
  $$('[data-year]').forEach((s) => { s.textContent = new Date().getFullYear(); });
  $$('[data-totop]').forEach((b) => b.addEventListener('click', () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 }); else scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    $('#inhalt').focus({ preventScroll: true });
  }));
})();
