import { Shield, Activity } from "lucide-react";
import { useStore } from "../store";
import clsx from "clsx";
import TabNav from "./TabNav";

export default function Topbar() {
  const connected = useStore((s) => s.connected);
  const source = useStore((s) => s.source);
  const stats = useStore((s) => s.stats);

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-500/10 bg-[#050B18]/80 backdrop-blur-2xl relative overflow-hidden">
      {/* top glow line */}
      <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

      {/* ambient glows */}
      <div className="absolute -top-20 left-10 w-64 h-64 bg-cyan-500/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute -top-20 right-10 w-64 h-64 bg-violet-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-[1500px] mx-auto px-4 md:px-6 lg:px-8 h-20 flex items-center gap-4 relative z-10">
        {/* branding */}
        <div className="flex items-center gap-4">
          <div className="relative w-12 h-12 rounded-2xl flex items-center justify-center overflow-hidden border border-cyan-400/20 bg-gradient-to-br from-cyan-500/20 to-violet-500/20 shadow-[0_0_30px_rgba(0,224,255,0.15)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent)]" />

            <Shield
              className="w-5 h-5 text-cyan-300 relative z-10"
              strokeWidth={2.5}
            />
          </div>

          <div className="leading-tight">
            <div className="font-display text-[22px] font-bold tracking-tight">
              <span className="text-white">Vox</span>

              <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                Sentinel
              </span>
            </div>

            <div className="text-[11px] text-slate-400 font-medium tracking-[0.14em] uppercase">
              AI Voice Threat Intelligence Platform
            </div>
          </div>
        </div>

        {/* model tags */}
        <div className="hidden md:flex items-center gap-2 ml-4 flex-wrap">
          <span className="px-3 py-1 rounded-full border border-cyan-400/15 bg-cyan-500/10 text-cyan-300 text-[10px] font-bold uppercase tracking-[0.16em]">
            PSB Hackathon 2026
          </span>

          {stats?.loaded_models && stats.loaded_models.length > 0 ? (
            stats.loaded_models.map((m) => (
              <span
                key={m.track}
                title={`${m.role}${m.arch ? " · " + m.arch : ""}`}
                className={clsx(
                  "px-3 py-1 rounded-full text-[10px] font-semibold tracking-[0.14em] uppercase border transition",
                  m.role === "SOTA primary"
                    ? "bg-violet-500/15 border-violet-400/20 text-violet-300 shadow-[0_0_12px_rgba(124,58,237,0.12)]"
                    : "bg-slate-800 border-slate-700 text-slate-300"
                )}
              >
                {m.id}
              </span>
            ))
          ) : (
            <span className="px-3 py-1 rounded-full border border-slate-700 bg-slate-800 text-slate-400 text-[10px] font-semibold uppercase tracking-[0.14em]">
              Loading Models...
            </span>
          )}
        </div>

        {/* right section */}
        <div className="ml-auto flex items-center gap-3">
          {/* model version */}
          {stats?.model_version && (
            <div className="hidden xl:flex items-center gap-2 px-3 py-2 rounded-xl border border-white/5 bg-white/[0.03] backdrop-blur-xl">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />

              <span className="text-[11px] text-slate-300 font-mono">
                {stats.model_version}
              </span>

              <span className="text-[10px] text-slate-500 uppercase tracking-[0.14em]">
                {stats.use_neural ? "Neural AI" : "Forensic"}
              </span>
            </div>
          )}

          {/* env badge */}
          <span className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-700 bg-slate-900/70 text-slate-300 text-[11px] font-semibold uppercase tracking-[0.14em]">
            <Activity className="w-3 h-3 text-cyan-300" />
            ENV · {stats?.env ?? "—"}
          </span>

          {/* live status */}
          <span
            className={clsx(
              "inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold uppercase tracking-[0.14em] border transition-all",
              connected
                ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.12)]"
                : "border-slate-700 bg-slate-900/70 text-slate-400"
            )}
          >
            <span
              className={clsx(
                "w-2 h-2 rounded-full",
                connected
                  ? "bg-emerald-400 animate-pulse"
                  : "bg-slate-500"
              )}
            />

            {connected ? `LIVE · ${source}` : "STANDBY"}
          </span>
        </div>
      </div>

      {/* navigation */}
      <div className="max-w-[1500px] mx-auto px-4 md:px-6 lg:px-8 pb-3 relative z-10">
        <div className="rounded-2xl border border-white/5 bg-white/[0.03] backdrop-blur-xl px-2 py-2">
          <TabNav />
        </div>
      </div>
    </header>
  );
}

