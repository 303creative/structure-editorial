const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const LIVE = /(^|\.)structuremenstudio\.com$/.test(location.hostname); // forms only send on the real domain
document.documentElement.classList.add('js');

/* header: colour follows the section below it */
const head = $('.head'), tones = $$('[data-tone]');
const tone = () => { const y = head.offsetHeight / 2; let t = 'light'; for (const s of tones) { const r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) t = s.dataset.tone; } head.dataset.on = t; };
addEventListener('scroll', tone, { passive: true }); addEventListener('resize', tone); tone();

/* menu */
const menu = $('#menu'), openMenu = $('.menu-btn');
if (openMenu) { openMenu.onclick = () => { menu.showModal(); document.body.classList.add('lock'); }; menu.addEventListener('close', () => document.body.classList.remove('lock')); $('.close', menu).onclick = () => menu.close(); $$('a', menu).forEach(a => a.addEventListener('click', () => menu.close())); }

/* reveal: only below the fold, and always visible without JS */
const seen = new IntersectionObserver(q => q.forEach(e => { if (e.isIntersecting) { e.target.classList.add('v'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('.r').forEach(e => { if (e.getBoundingClientRect().top < innerHeight * .92) e.classList.add('v'); seen.observe(e); });

/* films play only while on screen */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const film = new IntersectionObserver(q => q.forEach(({ target: v, isIntersecting: on }) => { if (on && !calm) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '25%' });
$$('video[data-src]').forEach(v => film.observe(v));

/* home: from steam to scissors */
const craft = $('.craft'); if (craft) { const go = () => { const r = craft.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); craft.style.setProperty('--in', Math.min(1, Math.max(0, 1 - (innerHeight * .5 - r.top) / (innerHeight * .55)))); craft.style.setProperty('--mix', Math.min(1, Math.max(0, (p - .38) / .24))); craft.dataset.tone = p > .5 ? 'dark' : 'light'; }; addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); go(); }
/* home: the photo follows the service */
$$('.menu-list').forEach(l => { const box = $('.follow', l.parentNode); if (!box) return; const set = i => $$('img', box).forEach((m, k) => m.classList.toggle('on', k === i)); $$('[data-i]', l).forEach(a => { const f = () => set(+a.dataset.i); a.addEventListener('pointerenter', f); a.addEventListener('focusin', f); }); });
/* one scroll engine: --p goes from -1 (entering) to 1 (leaving) */
const live = new Set(), watch = new IntersectionObserver(q => q.forEach(e => e.isIntersecting ? live.add(e.target) : live.delete(e.target)), { rootMargin: '15%' });
$$('.par,[data-p]').forEach(e => watch.observe(e));
const reels = $$('[data-reel]').map(s => { const row = $('.row', s); if (calm) { s.classList.add('still'); return null; } const o = { s, row, figs: $$('figure', s), set() { o.d = row.scrollWidth - innerWidth; s.style.height = o.d + innerHeight + 'px'; } }; o.set(); addEventListener('resize', o.set); addEventListener('load', o.set); if (document.fonts) document.fonts.ready.then(o.set); return o; }).filter(Boolean);
const cols = $$('.wall .col'); let was = -1;
const tick = () => { requestAnimationFrame(tick); const y = scrollY + innerWidth / 1e4; if (y === was || calm) return; was = y; const h = innerHeight, w = innerWidth;
  live.forEach(e => { const r = e.getBoundingClientRect(); e.style.setProperty('--p', Math.max(-1.2, Math.min(1.2, ((r.top + r.height / 2) - h / 2) / ((h + r.height) / 2) * -1)).toFixed(4)); });
  for (const o of reels) { const r = o.s.getBoundingClientRect(); if (r.bottom < -50 || r.top > h + 50) continue; const p = Math.min(1, Math.max(0, -r.top / (r.height - h))); o.s.style.setProperty('--p', p.toFixed(4)); o.row.style.transform = `translate3d(${-p * o.d}px,0,0)`; const X = -p * o.d; o.figs.forEach((f, i) => { const c = (X + f.offsetLeft + f.offsetWidth / 2) / w - .5; f.style.transform = `rotateY(${(Math.max(-1, Math.min(1, c)) * -26).toFixed(2)}deg) translateZ(${(-Math.abs(c) * 90).toFixed(1)}px)`; f.firstElementChild.style.transform = `translate3d(${(c * -7).toFixed(2)}%,0,0)`; }); }
  if (cols.length && w > 760) cols.forEach((c, i) => { const r = c.parentNode.getBoundingClientRect(), p = (h / 2 - r.top) / r.height - .5; c.style.transform = `translate3d(0,${(p * [0, 190, -110][i]).toFixed(1)}px,0)`; }); };
requestAnimationFrame(tick);
/* carousels */
$$('[data-strip]').forEach(s => { const t = $('.track', s), a = $('.prev', s), b = $('.next', s), n = $('.count', s); if (!a) return; const step = () => t.children[1].offsetLeft - t.children[0].offsetLeft, go = d => t.scrollBy({ left: d * step(), behavior: calm ? 'auto' : 'smooth' }); a.onclick = () => go(-1); b.onclick = () => go(1); const u = () => { const end = t.scrollLeft > t.scrollWidth - t.clientWidth - 8, m = $$('.quote:not(.end)', t).length || t.children.length; a.disabled = t.scrollLeft < 8; b.disabled = end; if (n) n.textContent = `${end ? m : Math.min(m, Math.round(t.scrollLeft / step()) + 1)} of ${m}`; }; t.addEventListener('scroll', u, { passive: true }); addEventListener('resize', u); u();
  let x = null, l = 0; t.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.target.closest('a,button')) { x = e.clientX; l = t.scrollLeft; t.style.scrollSnapType = 'none'; } }); addEventListener('pointermove', e => { if (x !== null) t.scrollLeft = l - (e.clientX - x); }); addEventListener('pointerup', () => { if (x !== null) { x = null; t.style.scrollSnapType = ''; } }); });
/* grooming filter */
$$('[data-filter]').forEach(b => b.onclick = () => { $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('[data-cat]').forEach(c => c.hidden = b.dataset.filter !== 'all' && c.dataset.cat !== b.dataset.filter); });
