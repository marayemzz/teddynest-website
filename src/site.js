(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => reduced.matches || root.classList.contains('still');
  const store = (kind) => ({
    get: (k) => { try { return window[kind].getItem(k); } catch { return null; } },
    set: (k, v) => { try { v === null ? window[kind].removeItem(k) : window[kind].setItem(k, v); } catch { /* storage blocked */ } },
  });
  const local = store('localStorage');
  const session = store('sessionStorage');
  const onMotionChange = [];

  /* Pause / play all animations ------------------------------------------ */
  const motionBtn = $('[data-motion]');
  const syncMotion = () => {
    const off = root.classList.contains('still');
    motionBtn.textContent = off ? motionBtn.dataset.on : motionBtn.dataset.off;
    motionBtn.setAttribute('aria-pressed', String(off));
  };
  motionBtn.addEventListener('click', () => {
    const off = root.classList.toggle('still');
    local.set('tn-motion', off ? 'off' : null);
    syncMotion();
    onMotionChange.forEach((f) => f());
  });
  syncMotion();

  /* Header: menu, moving highlight, reading line -------------------------- */
  const top = $('[data-top]');
  const burger = $('.burger');
  const menu = $('#menu');
  const wide = matchMedia('(min-width: 1181px)');
  const setMenu = (open) => {
    root.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    $('#main').inert = open;
    $('.foot').inert = open;
  };
  burger.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); burger.focus(); }
  });
  wide.addEventListener('change', () => setMenu(false));

  const nav = $('[data-nav]');
  const pill = document.createElement('li');
  pill.className = 'pill';
  pill.setAttribute('aria-hidden', 'true');
  pill.setAttribute('role', 'presentation');
  nav.append(pill);
  const movePill = (a) => {
    if (!a) { pill.style.opacity = 0; return; }
    const li = a.parentElement;
    Object.assign(pill.style, { opacity: 1, width: `${li.offsetWidth}px`, height: `${li.offsetHeight}px`, transform: `translate(${li.offsetLeft}px, ${li.offsetTop}px)` });
  };
  const here = $('[aria-current]', nav);
  const home = () => movePill(here);
  home();
  requestAnimationFrame(() => requestAnimationFrame(() => pill.classList.add('ready')));
  document.fonts?.ready.then(home);
  $$('a', nav).forEach((a) => { a.addEventListener('pointerenter', () => movePill(a)); a.addEventListener('focus', () => movePill(a)); });
  nav.addEventListener('pointerleave', home);
  nav.addEventListener('focusout', home);

  const readBar = $('.read i');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    const max = root.scrollHeight - innerHeight;
    readBar.style.transform = `scaleX(${max > 0 ? clamp(y / max) : 0})`;
    top.classList.toggle('small', y > 40);
    if (Math.abs(y - lastY) > 6) {
      top.classList.toggle('away', y > lastY && y > 500 && !root.classList.contains('menu-open') && !top.contains(document.activeElement));
      root.classList.toggle('top-away', top.classList.contains('away'));
      lastY = y;
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* The bear hops you from page to page ------------------------------------ */
  const HOP = 480;
  if (root.classList.contains('arriving')) {
    session.set('tn-hop', null);
    setTimeout(() => root.classList.remove('arriving'), still() ? 0 : 650);
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
    const to = new URL(a.href, location.href);
    if (to.origin !== location.origin || !/^https?:$/.test(to.protocol)) return;
    if (to.pathname === location.pathname && to.search === location.search) { setMenu(false); return; }
    if (still()) return;
    e.preventDefault();
    session.set('tn-hop', '1');
    root.classList.add('leaving');
    setTimeout(() => { location.href = to.href; }, HOP);
  });
  addEventListener('pageshow', (e) => { if (e.persisted) { root.classList.remove('leaving', 'arriving'); session.set('tn-hop', null); setMenu(false); } });

  /* Reveal on scroll ------------------------------------------------------- */
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting || e.boundingClientRect.bottom < 0) { e.target.classList.add('in'); seen.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.r, .mask').forEach((el) => seen.observe(el));

  // Loops only run while they are on screen.
  const live = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('live', e.isIntersecting)), { rootMargin: '80px' });
  $$('.art, .strip, .blob, .bubble, .map').forEach((el) => live.observe(el));

  /* Connected steps -------------------------------------------------------- */
  const NS = 'http://www.w3.org/2000/svg';
  let uid = 0;

  class Journey {
    constructor(el) {
      this.el = el;
      this.steps = $$(':scope > .step', el);
      this.nodes = this.steps.map((s) => $('.node', s));
      this.elbow = el.dataset.journey === 'elbow';
      this.p = 0;          // painted progress, 0–1
      this.at = 0;         // the bear's distance along the path
      this.hover = null;
      this.dir = 1;
      const id = `trail-${uid++}`;
      this.svg = document.createElementNS(NS, 'svg');
      this.svg.setAttribute('class', 'path');
      this.svg.setAttribute('aria-hidden', 'true');
      this.svg.innerHTML = `<defs><mask id="${id}" maskUnits="userSpaceOnUse"><path class="cover"/></mask></defs><path class="ghost"/><g mask="url(#${id})"><path class="ink"/></g>`;
      this.paths = $$('path', this.svg);
      this.cover = $('.cover', this.svg);
      this.mask = $('mask', this.svg);
      this.bear = document.createElement('div');
      this.bear.className = 'walker';
      this.bear.setAttribute('aria-hidden', 'true');
      this.bear.append($('#walker').content.cloneNode(true));
      this.host = document.createElement('li');
      this.host.className = 'path-host';
      this.host.setAttribute('role', 'presentation');
      this.host.setAttribute('aria-hidden', 'true');
      this.host.append(this.svg, this.bear);
      el.prepend(this.host);
      this.steps.forEach((s, i) => {
        s.addEventListener('pointerenter', () => { if (!this.vertical) this.hover = i; });
        s.addEventListener('pointerleave', () => { this.hover = null; });
        s.addEventListener('focusin', () => { if (!this.vertical) this.hover = i; });
        s.addEventListener('focusout', () => { this.hover = null; });
      });
      new ResizeObserver(() => this.measure()).observe(el);
      new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; if (this.visible) this.run(); else this.settle(); }, { rootMargin: '100px' }).observe(el);
      this.measure();
    }

    measure() {
      const box = this.el.getBoundingClientRect();
      if (!box.width) return;
      const pts = this.nodes.map((n) => {
        const r = n.getBoundingClientRect();
        return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2];
      });
      this.pts = pts;
      const [a, b] = pts;
      this.vertical = Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]);
      this.el.classList.toggle('is-vertical', this.vertical);
      let d = `M${a[0]} ${a[1]}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1];
        const [x1, y1] = pts[i];
        if (this.elbow && Math.abs(x1 - x0) > 60) {
          // Down past the photo, across the gap between sections, then down again.
          const edge = this.steps[i].getBoundingClientRect().top - box.top;
          const r = 36;
          const s = Math.sign(x1 - x0);
          d += ` V${edge - r} Q${x0} ${edge} ${x0 + s * r} ${edge} H${x1 - s * r} Q${x1} ${edge} ${x1} ${Math.min(edge + r, y1)} V${y1}`;
        } else if (this.vertical) {
          d += ` L${x1} ${y1}`;
        } else {
          const m = (x0 + x1) / 2;
          d += ` C${m} ${y0} ${m} ${y1} ${x1} ${y1}`;
        }
      }
      this.svg.setAttribute('width', box.width);
      this.svg.setAttribute('height', box.height);
      Object.entries({ x: 0, y: 0, width: box.width, height: box.height }).forEach(([k, v]) => this.mask.setAttribute(k, v));
      this.paths.forEach((p) => p.setAttribute('d', d));
      this.len = this.cover.getTotalLength();
      this.cover.style.strokeDasharray = `${this.len} ${this.len}`;
      this.stops = pts.map(([x, y], i) => (i === 0 ? 0 : i === pts.length - 1 ? this.len : this.lengthAt(x, y)));
      this.at = clamp(this.at, 0, this.len);
      this.paint();
      if (this.visible) this.run();
    }

    /** Distance along the path of the point nearest to (x, y). */
    lengthAt(x, y) {
      let best = 0;
      let bestD = Infinity;
      for (let l = 0; l <= this.len; l += 4) {
        const p = this.cover.getPointAtLength(l);
        const dist = (p.x - x) ** 2 + (p.y - y) ** 2;
        if (dist < bestD) { bestD = dist; best = l; }
      }
      return best;
    }

    /** How far the reader has scrolled through the steps, 0–1. */
    goal() {
      if (still()) return 1;
      const r = this.el.getBoundingClientRect();
      if (!this.vertical) return clamp((innerHeight * 0.82 - r.top) / (innerHeight * 0.5));
      const focus = innerHeight * 0.58 - r.top;
      const first = this.pts[0][1];
      const last = this.pts[this.pts.length - 1][1];
      if (this.elbow) {
        // The path also runs sideways, so follow the stop nearest to the reading line.
        for (let i = 1; i < this.pts.length; i++) {
          if (focus < this.pts[i][1]) {
            const k = clamp((focus - this.pts[i - 1][1]) / (this.pts[i][1] - this.pts[i - 1][1]));
            return (this.stops[i - 1] + k * (this.stops[i] - this.stops[i - 1])) / this.len;
          }
        }
        return 1;
      }
      return clamp((focus - first) / (last - first || 1));
    }

    run() {
      if (this.raf) return;
      this.last = performance.now();
      const tick = (now) => {
        this.raf = null;
        const dt = Math.min(now - this.last, 50) / 1000;
        this.last = now;
        if (!this.visible || !this.len) return;
        const goal = this.goal();
        if (still()) {
          this.p = 1;
          this.at = this.len;
          this.paint();
          return;
        }
        this.p += (goal - this.p) * Math.min(1, dt * 5);
        if (Math.abs(goal - this.p) < 0.0005) this.p = goal;
        const before = this.at;
        if (this.hover !== null) {
          this.at += (this.stops[this.hover] - this.at) * Math.min(1, dt * 7);
        } else if (!this.vertical && this.p > 0.995) {
          // Every step is reached: keep strolling back and forth.
          this.at += this.dir * 70 * dt;
          if (this.at >= this.len) { this.at = this.len; this.dir = -1; }
          if (this.at <= 0) { this.at = 0; this.dir = 1; }
        } else {
          this.dir = 1;
          this.at += (this.p * this.len - this.at) * Math.min(1, dt * 9);
        }
        this.bear.classList.toggle('walking', Math.abs(this.at - before) > 0.25);
        this.paint();
        this.raf = requestAnimationFrame(tick);
      };
      this.raf = requestAnimationFrame(tick);
    }

    /** Scrolled past quickly: finish the steps so nothing stays hidden. */
    settle() {
      if (!this.len || this.el.getBoundingClientRect().top > 0) return;
      this.p = 1;
      this.at = this.len;
      this.paint();
    }

    paint() {
      if (!this.len) return;
      this.cover.style.strokeDashoffset = this.len * (1 - this.p);
      const reach = this.p * this.len + 6;
      this.steps.forEach((s, i) => {
        const on = reach >= this.stops[i] && (this.p > 0 || still());
        s.classList.toggle('on', on);
        if (on) s.classList.add('seen'); // cards stay once shown, even when scrolling back up
      });
      const pt = this.cover.getPointAtLength(this.at);
      this.bear.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
    }
  }
  const journeys = $$('[data-journey]').map((el) => new Journey(el));
  onMotionChange.push(() => journeys.forEach((j) => { j.visible && j.run(); }));
  reduced.addEventListener('change', () => journeys.forEach((j) => j.visible && j.run()));
  document.fonts?.ready.then(() => journeys.forEach((j) => j.measure()));

  /* Programs page: stage navigation follows the page ------------------------ */
  const stageNav = $('[data-stage-nav]');
  if (stageNav) {
    const items = $$('a', stageNav);
    const sections = items.map((a) => document.getElementById(a.hash.slice(1)));
    const bear = document.createElement('span');
    bear.className = 'walker mini';
    bear.setAttribute('aria-hidden', 'true');
    bear.append($('#walker').content.cloneNode(true));
    stageNav.append(bear);
    let now = -1;
    let timer;
    const place = () => {
      const a = items[Math.max(now, 0)];
      const n = stageNav.getBoundingClientRect();
      const r = a.getBoundingClientRect();
      bear.style.transform = `translate(${r.left - n.left + r.width / 2}px, 0)`;
    };
    const follow = () => {
      let i = sections.findLastIndex((s) => s.getBoundingClientRect().top < innerHeight * 0.45);
      i = Math.max(i, 0);
      if (i === now) return;
      now = i;
      items.forEach((a, j) => { a.classList.toggle('past', j < i); j === i ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'); });
      place();
      bear.classList.add('walking');
      clearTimeout(timer);
      timer = setTimeout(() => bear.classList.remove('walking'), 700);
    };
    addEventListener('scroll', follow, { passive: true });
    addEventListener('resize', place);
    document.fonts?.ready.then(place);
    follow();
  }

  /* Questions -------------------------------------------------------------- */
  $$('.qa button').forEach((b) => b.addEventListener('click', () => {
    const open = b.closest('.qa').classList.toggle('open');
    b.setAttribute('aria-expanded', String(open));
  }));

  /* Forms (demo: nothing leaves the browser) -------------------------------- */
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  $$('[data-past]').forEach((el) => { el.max = iso(new Date()); });
  $$('[data-future]').forEach((el) => { const d = new Date(); d.setDate(d.getDate() + 1); el.min = iso(d); });

  $$('.form').forEach((form) => {
    const msg = JSON.parse(form.dataset.msg);
    const usable = (el) => !el.closest('[hidden]') && !el.closest('.fold:not(.open)');
    const problem = (el) => {
      if (el.type === 'checkbox') return el.required && !el.checked ? msg.check : '';
      const v = el.value.trim();
      if (el.required && !v) return msg.req;
      if (!v) return '';
      if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return msg.email;
      if (el.type === 'tel' && !/^\+?[\d\s()-]{8,18}$/.test(v)) return msg.tel;
      if ('past' in el.dataset && v > iso(new Date())) return msg.past;
      if ('future' in el.dataset) {
        const [y, m, d] = v.split('-').map(Number);
        if (v <= iso(new Date()) || new Date(y, m - 1, d).getDay() > 4) return msg.future;
      }
      return '';
    };
    const show = (el) => {
      const text = problem(el);
      const out = document.getElementById(`${el.id}-err`);
      if (out) out.textContent = text;
      el.toggleAttribute('aria-invalid', Boolean(text));
      if (text) el.setAttribute('aria-invalid', 'true');
      return !text;
    };
    const controls = (scope) => $$('input:not([type=radio]):not([type=file]), select, textarea', scope).filter(usable);
    const valid = (scope) => {
      const bad = controls(scope).filter((el) => !show(el));
      bad[0]?.focus();
      return !bad.length;
    };
    form.addEventListener('input', (e) => { if (e.target.hasAttribute('aria-invalid')) show(e.target); });
    form.addEventListener('focusout', (e) => { if (e.target.matches('input:not([type=radio]):not([type=file]), select, textarea') && e.target.value) show(e.target); });
    $$('input[type=file]', form).forEach((f) => f.addEventListener('change', () => {
      const label = f.nextElementSibling;
      label.textContent = f.files[0]?.name ?? label.dataset.empty;
      label.classList.toggle('has', Boolean(f.files[0]));
    }));

    const finish = () => {
      $$('[data-step], [data-panel], .stepper', form).forEach((el) => { el.hidden = true; });
      const end = $('[data-done]', form);
      end.hidden = false;
      form.closest('.r')?.classList.add('in');
      $$('.art', end).forEach((a) => a.classList.add('live'));
      end.focus({ preventScroll: true });
      form.scrollIntoView({ block: 'start', behavior: still() ? 'auto' : 'smooth' });
    };

    if (form.dataset.form !== 'apply') {
      form.addEventListener('submit', (e) => { e.preventDefault(); if (valid(form)) finish(); });
      return;
    }

    /* Three-step application */
    const KEY = 'tn-draft';
    const steps = $$('[data-step]', form);
    const dots = $$('.stepper li', form);
    const second = $('[data-second]', form);
    const add = $('[data-add]', form);
    const addText = add.textContent;
    const fold = $('[data-fold]', form);
    const radio = (name) => $(`input[name="${name}"]:checked`, form);
    const radioLabel = (name) => radio(name)?.nextElementSibling.textContent ?? '';
    let step = 0;
    let picked = false;

    const setSecond = (on) => { second.hidden = !on; add.textContent = on ? add.dataset.less : addText; };
    const setFold = () => { const on = radio('prev').value === 'yes'; fold.classList.toggle('open', on); fold.inert = !on; };
    const suggest = () => {
      const [y, m, d] = form.elements.dob.value.split('-').map(Number);
      if (!y || picked) return;
      // Age on 1 September of the current school year.
      const today = new Date();
      const cut = today.getMonth() >= 8 ? today.getFullYear() : today.getFullYear() - 1;
      const age = cut - y - (m > 9 || (m === 9 && d > 1) ? 1 : 0);
      const stage = age < 3 ? 'nursery' : age < 4 ? 'prek' : age < 5 ? 'kg1' : 'kg2';
      $(`input[name=program][value=${stage}]`, form).checked = true;
    };
    const val = (id) => form.elements[id].value.trim();
    const fill = () => {
      const out = {
        child: `${val('first')} ${val('family')}`,
        dob: val('dob') ? new Date(`${val('dob')}T00:00`).toLocaleDateString(root.lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '',
        program: radioLabel('program'),
        prev: radio('prev').value === 'yes' ? [val('prevname'), radioLabel('prevstage')].filter(Boolean).join(', ') : radioLabel('prev'),
        gname: val('gname'), relation: val('relation'), email: val('email'), mobile: val('mobile'),
        guardian2: second.hidden ? '' : [val('gname2'), val('relation2'), val('email2'), val('mobile2')].filter(Boolean).join(' · '),
      };
      Object.entries(out).forEach(([k, v]) => {
        const dd = $(`[data-out="${k}"]`, form);
        dd.textContent = v || '–';
        if (k === 'guardian2') dd.parentElement.hidden = !v;
      });
    };
    const save = () => {
      const data = { step, picked, second: !second.hidden, v: {} };
      $$('input:not([type=file]):not([type=checkbox]), select', form).forEach((el) => {
        if (el.type === 'radio') { if (el.checked) data.v[el.name] = el.value; } else if (el.tagName === 'SELECT') data.v[el.name] = el.selectedIndex; else data.v[el.name] = el.value;
      });
      local.set(KEY, JSON.stringify(data));
    };
    const go = (to, move = true) => {
      const back = to < step;
      step = to;
      steps.forEach((s, i) => { s.hidden = i !== to; s.classList.toggle('from-back', back); });
      dots.forEach((d, i) => {
        d.classList.toggle('done', i < to);
        d.classList.toggle('now', i === to);
        i === to ? d.setAttribute('aria-current', 'step') : d.removeAttribute('aria-current');
      });
      if (to === 2) fill();
      if (move) {
        $('h2', steps[to]).focus({ preventScroll: true });
        form.scrollIntoView({ block: 'start', behavior: still() ? 'auto' : 'smooth' });
        save();
      }
    };

    form.addEventListener('change', (e) => {
      if (e.target.name === 'program') picked = true;
      if (e.target.name === 'dob') suggest();
      if (e.target.name === 'prev') setFold();
      save();
    });
    add.addEventListener('click', () => { setSecond(second.hidden); if (!second.hidden) $('input', second).focus(); save(); });
    form.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if ('next' in b.dataset && valid(steps[step])) go(step + 1);
      if ('back' in b.dataset) go(step - 1);
      if ('go' in b.dataset) go(Number(b.dataset.go));
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (step < 2) { if (valid(steps[step])) go(step + 1); return; }
      local.set(KEY, null);
      finish();
    });

    try {
      const draft = JSON.parse(local.get(KEY));
      if (draft) {
        Object.entries(draft.v).forEach(([name, v]) => {
          const el = form.elements[name];
          if (!el) return;
          if (el.tagName === 'SELECT') el.selectedIndex = v; else el.value = v;
        });
        picked = draft.picked;
        setSecond(draft.second);
        // The privacy box is never remembered, so come back to it unless it was passed.
        go(draft.step > 0 ? 1 : 0, false);
      }
    } catch { local.set(KEY, null); }
    const asked = new URLSearchParams(location.search).get('stage');
    const chip = asked && $$('input[name=program]', form).find((i) => i.value === asked);
    if (chip) { chip.checked = true; picked = true; }
    setFold();
  });
})();
