'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GALLERY, ITEMS, thumb } from '@/lib/gallery';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Heading above the logo and a line below it. The client picks one; the preview tries others with ?h=1..5. */
const N_PHOTOS = '1,000+';
const HEADS: { top: string; em: string; sub: string }[] = [
  { top: 'The DISCOVER', em: 'Wall of Fame', sub: `Every face, every Summit since 2017: ${N_PHOTOS} photos make up the logo.` },
  { top: 'A decade of', em: 'DISCOVER', sub: `${N_PHOTOS} moments. One community. Look closer.` },
  { top: 'Made of', em: 'moments', sub: `Every tile is a real photo from a DISCOVER Summit. Hover to look closer.` },
  { top: 'The people', em: 'behind the logo', sub: `${N_PHOTOS} memories from ten Summits, captured in one logo.` },
  { top: 'Ten years.', em: 'One frame.', sub: `Every DISCOVER Summit, every handshake and every Gala, in ${N_PHOTOS} photos.` },
];
const ramp = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

/**
 * Every Summit photo, drawn as one tile each, forms the DISCOVER logo.
 * Scrolling dives into the mosaic: the tint falls away, tiles become real
 * photos and the view flies through the logo. At rest, moving the pointer
 * leaves a trail of real photos that pop up under it and then drop away.
 */
