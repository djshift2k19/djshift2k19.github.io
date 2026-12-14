import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './ui';

/*
 * The hero background: a slow constellation of nodes that link up when they drift close.
 * Depth: near nodes are larger, brighter and faster; the field shifts a little with the pointer (parallax).
 * Nodes twinkle. The pointer links to nearby nodes and draws them in gently.
 * A click releases a small burst of new nodes, and now and then a spark of data runs along a link.
 * Pauses off-screen; drawn once, still, under reduced motion.
 */

type P = { x: number; y: number; vx: number; vy: number; z: number; tw: number; born: number };
type Spark = { a: P; b: P; t: number };
type Ring = { x: number; y: number; r: number; life: number };

const hexToRgb = (v: string, fallback: string) => {
  const m = v.trim().match(/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i);
  return m ? `${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}` : fallback;
};

export function Constellation() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const hero = canvas.parentElement as HTMLElement;
    const reduce = prefersReducedMotion();

    let W = 0,
      H = 0,
      raf = 0,
      visible = true,
      base = 0;
    let ps: P[] = [];
    const sparks: Spark[] = [];
    const rings: Ring[] = [];
    const ptr = { x: -1e4, y: -1e4, on: false };
    const par = { x: 0, y: 0 }; // eased parallax offset
    let lastSpark = 0;
    let col = { ink: '238, 232, 220', blue: '147, 162, 255' };

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      col = {
        ink: hexToRgb(cs.getPropertyValue('--ink'), col.ink),
        blue: cs.getPropertyValue('--net').trim() || col.blue,
      };
    };

    const make = (x: number, y: number, speed = 0.25): P => {
      const z = 0.35 + Math.random() * 0.65;
      const a = Math.random() * Math.PI * 2;
      const v = (0.3 + Math.random() * 0.7) * speed * z;
      return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, z, tw: Math.random() * Math.PI * 2, born: 0 };
    };

    const size = () => {
      const r = hero.getBoundingClientRect();
      W = r.width;
      H = r.height;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      base = Math.round(Math.max(18, Math.min(85, (W * H) / 17000)));
      ps = Array.from({ length: base }, () => make(Math.random() * W, Math.random() * H));
    };

    const step = (now: number) => {
      // parallax eases toward the pointer's offset from centre
      const tx = ptr.on ? (ptr.x - W / 2) / W : 0;
      const ty = ptr.on ? (ptr.y - H / 2) / H : 0;
      par.x += (tx - par.x) * 0.04;
      par.y += (ty - par.y) * 0.04;

      for (const p of ps) {
        if (ptr.on) {
          const dx = ptr.x - p.x;
          const dy = ptr.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d < 190 && d > 1) {
            const k = (1 - d / 190) * 0.012 * p.z;
            p.vx += (dx / d) * k;
            p.vy += (dy / d) * k;
          }
        }
        // a little drag so drawn-in nodes settle back to a drift
        const sp = Math.hypot(p.vx, p.vy);
        const max = 0.45 * p.z + 0.15;
        if (sp > max) {
          p.vx *= 0.97;
          p.vy *= 0.97;
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -20) p.x = W + 20;
        if (p.x > W + 20) p.x = -20;
        if (p.y < -20) p.y = H + 20;
        if (p.y > H + 20) p.y = -20;
        p.tw += 0.02 + p.z * 0.01;
        if (p.born < 1) p.born = Math.min(1, p.born + 0.03);
      }
      // keep the field from filling up after many clicks
      if (ps.length > base + 40) ps.splice(0, ps.length - base - 40);

      // a spark of data along a random link, every couple of seconds
      if (now - lastSpark > 1800 && sparks.length < 3) {
        lastSpark = now;
        for (let tries = 0; tries < 20; tries++) {
          const a = ps[Math.floor(Math.random() * ps.length)];
          const b = ps[Math.floor(Math.random() * ps.length)];
          if (a !== b && Math.hypot(a.x - b.x, a.y - b.y) < link()) {
            sparks.push({ a, b, t: 0 });
            break;
          }
        }
      }
    };

    const link = () => Math.min(165, Math.max(110, W / 9));
    const px = (p: P) => p.x + par.x * 26 * p.z;
    const py = (p: P) => p.y + par.y * 26 * p.z;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const L = link();

      // links between nodes
      ctx.lineWidth = 1;
      for (let i = 0; i < ps.length; i++) {
        const a = ps[i];
        const ax = px(a),
          ay = py(a);
        for (let j = i + 1; j < ps.length; j++) {
          const b = ps[j];
          const bx = px(b),
            by = py(b);
          const dx = ax - bx;
          if (dx > L || dx < -L) continue;
          const d = Math.hypot(dx, ay - by);
          if (d < L) {
            const alpha = (1 - d / L) * 0.3 * Math.min(a.z, b.z) * Math.min(a.born, b.born);
            ctx.strokeStyle = `rgba(${col.ink}, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      // links to the pointer
      if (ptr.on) {
        for (const p of ps) {
          const x = px(p),
            y = py(p);
          const d = Math.hypot(x - ptr.x, y - ptr.y);
          if (d < 190) {
            ctx.strokeStyle = `rgba(${col.blue}, ${(1 - d / 190) * 0.55 * p.z})`;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(ptr.x, ptr.y);
            ctx.stroke();
          }
        }
      }

      // sparks
      for (let k = sparks.length - 1; k >= 0; k--) {
        const s = sparks[k];
        if (!reduce) s.t += 0.018;
        if (s.t >= 1 || Math.hypot(s.a.x - s.b.x, s.a.y - s.b.y) > L * 1.1) {
          sparks.splice(k, 1);
          continue;
        }
        const ax = px(s.a),
          ay = py(s.a),
          bx = px(s.b),
          by = py(s.b);
        ctx.strokeStyle = `rgba(${col.blue}, ${0.5 * Math.sin(s.t * Math.PI)})`;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
        const x = ax + (bx - ax) * s.t;
        const y = ay + (by - ay) * s.t;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 7);
        g.addColorStop(0, `rgba(${col.blue}, 0.95)`);
        g.addColorStop(1, `rgba(${col.blue}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      // nodes, with a soft halo on the near ones
      for (const p of ps) {
        const x = px(p),
          y = py(p);
        const tw = 0.75 + Math.sin(p.tw) * 0.25;
        const a = (0.35 + p.z * 0.55) * tw * p.born;
        const r = 0.8 + p.z * 1.7;
        if (p.z > 0.75) {
          ctx.fillStyle = `rgba(${col.ink}, ${a * 0.12})`;
          ctx.beginPath();
          ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${col.ink}, ${a})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // click ripples
      for (let k = rings.length - 1; k >= 0; k--) {
        const g = rings[k];
        g.r += 3.2;
        g.life -= 0.022;
        if (g.life <= 0) {
          rings.splice(k, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${col.blue}, ${g.life * 0.5})`;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      raf = 0;
      step(now);
      draw();
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    };

    readColors();
    size();
    if (reduce) draw();
    else raf = requestAnimationFrame(loop);

    const local = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top] as const;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      [ptr.x, ptr.y] = local(e);
      ptr.on = true;
    };
    const onLeave = () => {
      ptr.on = false;
    };
    const onDown = (e: PointerEvent) => {
      if (reduce || (e.target as Element).closest('a, button, input, .plate, .kinetic')) return;
      const [x, y] = local(e);
      rings.push({ x, y, r: 4, life: 1 });
      for (let i = 0; i < 6; i++) ps.push(make(x, y, 1.6));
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
        size();
        if (reduce) draw();
      }, 150);
    });
    ro.observe(hero);
    const theme = new MutationObserver(() => {
      readColors();
      if (reduce) draw();
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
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

  return <canvas className="constellation" ref={ref} aria-hidden="true" />;
}
