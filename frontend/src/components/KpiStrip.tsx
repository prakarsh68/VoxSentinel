import { useStore } from "../store";
import { PhoneCall, ShieldCheck, Activity, Cpu } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import clsx from "clsx";

function Spark({
  data,
  color,
}: {
  data: number[];
  color: string;
}) {
  const d = data.map((v, i) => ({ i, v }));

  return (
    <div className="h-12 -mx-2 mt-2">
      <ResponsiveContainer>
        <AreaChart data={d}>
          <defs>
            <linearGradient id={`g-${color}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.45} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>

          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={2}
            fill={`url(#g-${color})`}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function KpiStrip() {
  const stats = useStore((s) => s.stats);
  const wins = useStore((s) => s.windows);
  const ema = useStore((s) => s.ema);
  const density = useStore((s) => s.prefs.density);

  const compact = density === "compact";

  const hasHistory = (stats?.calls_total ?? 0) > 0;

  const emaSpark = wins.slice(-30).map((w) => w.ema * 100);

  const fusedSpark = wins.slice(-30).map((w) => w.fused * 100);

  const liveActive = wins.length > 0;

  const dash = "—";

  const items = [
    {
      label: "ACTIVE CALLS",
      value: stats?.active_sessions ?? 0,
      sub: hasHistory
        ? `${stats?.calls_today ?? 0} today · ${stats?.calls_total ?? 0} total`
        : "no calls recorded yet",
      icon: <PhoneCall className="w-4 h-4 text-cyan-300" />,
      color: "#00E0FF",
      spark: emaSpark,
      glow: "shadow-[0_0_30px_rgba(0,224,255,0.15)]",
      border: "border-cyan-500/15",
      bg: "from-cyan-500/10 to-cyan-500/5",
    },

    {
      label: "THREATS BLOCKED",
      value: hasHistory
        ? stats?.threats_blocked_today ?? 0
        : dash,
      sub: hasHistory
        ? `${stats?.threats_blocked_total ?? 0} all-time`
        : "awaiting first session",
      icon: <ShieldCheck className="w-4 h-4 text-red-300" />,
      color: "#FF3B5C",
      spark: fusedSpark,
      glow: "shadow-[0_0_30px_rgba(255,59,92,0.12)]",
      border: "border-red-500/15",
      bg: "from-red-500/10 to-red-500/5",
    },

    {
      label: "LIVE EMA RISK",
      value: liveActive ? `${(ema * 100).toFixed(0)}%` : dash,
      sub: hasHistory
        ? `avg ${((stats?.avg_ema_score ?? 0) * 100).toFixed(
            1
          )}% per call`
        : "start a session to populate",
      icon: <Activity className="w-4 h-4 text-violet-300" />,
      color: "#7C3AED",
      spark: emaSpark,
      glow: "shadow-[0_0_30px_rgba(124,58,237,0.15)]",
      border: "border-violet-500/15",
      bg: "from-violet-500/10 to-violet-500/5",
    },

    {
      label: "MODEL ENGINE",
      value: stats?.model_version ?? dash,
      sub: stats
        ? `${stats.use_neural ? "neural+forensic" : "forensic fast"} · ${
            hasHistory
              ? (stats.avg_windows_per_call ?? 0).toFixed(1) +
                " win/call"
              : "no history"
          }`
        : "loading...",
      icon: <Cpu className="w-4 h-4 text-emerald-300" />,
      color: "#10B981",
      spark: fusedSpark,
      glow: "shadow-[0_0_30px_rgba(16,185,129,0.12)]",
      border: "border-emerald-500/15",
      bg: "from-emerald-500/10 to-emerald-500/5",
    },
  ];

  return (
    <div
      className={clsx(
        "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4",
        compact ? "gap-3" : "gap-5"
      )}
    >
      {items.map((it) => (
        <div
          key={it.label}
          className={clsx(
            "relative overflow-hidden rounded-3xl",
            "border backdrop-blur-2xl",
            "bg-[#0B1120]/80",
            "transition-all duration-300",
            "hover:scale-[1.015]",
            "p-5",
            it.border,
            it.glow
          )}
        >
          {/* ambient glow */}
          <div
            className={clsx(
              "absolute inset-0 opacity-40 bg-gradient-to-br pointer-events-none",
              it.bg
            )}
          />

          {/* scan effect */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.015),transparent)] bg-[length:100%_8px] pointer-events-none" />

          <div className="relative z-10">
            {/* top */}
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] font-bold text-slate-400">
                  {it.label}
                </div>

                <div
                  className={clsx(
                    "mt-3 font-mono font-bold tracking-tight text-white",
                    compact ? "text-2xl" : "text-3xl"
                  )}
                >
                  {it.value}
                </div>
              </div>

              <div
                className={clsx(
                  "w-11 h-11 rounded-2xl flex items-center justify-center",
                  "border border-white/5",
                  "bg-white/[0.03] backdrop-blur-xl"
                )}
              >
                {it.icon}
              </div>
            </div>

            {/* sub */}
            <div className="mt-2 text-[11px] leading-relaxed text-slate-400">
              {it.sub}
            </div>

            {/* spark */}
            {!compact && it.spark.length > 0 && (
              <Spark data={it.spark} color={it.color} />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

