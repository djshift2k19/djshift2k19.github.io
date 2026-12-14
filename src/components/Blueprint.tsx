import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './ui';

/*
 * The hero background: a live solution-design diagram.
 * Data flows left to right through channels, UI, logic, data, async, integration and external systems.
 * The pointer bends the diagram and lights up the nearest component and everything wired to it.
 * A click (or tap) "deploys": a shockwave jolts the boxes and a flash runs downstream through the flow.
 * Pauses off-screen; drawn once, still, under reduced motion.
 */

const COLUMNS: string[][] = [
  ['Web form', 'Portal user', 'Slack', 'Email-to-Case', 'Mobile app'],
  ['LWC', 'Screen Flow', 'Experience Cloud', 'Quick Action'],
  ['Apex service', 'Record-triggered Flow', 'Approval process', 'Validation rules', 'Trigger handler'],
  ['Account', 'Opportunity', 'Quote', 'Contract', 'Case'],
  ['Platform Event', 'Change Data Capture', 'Queueable', 'Batch Apex'],
  ['Named Credential', 'REST API', 'Webhook', 'Apex REST'],
  ['DocuSign', 'SharePoint', 'PostgreSQL', 'React app', 'ERP'],
];
const MOBILE_COLS = [0, 2, 3, 6];

type Node = {
  label: string;
  col: number;
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  out: number[];
  inc: number[];
  flash: number; // 0..1, decays
  dim: number; // 1 normally, lower behind the intro text
};
type Edge = { a: number; b: number; packets: number[]; hot: number };
type Ring = { x: number; y: number; r: number; life: number };
type Toast = { x: number; y: number; life: number };

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const hexToRgb = (v: string, fallback: string) => {
  const m = v.trim().match(/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i);
  return m ? `${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}` : fallback;
};