export function Mosaic() {
  const root = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const outro = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(3);
  useEffect(() => { const q = Number(new URLSearchParams(location.search).get('h')); if (q >= 1 && q <= HEADS.length) setH(q - 1); }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const canvas = cv.current!, ctx = canvas.getContext('2d')!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = GALLERY.items.length, AC = GALLERY.cols, T = GALLERY.tile;
    const atlas = new Image(), logo = new Image();
    atlas.src = '/assets/gallery/atlas.jpg'; logo.src = '/assets/img/discover-logo.png';

    type Cell = { c: number; r: number; on: boolean; col: string; photo: number; sx: number; sy: number; d: number };
    let cells: Cell[] = [], cols = 0, rows = 0, focal = 0, ready = false;
    const state = { assemble: reduce ? 1 : 0, p: 0 };
    let visible = true;
    let W = 0, H = 0, dpr = 1;

    const build = () => {
      cols = innerWidth < 760 ? 58 : 78;
      const logoRows = Math.round((cols * logo.naturalHeight) / logo.naturalWidth);
      // On tall (portrait) screens the logo alone leaves big empty bands above and
      // below it, so the photo field grows to fill about 58% of the screen height.
      const fill = Math.floor((innerHeight * (innerWidth < 600 ? 0.42 : 0.58)) / ((innerWidth * 0.9) / cols));
      const pad = innerHeight > innerWidth ? Math.max(1, Math.round((fill - logoRows) / 2)) : 1; // desktop stays as is
      rows = logoRows + pad * 2;
      const off = document.createElement('canvas'); off.width = cols; off.height = rows;
      const o = off.getContext('2d')!; o.drawImage(logo, 0, pad, cols, logoRows);
      const px = o.getImageData(0, 0, cols, rows).data;
      cells = []; let k = 0;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const j = (r * cols + c) * 4, a = px[j + 3];
        const on = a > 90;
        const photo = on ? (k++ * 37) % N : ((r * cols + c) * 13) % N;
        cells.push({ c, r, on, col: `rgb(${px[j]},${px[j + 1]},${px[j + 2]})`, photo, sx: (photo % AC) * T, sy: Math.floor(photo / AC) * T, d: Math.random() });
      }
      // The tiny tagline under the logo turns into grey specks at this size;
      // small islands of tiles become ordinary background photos instead.
      const seen = new Uint8Array(cells.length);
      for (let i0 = 0; i0 < cells.length; i0++) {
        if (!cells[i0].on || seen[i0]) continue;
        const comp: number[] = [], stack = [i0]; seen[i0] = 1;
        while (stack.length) {
          const i = stack.pop()!; comp.push(i);
          const c = i % cols, r = (i / cols) | 0;
          for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nc = c + dc, nr = r + dr, j = nr * cols + nc;
            if (nc >= 0 && nc < cols && nr >= 0 && nr < rows && !seen[j] && cells[j].on) { seen[j] = 1; stack.push(j); }
          }
        }
        const rs = comp.map((i) => (i / cols) | 0), tall = Math.max(...rs) - Math.min(...rs) + 1;
        if (tall <= Math.max(4, (logoRows + 2) * 0.22)) for (const i of comp) cells[i].on = false;
      }
      // focal tile: a filled cell near the middle of the logo
      const mid = cells.filter((x) => x.on).sort((a, b) => Math.hypot(a.c - cols * 0.5, a.r - rows * 0.5) - Math.hypot(b.c - cols * 0.5, b.r - rows * 0.5));
      focal = cells.indexOf(mid[0]);
    };

    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
    };

    const draw = () => {
      if (!ready) return;
      const { p, assemble } = state;
      const s = Math.min((W * 0.9) / cols, (H * 0.62) / rows);          // tile size at rest
      const ox = (W - cols * s) / 2, oy = (H - rows * s) / 2;
      const f = cells[focal];
      const fx = ox + (f.c + 0.5) * s, fy = oy + (f.r + 0.5) * s;
      const zMax = (Math.max(W, H) * 1.15) / s;
      const zp = ramp(p, 0.05, 0.8);
      const z = Math.pow(zMax, zp * zp * (3 - 2 * zp));
      const cx = W / 2 + (fx - W / 2) * (1 - zp), cy = H / 2 + (fy - H / 2) * (1 - zp); // drift focal to centre
      const tint = 0.8 * (1 - ramp(p, 0.02, 0.32));
      const ghost = 0.13 * (1 - ramp(p, 0, 0.25));
      const gap = Math.max(0.5, s * 0.08);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#081634'; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < cells.length; i++) {
        const cl = cells[i];
        // intro: tiles fly in from scattered spots
        const a = clamp((assemble - cl.d * 0.55) / 0.45);
        const e = 1 - Math.pow(1 - a, 3);
        let x = ox + cl.c * s, y = oy + cl.r * s;
        if (e < 1) { const ang = cl.d * 40, rad = (1 - e) * Math.max(W, H) * 0.7; x += Math.cos(ang) * rad; y += Math.sin(ang) * rad; }
        const X = cx + (x - fx) * z, Y = cy + (y - fy) * z, S = s * z;
        if (!cl.on && ghost < 0.01) continue;
        if (X > W || Y > H || X + S < 0 || Y + S < 0) continue;
        const g = gap * z * 0.5;
        ctx.globalAlpha = (cl.on ? 1 : ghost) * e;
        ctx.drawImage(atlas, cl.sx, cl.sy, T, T, X + g, Y + g, S - g * 2, S - g * 2);
        if (cl.on && tint > 0.01) { ctx.globalAlpha = tint * e; ctx.fillStyle = cl.col; ctx.fillRect(X + g, Y + g, S - g * 2, S - g * 2); }
      }
      ctx.globalAlpha = 1;
      // The dive ends on a calm navy screen for the closing line (no single photo).
      const fade = ramp(p, 0.4, 0.68);
      if (fade > 0) { ctx.globalAlpha = fade; ctx.fillStyle = '#081634'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
      if (head.current) { head.current.style.setProperty('--lt', `${oy}px`); head.current.style.setProperty('--lb', `${oy + rows * s}px`); const v = 1 - ramp(p, 0.0, 0.06); head.current.style.opacity = String(v * ramp(assemble, 0.5, 1)); }
      if (outro.current) { const v = ramp(p, 0.84, 0.95); outro.current.style.opacity = String(v); outro.current.style.transform = `translateY(${20 * (1 - v)}px)`; }
    };

    let st: ScrollTrigger | undefined;
    let n = 0;
    const go = () => {
      if (++n < 2) return;
      build(); size(); ready = true; draw();
      if (!reduce) gsap.to(state, { assemble: 1, duration: 2.4, ease: 'power2.out', onUpdate: draw });
      st = ScrollTrigger.create({ trigger: root.current!, start: 'top top', end: 'bottom bottom', scrub: 0.6, onUpdate: (self) => { state.p = self.progress; draw(); } });
    };
    atlas.onload = go; logo.onload = go;
    // Photo trail: as the pointer moves over the logo, real photos pop up under
    // it one after another, hold for a beat, then drop away.
    const layer = trail.current!;
    const deck = ITEMS.map((x) => x.i);
    for (let i = deck.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [deck[i], deck[j]] = [deck[j], deck[i]]; }
    let di = 0, zi = 0, lastX = NaN, lastY = NaN;
    const loaded = new Set<number>();
    const preload = () => { for (let k = 0; k < 8; k++) { const id = deck[(di + k) % deck.length]; if (!loaded.has(id)) { loaded.add(id); new Image().src = thumb(id); } } };
    preload();
    const trailOn = () => !reduce && ready && state.p < 0.04 && state.assemble > 0.85;
    const spawn = (x: number, y: number) => {
      const id = deck[di++ % deck.length]; preload();
      const it = ITEMS[id];
      const base = W < 600 ? 120 : Math.min(240, Math.max(150, Math.min(W, H) * 0.22));
      const w = it.w >= it.h ? base * 1.2 : base * 0.82, h = (w * it.h) / it.w;
      const el = document.createElement('img');
      el.className = 'm-trail'; el.src = thumb(id); el.alt = ''; el.draggable = false; el.decoding = 'async';
      el.style.width = `${w}px`; el.style.height = `${h}px`; el.style.zIndex = String(++zi);
      layer.appendChild(el);
      while (layer.childElementCount > 16) { const old = layer.firstElementChild!; gsap.killTweensOf(old); old.remove(); }
      const rot = gsap.utils.random(-10, 10);
      gsap.set(el, { x: x - w / 2, y: y - h / 2, rotation: rot, scale: 0.5, opacity: 0 });
      gsap.timeline({ onComplete: () => el.remove() })
        .to(el, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.8)' })
        .to(el, { y: `+=${Math.max(160, H * 0.3)}`, rotation: rot + gsap.utils.random(-22, 22), scale: 0.82, opacity: 0, duration: 0.85, ease: 'power2.in' }, '+=0.5');
    };
    const step = () => (W < 600 ? 55 : 85);
    const sec = root.current!;
    const onMove = (e: PointerEvent) => {
      if (!trailOn()) { lastX = NaN; return; }
      const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (Number.isNaN(lastX)) { lastX = x; lastY = y; spawn(x, y); return; }
      const d = Math.hypot(x - lastX, y - lastY);
      if (d < step()) return;
      // fill in fast sweeps so the trail stays continuous
      const n2 = Math.min(3, Math.floor(d / step()));
      for (let k = 1; k <= n2; k++) spawn(lastX + ((x - lastX) * k) / n2, lastY + ((y - lastY) * k) / n2);
      lastX = x; lastY = y;
    };
    const onLeave = () => { lastX = NaN; };
    sec.addEventListener('pointermove', onMove); sec.addEventListener('pointerleave', onLeave);
    // Touch screens have no hover, so the trail draws itself along a slow loop.
    let auto: ReturnType<typeof setTimeout> | undefined, t = 0;
    if (matchMedia('(hover: none)').matches) {
      const tick = () => {
        if (visible && trailOn()) {
          t += 0.35;
          const s0 = Math.min((W * 0.9) / cols, (H * 0.62) / rows);
          spawn(W * (0.5 + 0.32 * Math.sin(t * 0.9)), H / 2 + rows * s0 * 0.32 * Math.sin(t * 1.7));
        }
        auto = setTimeout(tick, 520);
      };
      auto = setTimeout(tick, 2600);
    }
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
    io.observe(sec);
    const onResize = () => { build(); size(); draw(); };
    addEventListener('resize', onResize);
    return () => { st?.kill(); io.disconnect(); clearTimeout(auto); gsap.killTweensOf(layer.children); layer.replaceChildren(); sec.removeEventListener('pointermove', onMove); sec.removeEventListener('pointerleave', onLeave); removeEventListener('resize', onResize); gsap.killTweensOf(state); };
  }, []);

  return (
    <section ref={root} className="mosaic" aria-label={`The DISCOVER gallery: ${GALLERY.items.length} Summit photos forming the DISCOVER logo`}>
      <div className="mosaic-stick">
        <div ref={head} className="mosaic-head" style={{ opacity: 0 }}>
          <h1>{HEADS[h].top} <em>{HEADS[h].em}</em></h1>
          <p>{HEADS[h].sub}</p>
        </div>
        <canvas ref={cv} className="mosaic-cv" aria-hidden="true" />
        <div ref={trail} className="mosaic-trail" aria-hidden="true" />
        <div ref={outro} className="mosaic-outro">
          <b>Now explore every one of them.</b>
          <span>Drag the wall below in any direction ↓</span>
        </div>
      </div>
    </section>
  );
}
