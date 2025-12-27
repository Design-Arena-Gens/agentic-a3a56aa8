import { type OutreachPlan, type OutreachChannel } from "@/lib/strategies";

const channelLabels: Record<OutreachChannel, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn"
};

interface PlanViewProps {
  plan: OutreachPlan;
}

export function PlanView({ plan }: PlanViewProps) {
  const channels = Object.entries(plan.outreach) as [OutreachChannel, OutreachPlan["outreach"][OutreachChannel]][];

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h2 className="text-lg font-semibold text-white">ICP Snapshot</h2>
        <p className="mt-2 text-sm text-slate-200">{plan.personaSummary}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-medium text-white/80">Buyer Signals</h3>
            <ul className="mt-2 space-y-2 text-sm text-slate-200">
              {plan.buyerSignals.map((signal) => (
                <li key={signal} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-primary" />
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium text-white/80">Positioning</h3>
            <p className="mt-2 text-sm text-slate-200">{plan.offerPositioning}</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {channels.map(([channel, play]) => (
          <div
            key={channel}
            className="rounded-3xl border border-primary/30 bg-white/10 p-6 shadow-lg shadow-primary/10"
          >
            <header className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider text-primary/80">
                {channelLabels[channel]}
              </span>
              <p className="text-sm font-medium text-white">{play.headline}</p>
            </header>
            <p className="mt-3 text-sm text-slate-200">{play.angle}</p>
            <div className="mt-4 rounded-2xl bg-dark/60 p-4">
              <p className="text-sm font-semibold text-primary">{play.hook}</p>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {play.followUps.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-white/80" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h3 className="text-sm font-semibold text-white/80">Pipeline Targets</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-200">
          {plan.kpiChecklist.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <h3 className="mt-6 text-sm font-semibold text-white/80">Immediate Actions</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-200">
          {plan.nextSteps.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-white/80" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
