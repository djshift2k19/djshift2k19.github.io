import { useId } from 'react';

export type DiagramNode = {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  kind?: 'ui' | 'svc' | 'data' | 'ext' | 'key';
};
export type DiagramEdge = [from: string, to: string, label?: string];
export type DiagramGroup = { label: string; x: number; y: number; w: number; h: number };
export type DiagramSpec = { title: string; nodes: DiagramNode[]; edges: DiagramEdge[]; groups?: DiagramGroup[] };

const W = 640;
const H = 262;
const NODE_W = 120;

const size = (n: DiagramNode) => ({ w: n.w ?? NODE_W, h: n.h ?? (n.sub ? 44 : 32) });

// Point where the line from a box's centre towards (tx, ty) leaves the box, plus a little padding.
function exitPoint(n: DiagramNode, tx: number, ty: number, pad = 5) {
  const { w, h } = size(n);
  const cx = n.x + w / 2;
  const cy = n.y + h / 2;
  const dx = tx - cx;
  const dy = ty - cy;
  if (dx === 0 && dy === 0) return { x: cx, y: cy };
  const t = Math.min((w / 2 + pad) / Math.abs(dx || 1e-9), (h / 2 + pad) / Math.abs(dy || 1e-9));
  return { x: cx + dx * t, y: cy + dy * t };
}

const centre = (n: DiagramNode) => {
  const { w, h } = size(n);
  return { x: n.x + w / 2, y: n.y + h / 2 };
};

export function Diagram({ spec }: { spec: DiagramSpec }) {
  const uid = useId().replace(/:/g, '');
  const byId = new Map(spec.nodes.map((n) => [n.id, n]));
  const desc = spec.edges
    .map(([a, b]) => `${byId.get(a)?.label} → ${byId.get(b)?.label}`)
    .join('; ');

  return (
    <svg
      className="diagram"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-labelledby={`${uid}-t ${uid}-d`}
      preserveAspectRatio="xMidYMid meet"
    >
      <title id={`${uid}-t`}>{spec.title}</title>
      <desc id={`${uid}-d`}>{desc}</desc>
      <defs>
        <marker id={`${uid}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,1 L9,5 L0,9 z" className="d-arrowhead" />
        </marker>
      </defs>

      {spec.groups?.map((g) => (
        <g key={g.label} className="d-group">
          <rect x={g.x} y={g.y} width={g.w} height={g.h} rx={10} />
          <text x={g.x + 10} y={g.y + 14}>{g.label}</text>
        </g>
      ))}

      {spec.edges.map(([a, b, label], i) => {
        const na = byId.get(a);
        const nb = byId.get(b);
        if (!na || !nb) return null;
        const ca = centre(na);
        const cb = centre(nb);
        const p1 = exitPoint(na, cb.x, cb.y, 2);
        const p2 = exitPoint(nb, ca.x, ca.y, 6);
        return (
          <g key={i} className="d-edge" style={{ ['--i' as string]: i }}>
            <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} markerEnd={`url(#${uid}-arrow)`} pathLength={1} />
            {label && (
              <text x={(p1.x + p2.x) / 2} y={(p1.y + p2.y) / 2 - 5} textAnchor="middle" className="d-edge-label">
                {label}
              </text>
            )}
          </g>
        );
      })}

      {spec.nodes.map((n) => {
        const { w, h } = size(n);
        return (
          <g key={n.id} className={`d-node d-${n.kind ?? 'svc'}`}>
            <rect x={n.x} y={n.y} width={w} height={h} rx={6} />
            <text x={n.x + w / 2} y={n.y + (n.sub ? 19 : 20)} textAnchor="middle" className="d-label">
              {n.label}
            </text>
            {n.sub && (
              <text x={n.x + w / 2} y={n.y + 34} textAnchor="middle" className="d-sub">
                {n.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
