import { m, useReducedMotion } from "framer-motion";

// FinOps: the FinOps Framework's own loop — Inform, Optimize, Operate —
// over a monthly spend chart. Spend climbs past the budget line, then the
// optimised months settle under it. Bars grow once; only the phase
// highlight repeats, on one shared clock.
const PHASES = ["INFORM", "OPTIMIZE", "OPERATE"];
const MONTHS = [14, 18, 23, 28, 25, 20, 17, 16, 15];
const BASE = 40; // chart floor, in viewBox units (150 × 50)
const BUDGET = 20; // budget height above the floor
const CYCLE = 7.5;
const OVER = "#f59e0b";

function FinOpsSpendLive({ color }) {
  const reduced = useReducedMotion();
  return (
    <div className="relative w-full h-full overflow-hidden rounded-xl flex items-center justify-center">
      <svg
        viewBox="0 0 150 50"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        {MONTHS.map((h, i) => {
          const x = 14 + i * 9.4;
          const over = Math.max(0, h - BUDGET);
          return (
            <m.g
              key={x}
              initial={reduced ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformBox: "fill-box", originX: 0.5, originY: 1 }}
            >
              <rect x={x} y={BASE - h + over} width="5.6" height={h - over} fill={color} opacity="0.75" />
              {over > 0 && (
                <rect x={x} y={BASE - h} width="5.6" height={over} fill={OVER} opacity="0.9" />
              )}
            </m.g>
          );
        })}

        <line x1="11" y1={BASE} x2="100" y2={BASE} stroke="var(--border-medium)" strokeWidth="0.4" />
        <line
          x1="11"
          y1={BASE - BUDGET}
          x2="100"
          y2={BASE - BUDGET}
          stroke="var(--text-primary)"
          strokeWidth="0.45"
          strokeDasharray="1.6 1.2"
          opacity="0.75"
        />
        <text x="11" y={BASE - BUDGET - 1.6} fill="var(--text-primary)" fontSize="3" fontFamily="monospace">
          budget
        </text>

        {PHASES.map((phase, i) => {
          const y = 14 + i * 11;
          return (
            <g key={phase}>
              {i > 0 && (
                <line x1="111" y1={y - 8.4} x2="111" y2={y - 2.6} stroke={color} strokeWidth="0.4" opacity="0.5" />
              )}
              <circle cx="111" cy={y} r="2" fill="none" stroke={color} strokeWidth="0.5" />
              <m.circle
                cx="111"
                cy={y}
                r="1.1"
                fill={color}
                initial={{ opacity: reduced ? 1 : 0.15 }}
                animate={reduced ? undefined : { opacity: [0.15, 1, 1, 0.15, 0.15] }}
                transition={{
                  duration: CYCLE,
                  delay: (i * CYCLE) / PHASES.length,
                  times: [0, 0.06, 0.3, 0.36, 1],
                  repeat: Infinity,
                }}
              />
              <text x="116" y={y + 1.1} fill="var(--text-primary)" fontSize="3.2" fontFamily="monospace">
                {phase}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default FinOpsSpendLive;
