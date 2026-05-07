import clsx from "clsx";
import { useStore } from "../store";
import {
  Activity,
  History,
  BarChart3,
  Database,
  SlidersHorizontal,
  ShieldCheck,
} from "lucide-react";

const TABS = [
  { id: "overview", label: "Overview", icon: ShieldCheck },
  { id: "live", label: "Live Console", icon: Activity },
  { id: "sessions", label: "Sessions", icon: History },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "datasets", label: "Dataset Eval", icon: Database },
  { id: "settings", label: "Settings", icon: SlidersHorizontal },
] as const;

export default function TabNav() {
  const tab = useStore((s) => s.tab);
  const setTab = useStore((s) => s.setTab);

  return (
    <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
      {TABS.map((t) => {
        const Icon = t.icon;
        const active = tab === t.id;

        return (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={clsx(
              "group relative flex items-center gap-2",
              "px-4 py-3 rounded-2xl",
              "text-[11px] font-bold uppercase tracking-[0.16em]",
              "border transition-all duration-300 whitespace-nowrap",
              "overflow-hidden",

              active
                ? [
                    "bg-gradient-to-r from-cyan-500/15 to-violet-500/15",
                    "border-cyan-400/20",
                    "text-white",
                    "shadow-[0_0_24px_rgba(0,224,255,0.12)]",
                  ]
                : [
                    "bg-white/[0.02]",
                    "border-white/5",
                    "text-slate-400",
                    "hover:text-white",
                    "hover:bg-white/[0.05]",
                    "hover:border-cyan-400/10",
                  ]
            )}
          >
            {/* active glow */}
            {active && (
              <>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,224,255,0.12),transparent_70%)] pointer-events-none" />

                <div className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 shadow-[0_0_12px_rgba(0,224,255,0.8)]" />
              </>
            )}

            {/* icon */}
            <div
              className={clsx(
                "relative z-10 transition-all duration-300",
                active
                  ? "text-cyan-300"
                  : "text-slate-500 group-hover:text-cyan-300"
              )}
            >
              <Icon className="w-4 h-4" />
            </div>

            {/* label */}
            <span className="relative z-10">{t.label}</span>

            {/* hover scan */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition pointer-events-none">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent,rgba(255,255,255,0.04),transparent)] animate-pulse" />
            </div>
          </button>
        );
      })}
    </div>
  );
}

