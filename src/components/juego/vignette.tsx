import { exitAngle, type RoadNode } from "@/domain/juego/course";

/** Dibujo de una viñeta: se entra por el punto de abajo y se sale por la flecha gruesa. */
export function Vignette({ node, className }: { node: RoadNode; className?: string }) {
  const a = exitAngle(node), cx = 50, cy = 56;
  const tip = (ang: number, r: number): [number, number] => [cx + Math.sin(ang) * r, cy - Math.cos(ang) * r];
  const [ex, ey] = tip(a, 34), [hx, hy] = tip(a, 46);
  const [lx, ly] = [ex - Math.cos(a) * 8, ey - Math.sin(a) * 8], [rx, ry] = [ex + Math.cos(a) * 8, ey + Math.sin(a) * 8];
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      {node.decoys.map((d, i) => { const [x, y] = tip(d, 40); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#565e6e" strokeWidth="3" />; })}
      <line x1={cx} y1={92} x2={cx} y2={cy} stroke="#080a0f" strokeWidth="7" strokeLinecap="round" strokeDasharray={node.offIn ? "1 11" : undefined} />
      {node.kind !== "finish" && (
        <>
          <line x1={cx} y1={cy} x2={ex} y2={ey} stroke="#080a0f" strokeWidth="7" strokeLinecap="round" strokeDasharray={node.offOut ? "1 11" : undefined} />
          <polygon points={`${hx},${hy} ${lx},${ly} ${rx},${ry}`} fill="#080a0f" />
        </>
      )}
      <circle cx={cx} cy={91} r="6.5" fill="#080a0f" />
      {node.danger > 0 && <path d={`M22 ${cy - 3} q14 0 20 9 q8 11 16 0 q6 -9 20 -9`} fill="none" stroke="#d91f30" strokeWidth="5" strokeLinecap="round" />}
      {(node.kind === "zoneIn" || node.kind === "zoneOut") && (
        <g transform="translate(79 60)">
          <circle r="15" fill="#fff" stroke={node.kind === "zoneIn" ? "#d91f30" : "#565e6e"} strokeWidth="4.5" />
          <text y="5.5" textAnchor="middle" fontSize="15" fontWeight="800" fill="#080a0f">50</text>
          {node.kind === "zoneOut" && <line x1="-10" y1="10" x2="10" y2="-10" stroke="#565e6e" strokeWidth="3.5" />}
        </g>
      )}
      {node.kind === "finish" && (
        <g transform="translate(50 14)">
          <line x1="0" y1="0" x2="0" y2="42" stroke="#080a0f" strokeWidth="4" />
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={(i % 4) * 8} y={Math.floor(i / 4) * 8} width="8" height="8" fill={(i + Math.floor(i / 4)) % 2 ? "#fff" : "#080a0f"} />)}
          <rect width="32" height="24" fill="none" stroke="#080a0f" strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}
