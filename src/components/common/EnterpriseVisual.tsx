import { Cpu, Layers, Lock, Network, Server, Workflow } from "lucide-react";

/**
 * Clean enterprise architecture schematic visual for the Hero section.
 */
export function HeroArchitectureVisual() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <div
        className="pointer-events-none absolute inset-0 enterprise-grid-pattern opacity-70"
        aria-hidden="true"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-700" />
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-slate-600">
              Lifecycle Architecture
            </span>
          </div>
          <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600">
            End-to-End Governance
          </span>
        </div>

        {/* 3 Core Lifecycle Stages */}
        <div className="mt-6 space-y-3.5">
          <div className="rounded-xl border border-slate-200 bg-white/95 p-4 transition-colors hover:border-blue-200">
            <div className="flex items-start gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700 border border-blue-100">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-950">
                    01 · IT Consultation &amp; Roadmap
                  </p>
                  <span className="font-mono text-[11px] text-blue-700">
                    Assess &amp; Plan
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Infrastructure evaluation, process mapping, and informed IT
                  investment planning.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white/95 p-4 transition-colors hover:border-blue-200">
            <div className="flex items-start gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-800 border border-slate-200">
                <Server className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-950">
                    02 · Custom Hardware &amp; Platforms
                  </p>
                  <span className="font-mono text-[11px] text-slate-500">
                    Build &amp; Deploy
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Servers, HPC systems, workstations, networking, and Vextra
                  AI-ERP suites.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white/95 p-4 transition-colors hover:border-blue-200">
            <div className="flex items-start gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-white">
                <Lock className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-950">
                    03 · Security &amp; Managed Operations
                  </p>
                  <span className="font-mono text-[11px] text-slate-500">
                    Protect &amp; Operate
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Security architecture, NOC/SOC vigilance, ITSM/ITAM/ITOM, and
                  L1–L3 field support.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom sector bar */}
        <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-200 pt-4 text-center">
          <div className="rounded-lg bg-slate-50 px-2 py-2.5 border border-slate-200/80">
            <Network className="mx-auto h-4 w-4 text-slate-700" aria-hidden="true" />
            <p className="mt-1 text-[11px] font-medium text-slate-700">
              Enterprises
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 px-2 py-2.5 border border-slate-200/80">
            <Cpu className="mx-auto h-4 w-4 text-slate-700" aria-hidden="true" />
            <p className="mt-1 text-[11px] font-medium text-slate-700">PSUs</p>
          </div>
          <div className="rounded-lg bg-slate-50 px-2 py-2.5 border border-slate-200/80">
            <Workflow className="mx-auto h-4 w-4 text-slate-700" aria-hidden="true" />
            <p className="mt-1 text-[11px] font-medium text-slate-700">
              Government
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