export function Blueprint() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const hero = canvas.parentElement as HTMLElement;
    const reduce = prefersReducedMotion();
    const fine = matchMedia('(pointer: fine)').matches;

    let W = 0,
      H = 0,
      raf = 0,
      visible = true,
      small = false;
    let nodes: Node[] = [];
    let edges: Edge[] = [];
    const rings: Ring[] = [];
    const toasts: Toast[] = [];
    const wave: { node: number; at: number }[] = [];
    const ptr = { x: -1e4, y: -1e4, on: false, last: 0 };
    let hover = -1;
    let frame = 0;
    let lastAuto = performance.now();
    let col = { ink: '20, 20, 19', blue: '35, 64, 224', paper: '239, 233, 221', on: '244, 241, 234' };

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      col = {
        ink: hexToRgb(cs.getPropertyValue('--ink'), col.ink),
        blue: cs.getPropertyValue('--net').trim() || col.blue,
        paper: hexToRgb(cs.getPropertyValue('--paper'), col.paper),
        on: hexToRgb(cs.getPropertyValue('--on-cobalt'), col.on),
      };
    };

    const fontPx = () => (small ? 9.5 : 10.5);

    const build = () => {
      const r = hero.getBoundingClientRect();
      W = r.width;
      H = r.height;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      small = W < 760;
      ctx.font = `500 ${fontPx()}px "JetBrains Mono", ui-monospace, monospace`;

      const rand = rng(23);
      const cols = small ? MOBILE_COLS : COLUMNS.map((_, i) => i);
      const top = small ? 0.1 : 0.17;
      const bottom = small ? 0.97 : 0.95;
      nodes = [];
      const colStart: number[] = [];
      cols.forEach((ci, k) => {
        const labels = small ? COLUMNS[ci].slice(0, 4) : COLUMNS[ci];
        colStart.push(nodes.length);
        const x = W * (0.05 + (0.9 * k) / (cols.length - 1));
        labels.forEach((label, j) => {
          const y = H * (top + ((bottom - top) * (j + 0.5)) / labels.length) + (rand() - 0.5) * H * 0.05;
          const jx = (rand() - 0.5) * W * (small ? 0.03 : 0.035);
          const w = ctx.measureText(label).width + 18;
          const hx = Math.min(W - w / 2 - 6, Math.max(w / 2 + 6, x + jx));
          nodes.push({ label, col: k, hx, hy: y, x: hx, y, vx: 0, vy: 0, w, out: [], inc: [], flash: 0, dim: 1 });
        });
      });
      colStart.push(nodes.length);

      // wire each node to one or two nodes in the next column, and now and then skip one
      edges = [];
      const link = (a: number, b: number) => {
        if (nodes[a].out.includes(b)) return;
        nodes[a].out.push(b);
        nodes[b].inc.push(a);
        edges.push({ a, b, packets: [rand()], hot: 0 });
      };
      for (let k = 0; k < cols.length - 1; k++) {
        const [s0, s1, s2] = [colStart[k], colStart[k + 1], colStart[k + 2]];
        for (let i = s0; i < s1; i++) {
          const n = 1 + (rand() < 0.45 ? 1 : 0);
          for (let c = 0; c < n; c++) {
            // prefer a target at a similar height
            const rel = (i - s0 + rand() * 1.6 - 0.8) / (s1 - s0);
            const t = s1 + Math.max(0, Math.min(s2 - s1 - 1, Math.round(rel * (s2 - s1))));
            link(i, t);
          }
          if (!small && k < cols.length - 2 && rand() < 0.12) link(i, colStart[k + 2] + Math.floor(rand() * (colStart[k + 3] - colStart[k + 2])));
        }
        // every node in the next column gets at least one input
        for (let t = s1; t < s2; t++) if (!nodes[t].inc.length) link(s0 + Math.floor(rand() * (s1 - s0)), t);
      }
      measureDim();
    };

    // fade the parts of the diagram that sit behind the intro text
    const measureDim = () => {
      const hr = hero.getBoundingClientRect();
      const boxes = (small ? ['.hero-copy', '.plate'] : ['.hero-copy'])
        .map((q) => hero.querySelector(q)?.getBoundingClientRect())
        .filter((r): r is DOMRect => !!r);
      const pad = 28;
      for (const n of nodes) {
        const x = n.hx + hr.left;
        const y = n.hy + hr.top;
        n.dim = boxes.some((b) => x + n.w / 2 > b.left - pad && x - n.w / 2 < b.right + pad && y > b.top - pad && y < b.bottom + pad) ? 0.38 : 1;
      }
    };

    const nearest = (x: number, y: number) => {
      let best = -1,
        bd = Infinity;
      nodes.forEach((n, i) => {
        const d = Math.hypot(n.x - x, n.y - y);
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      return { i: best, d: bd };
    };

    const deploy = (x: number, y: number, now: number) => {
      rings.push({ x, y, r: 0, life: 1 });
      toasts.push({ x, y, life: 1 });
      // jolt
      for (const n of nodes) {
        const dx = n.x - x;
        const dy = n.y - y;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.max(0, 1 - d / 600) * 30;
        n.vx += (dx / d) * k;
        n.vy += (dy / d) * k;
      }
      // downstream flash, breadth first from the nearest node
      const start = nearest(x, y).i;
      if (start < 0) return;
      const seen = new Set([start]);
      let layer = [start];
      let depth = 0;
      while (layer.length) {
        for (const i of layer) wave.push({ node: i, at: now + depth * 130 });
        const next: number[] = [];
        for (const i of layer)
          for (const o of nodes[i].out)
            if (!seen.has(o)) {
              seen.add(o);
              next.push(o);
            }
        layer = next;
        depth++;
      }
    };

    // the set lit by hovering: the node, what feeds it, and what it feeds (two steps each way)
    const litSet = (i: number) => {
      const s = new Set<number>([i]);
      const walk = (from: number[], dir: 'out' | 'inc', steps: number) => {
        let cur = from;
        for (let k = 0; k < steps; k++) {
          const nx: number[] = [];
          for (const c of cur) for (const o of nodes[c][dir]) if (!s.has(o)) (s.add(o), nx.push(o));
          cur = nx;
        }
      };
      walk([i], 'out', 2);
      walk([i], 'inc', 2);
      return s;
    };

    const pathPts = (e: Edge) => {
      const a = nodes[e.a];
      const b = nodes[e.b];
      const ax = a.x + a.w / 2;
      const bx = b.x - b.w / 2;
      const mx = (ax + bx) / 2;
      return [
        [ax, a.y],
        [mx, a.y],
        [mx, b.y],
        [bx, b.y],
      ] as [number, number][];
    };
    const along = (pts: [number, number][], t: number): [number, number] => {
      const seg = [0, 0, 0].map((_, i) => Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]));
      let d = t * (seg[0] + seg[1] + seg[2]);
      for (let i = 0; i < 3; i++) {
        if (d <= seg[i] || i === 2) {
          const k = seg[i] ? Math.min(1, d / seg[i]) : 0;
          return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
        }
        d -= seg[i];
      }
      return pts[3];
    };

    const roundRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    const step = (now: number) => {
      frame++;
      // physics: spring home, bend away from the pointer
      const R = small ? 110 : 170;
      for (const n of nodes) {
        let fx = (n.hx - n.x) * 0.055;
        let fy = (n.hy - n.y) * 0.055;
        if (ptr.on) {
          const dx = n.x - ptr.x;
          const dy = n.y - ptr.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < R) {
            const k = Math.pow(1 - d / R, 2) * 3.2;
            fx += (dx / d) * k;
            fy += (dy / d) * k;
          }
        }
        n.vx = (n.vx + fx) * 0.8;
        n.vy = (n.vy + fy) * 0.8;
        n.x += n.vx;
        n.y += n.vy;
        n.flash *= 0.94;
      }
      // the deploy wave arriving at nodes
      for (let k = wave.length - 1; k >= 0; k--) {
        if (now >= wave[k].at) {
          const i = wave[k].node;
          nodes[i].flash = 1;
          for (const e of edges) if (e.a === i) (e.hot = 1, e.packets.push(0));
          wave.splice(k, 1);
        }
      }
      hover = -1;
      if (ptr.on) {
        const n = nearest(ptr.x, ptr.y);
        if (n.d < (small ? 70 : 95)) hover = n.i;
      }
      // a deploy by itself now and then, so touch screens and idle visitors see it too
      if (now - lastAuto > 7000 && now - ptr.last > 4000) {
        lastAuto = now;
        const firsts = nodes.filter((n) => n.col === 0 && n.dim === 1);
        const pick = (firsts.length ? firsts : nodes)[Math.floor(Math.random() * (firsts.length || nodes.length))];
        deploy(pick.x, pick.y, now);
      }
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, W, H);
      const lit = hover >= 0 ? litSet(hover) : null;
      const fs = fontPx();
      ctx.font = `500 ${fs}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';

      // connectors
      for (const e of edges) {
        const on = lit ? lit.has(e.a) && lit.has(e.b) : false;
        const dim = Math.min(nodes[e.a].dim, nodes[e.b].dim);
        const pts = pathPts(e);
        const a = (on ? 0.7 : 0.2 + e.hot * 0.6) * (on ? 1 : dim);
        ctx.strokeStyle = on || e.hot > 0.05 ? `rgba(${col.blue}, ${a})` : `rgba(${col.ink}, ${a})`;
        ctx.lineWidth = on ? 1.4 : 1;
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        ctx.arcTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1], 6);
        ctx.arcTo(pts[2][0], pts[2][1], pts[3][0], pts[3][1], 6);
        ctx.lineTo(pts[3][0], pts[3][1]);
        ctx.stroke();
        // arrowhead
        ctx.fillStyle = ctx.strokeStyle;
        ctx.beginPath();
        ctx.moveTo(pts[3][0], pts[3][1]);
        ctx.lineTo(pts[3][0] - 5, pts[3][1] - 3);
        ctx.lineTo(pts[3][0] - 5, pts[3][1] + 3);
        ctx.fill();
        e.hot *= 0.96;

        // packets
        if (!reduce) {
          const speed = (on ? 0.011 : 0.0042) + e.hot * 0.02;
          for (let p = e.packets.length - 1; p >= 0; p--) {
            e.packets[p] += speed;
            if (e.packets[p] >= 1) e.packets.splice(p, 1);
          }
          if (!e.packets.length || (e.packets[e.packets.length - 1] > 0.5 && Math.random() < 0.004)) e.packets.push(0);
        }
        for (const t of e.packets) {
          const [x, y] = along(pts, t);
          const pa = (on ? 0.95 : 0.5 + e.hot * 0.5) * (on ? 1 : dim);
          ctx.fillStyle = `rgba(${col.blue}, ${pa})`;
          ctx.fillRect(x - 2, y - 2, 4, 4);
          if (on || e.hot > 0.2) {
            ctx.fillStyle = `rgba(${col.blue}, ${pa * 0.25})`;
            ctx.fillRect(x - 5, y - 5, 10, 10);
          }
        }
      }

      // pointer link to the nearest component
      if (hover >= 0 && fine) {
        const n = nodes[hover];
        ctx.setLineDash([3, 4]);
        ctx.strokeStyle = `rgba(${col.blue}, 0.7)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(ptr.x, ptr.y);
        ctx.lineTo(n.x, ptr.y);
        ctx.lineTo(n.x, n.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // components
      const h = fs + 12;
      nodes.forEach((n, i) => {
        const on = lit?.has(i) ?? false;
        const hot = n.flash;
        const base = on ? 1 : n.dim;
        const x = n.x - n.w / 2;
        const y = n.y - h / 2;
        roundRect(x, y, n.w, h, 4);
        ctx.fillStyle = hot > 0.08 ? `rgba(${col.blue}, ${0.15 + hot * 0.85})` : `rgba(${col.paper}, ${0.85 * base})`;
        ctx.fill();
        ctx.strokeStyle = on || hot > 0.08 ? `rgba(${col.blue}, ${Math.max(on ? 0.95 : 0, hot)})` : `rgba(${col.ink}, ${0.36 * base})`;
        ctx.lineWidth = i === hover ? 1.6 : 1;
        ctx.stroke();
        ctx.fillStyle = hot > 0.45 ? `rgba(${col.on}, ${hot})` : `rgba(${on ? col.blue : col.ink}, ${(on ? 1 : 0.62) * base})`;
        ctx.fillText(n.label, n.x, n.y + 0.5);
      });

      // annotation on the hovered component
      if (hover >= 0) {
        const n = nodes[hover];
        const text = `${n.label} · ${n.inc.length} in · ${n.out.length} out`;
        ctx.font = `500 ${fs}px "JetBrains Mono", ui-monospace, monospace`;
        const tw = ctx.measureText(text).width + 16;
        const tx = Math.min(W - tw / 2 - 8, Math.max(tw / 2 + 8, n.x));
        const ty = n.y - h - 6;
        roundRect(tx - tw / 2, ty - h / 2, tw, h, 4);
        ctx.fillStyle = `rgba(${col.blue}, 0.95)`;
        ctx.fill();
        ctx.fillStyle = `rgb(${col.on})`;
        ctx.fillText(text, tx, ty + 0.5);
      }

      // shockwaves and "deployed" notes
      for (let k = rings.length - 1; k >= 0; k--) {
        const r = rings[k];
        r.r += 9 + r.r * 0.03;
        r.life -= 0.018;
        if (r.life <= 0) {
          rings.splice(k, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${col.blue}, ${r.life * 0.55})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = `rgba(${col.blue}, ${r.life * 0.25})`;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r * 0.6, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let k = toasts.length - 1; k >= 0; k--) {
        const t = toasts[k];
        t.life -= 0.009;
        if (t.life <= 0) {
          toasts.splice(k, 1);
          continue;
        }
        const a = Math.min(1, t.life * 2.5);
        ctx.fillStyle = `rgba(${col.blue}, ${a})`;
        ctx.font = `600 ${fs + 1}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.fillText('✓ Deploy succeeded', t.x, t.y - 22 - (1 - t.life) * 26);
      }
      void now;
    };

    const loop = (now: number) => {
      raf = 0;
      step(now);
      draw(now);
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    };

    readColors();
    build();
    if (reduce) draw(performance.now());
    else raf = requestAnimationFrame(loop);

    const local = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top] as const;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      [ptr.x, ptr.y] = local(e);
      ptr.on = true;
      ptr.last = performance.now();
    };
    const onLeave = () => {
      ptr.on = false;
    };
    const onDown = (e: PointerEvent) => {
      if ((e.target as Element).closest('a, button, input, .plate')) return;
      const [x, y] = local(e);
      ptr.last = performance.now();
      if (!reduce) deploy(x, y, performance.now());
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      cancelAnimationFrame(raf);
      raf = 0;
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(hero);
    let rt = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(rt);
      rt = window.setTimeout(() => {
        build();
        if (reduce) draw(performance.now());
      }, 120);
    });
    ro.observe(hero);
    const theme = new MutationObserver(() => {
      readColors();
      if (reduce) draw(performance.now());
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    document.fonts?.ready.then(() => {
      build();
      if (reduce) draw(performance.now());
    });
    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    hero.addEventListener('pointerdown', onDown);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(rt);
      io.disconnect();
      ro.disconnect();
      theme.disconnect();
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      hero.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return <canvas className="blueprint" ref={ref} aria-hidden="true" />;
}
