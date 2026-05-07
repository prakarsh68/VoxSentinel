import { useStore } from "../store";
import { PhoneOff, KeyRound, Building2, ShieldCheck } from "lucide-react";
import clsx from "clsx";

export default function VerdictCard() {
  const ema = useStore((s) => s.ema);
  const risk = useStore((s) => s.risk);
  const flagged = useStore((s) => s.flaggedAtSec);
  const sessionId = useStore((s) => s.sessionId);
  const stats = useStore((s) => s.stats);
  const streamInfo = useStore((s) => s.streamInfo);
  const prefs = useStore((s) => s.prefs);
  const pushAction = useStore((s) => s.pushAction);
  const pushToast = useStore((s) => s.pushToast);

  const pct = Math.min(100, Math.max(0, ema * 100));

  const color =
    risk === "high"
      ? "#FF3B5C"
      : risk === "medium"
      ? "#FFB020"
      : "#00E0FF";

  const glow =
    risk === "high"
      ? "shadow-[0_0_40px_rgba(255,59,92,0.25)]"
      : risk === "medium"
      ? "shadow-[0_0_40px_rgba(255,176,32,0.18)]"
      : "shadow-[0_0_40px_rgba(0,224,255,0.18)]";

  const label =
    risk === "high"
      ? "HIGH RISK · LIKELY SYNTHETIC"
      : risk === "medium"
      ? "ELEVATED · INSPECT"
      : "LOW RISK · AUTHENTIC";

  // semicircle gauge
  const r = 106;
  const cx = 160;
  const cy = 154;

  const theta = Math.PI * (pct / 100);

  const x = cx - r * Math.cos(theta);
  const y = cy - r * Math.sin(theta);

  const highThreshold =
    stats?.high_threshold ??
    streamInfo?.high_threshold ??
    prefs.highThreshold;

  const mediumThreshold =
    stats?.medium_threshold ??
    streamInfo?.medium_threshold ??
    prefs.mediumThreshold;

  const ticks = Array.from(
    new Set([
      0,
      25,
      50,
      Math.round(mediumThreshold * 100),
      Math.round(highThreshold * 100),
      100,
    ])
  ).sort((a, b) => a - b);

  const act = (
    kind: "freeze_call" | "send_otp" | "transfer_branch" | "mark_safe",
    title: string,
    body: string,
    severity: "info" | "success" | "warn" | "danger"
  ) => {
    pushAction({ kind, title, detail: body, severity });
    pushToast({ title, body, severity });
  };

  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-3xl border border-cyan-500/10",
        "bg-[#0B1120]/90 backdrop-blur-2xl",
        "p-6 transition-all duration-300",
        glow
      )}
    >
      {/* animated scan layer */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(0,224,255,0.03),transparent)] bg-[length:100%_8px] animate-pulse pointer-events-none" />

      {/* glow orb */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/10 blur-3xl rounded-full" />
      <div className="absolute -bottom-32 -left-24 w-72 h-72 bg-violet-500/10 blur-3xl rounded-full" />

      <div className="relative z-10">
        {/* header */}
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-cyan-300/70 font-bold">
              Live Verdict
            </div>

            <div className="mt-1 text-2xl font-bold text-white leading-tight">
              Synthetic Voice
              <br />
              Probability
            </div>
          </div>

          <span
            className={clsx(
              "inline-flex items-center gap-2 px-3 py-1.5 rounded-full",
              "text-[10px] font-bold uppercase tracking-[0.18em]",
              "border backdrop-blur-xl",
              risk === "high" &&
                "bg-red-500/10 text-red-300 border-red-400/20",
              risk === "medium" &&
                "bg-amber-500/10 text-amber-300 border-amber-400/20",
              risk === "low" &&
                "bg-cyan-500/10 text-cyan-300 border-cyan-400/20"
            )}
          >
            <span
              className={clsx(
                "w-2 h-2 rounded-full",
                risk === "high" && "bg-red-400 animate-pulse",
                risk === "medium" && "bg-amber-400",
                risk === "low" && "bg-cyan-400"
              )}
            />
            {label}
          </span>
        </div>

        {/* gauge */}
        <div className="flex flex-col items-center mt-6">
          <svg
            viewBox="0 0 320 210"
            className="w-full max-w-[360px] h-56 overflow-visible"
          >
            <defs>
              <linearGradient id="vgrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#00E0FF" />
                <stop offset="50%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#FF3B5C" />
              </linearGradient>

              <linearGradient id="vtrack" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="50%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
            </defs>

            {/* track */}
            <path
              d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
              stroke="url(#vtrack)"
              strokeWidth="18"
              fill="none"
              strokeLinecap="round"
              opacity="0.9"
            />

            {/* progress */}
            <path
              d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${x} ${y}`}
              stroke="url(#vgrad)"
              strokeWidth="18"
              fill="none"
              strokeLinecap="round"
              style={{
                filter: `drop-shadow(0 0 14px ${color})`,
              }}
            />

            {/* ticks */}
            {ticks.map((t) => {
              const a = Math.PI * (t / 100);

              const x1 = cx - (r + 12) * Math.cos(a);
              const y1 = cy - (r + 12) * Math.sin(a);

              const x2 = cx - (r + 22) * Math.cos(a);
              const y2 = cy - (r + 22) * Math.sin(a);

              return (
                <line
                  key={t}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#64748B"
                  strokeWidth="1.5"
                />
              );
            })}

            {/* percentage */}
            <text
              x={cx}
              y={cy - 10}
              textAnchor="middle"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              fontWeight={800}
              fontSize="54"
              fill={color}
              style={{
                filter: `drop-shadow(0 0 14px ${color})`,
              }}
            >
              {pct.toFixed(0)}%
            </text>

            <text
              x={cx}
              y={cy + 18}
              textAnchor="middle"
              fontFamily="ui-monospace, monospace"
              fontSize="10"
              fill="#94A3B8"
              letterSpacing="0.18em"
            >
              AI RISK ANALYSIS
            </text>
          </svg>

          <div className="text-[11px] text-slate-400 mt-1">
            Smoothed neural inference across recent windows
            {flagged !== undefined && (
              <>
                {" "}
                ·{" "}
                <span className="text-amber-300 font-semibold">
                  flagged @ {flagged.toFixed(1)}s
                </span>
              </>
            )}
          </div>
        </div>

        {/* action buttons */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <button
            className="flex items-center justify-center gap-2 rounded-2xl bg-red-500/15 border border-red-400/20 py-3 text-sm font-semibold text-red-300 hover:bg-red-500/20 transition"
            onClick={() =>
              act(
                "freeze_call",
                "Call frozen",
                "All financial actions on this session have been blocked.",
                "danger"
              )
            }
          >
            <PhoneOff className="w-4 h-4" />
            Freeze Call
          </button>

          <button
            className="flex items-center justify-center gap-2 rounded-2xl bg-cyan-500/15 border border-cyan-400/20 py-3 text-sm font-semibold text-cyan-300 hover:bg-cyan-500/20 transition"
            onClick={() =>
              act(
                "send_otp",
                "OTP challenge sent",
                "A one-time code was issued to the customer's registered mobile.",
                "info"
              )
            }
          >
            <KeyRound className="w-4 h-4" />
            Send OTP
          </button>

          <button
            className="flex items-center justify-center gap-2 rounded-2xl bg-slate-800 border border-slate-700 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-700 transition"
            onClick={() =>
              act(
                "transfer_branch",
                "Routed to branch",
                "Customer will be transferred to in-branch verification.",
                "warn"
              )
            }
          >
            <Building2 className="w-4 h-4" />
            Transfer
          </button>

          <button
            className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-500/15 border border-emerald-400/20 py-3 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20 transition"
            onClick={() =>
              act(
                "mark_safe",
                "Marked safe",
                "Operator override: voice accepted as authentic.",
                "success"
              )
            }
          >
            <ShieldCheck className="w-4 h-4" />
            Mark Safe
          </button>
        </div>

        {/* footer */}
        {sessionId && (
          <div className="mt-4 text-[10px] font-mono text-slate-500 truncate border-t border-white/5 pt-3">
            SESSION · {sessionId}
          </div>
        )}
      </div>
    </div>
  );
}

