/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useMemo, useState } from "react";
import { ChannelToggle } from "@/components/ChannelToggle";
import { PlanView } from "@/components/PlanView";
import {
  type OutreachPlan,
  type OutreachChannel,
  type PersonaInput
} from "@/lib/strategies";

type TicketSize = PersonaInput["ticketSize"];
type SalesModel = PersonaInput["salesModel"];

const defaultPersona: PersonaInput = {
  vertical: "High-ticket fitness coaching brands",
  ticketSize: "high",
  salesModel: "calls",
  painfulProblem: "Struggling to convert Meta leads into booked calls",
  geography: "USA & Canada",
  channels: ["facebook", "instagram", "linkedin"]
};

export default function HomePage() {
  const [vertical, setVertical] = useState(defaultPersona.vertical);
  const [ticketSize, setTicketSize] = useState<TicketSize>(defaultPersona.ticketSize);
  const [salesModel, setSalesModel] = useState<SalesModel>(defaultPersona.salesModel);
  const [painfulProblem, setPainfulProblem] = useState(defaultPersona.painfulProblem);
  const [geography, setGeography] = useState(defaultPersona.geography);
  const [channels, setChannels] = useState<OutreachChannel[]>(defaultPersona.channels);

  const [plan, setPlan] = useState<OutreachPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const personaPayload = useMemo<PersonaInput>(
    () => ({
      vertical,
      ticketSize,
      salesModel,
      painfulProblem,
      geography,
      channels
    }),
    [channels, geography, painfulProblem, salesModel, ticketSize, vertical]
  );

  const toggleChannel = useCallback((channel: OutreachChannel) => {
    setChannels((prev) =>
      prev.includes(channel) ? prev.filter((item) => item !== channel) : [...prev, channel]
    );
  }, []);

  const resetToPreset = useCallback(() => {
    setVertical(defaultPersona.vertical);
    setTicketSize(defaultPersona.ticketSize);
    setSalesModel(defaultPersona.salesModel);
    setPainfulProblem(defaultPersona.painfulProblem);
    setGeography(defaultPersona.geography);
    setChannels(defaultPersona.channels);
    setPlan(null);
    setError(null);
  }, []);

  const submit = useCallback(
    async (input: PersonaInput) => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(input)
        });

        if (!response.ok) {
          const payload = (await response.json()) as { error?: string };
          throw new Error(payload.error ?? "Unable to generate plan");
        }

        const data = (await response.json()) as OutreachPlan;
        setPlan(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unexpected error");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 pb-24 pt-12">
      <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-dark to-slate-900 p-8 shadow-2xl shadow-primary/10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-primary/80">Agent Console</p>
            <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Meta Ads & GoHighLevel Growth Agent
            </h1>
            <p className="mt-4 max-w-xl text-sm text-slate-200">
              Build laser-focused buyer personas, channel angles, and DM scripts tailored for Facebook,
              Instagram, and LinkedIn — crafted specifically for Meta ads strategists and GoHighLevel power
              users who want to fill their pipeline with sales-qualified leads.
            </p>
          </div>
          <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border border-primary/40 bg-primary/20">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-transparent" />
            <span className="relative text-xs font-semibold uppercase tracking-widest text-white/80">
              AI Revenue Ops
            </span>
          </div>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
        <aside className="space-y-6">
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white/70">
              Ideal Client Blueprint
            </h2>
            <form
              className="mt-6 space-y-5"
              onSubmit={(event) => {
                event.preventDefault();
                void submit(personaPayload);
              }}
            >
              <label className="flex flex-col gap-2 text-sm text-white/80">
                Vertical or Niche
                <input
                  value={vertical}
                  onChange={(event) => setVertical(event.target.value)}
                  placeholder="ex: Dental clinics scaling paid ads"
                  className="rounded-2xl border border-white/10 bg-dark/60 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-primary focus:outline-none"
                  required
                />
              </label>

              <div className="text-sm text-white/80">
                Ticket Size
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(["low", "mid", "high"] as TicketSize[]).map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setTicketSize(size)}
                      className={`rounded-xl border px-3 py-2 capitalize transition ${
                        ticketSize === size
                          ? "border-primary bg-primary/20 text-white"
                          : "border-white/10 text-white/70 hover:border-primary/50 hover:text-white"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-sm text-white/80">
                Sales Motion
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(["calls", "dms", "funnels"] as SalesModel[]).map((model) => (
                    <button
                      key={model}
                      type="button"
                      onClick={() => setSalesModel(model)}
                      className={`rounded-xl border px-3 py-2 uppercase tracking-wide text-xs transition ${
                        salesModel === model
                          ? "border-primary bg-primary/20 text-white"
                          : "border-white/10 text-white/70 hover:border-primary/50 hover:text-white"
                      }`}
                    >
                      {model}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex flex-col gap-2 text-sm text-white/80">
                Core Pain Point
                <textarea
                  value={painfulProblem}
                  onChange={(event) => setPainfulProblem(event.target.value)}
                  placeholder="What are they stuck on right now?"
                  rows={3}
                  className="rounded-2xl border border-white/10 bg-dark/60 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm text-white/80">
                Geography
                <input
                  value={geography}
                  onChange={(event) => setGeography(event.target.value)}
                  placeholder="ex: USA, Canada, UK"
                  className="rounded-2xl border border-white/10 bg-dark/60 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-primary focus:outline-none"
                />
              </label>

              <div className="text-sm text-white/80">
                Outreach Channels
                <div className="mt-3 flex flex-wrap gap-2">
                  {(["facebook", "instagram", "linkedin"] as OutreachChannel[]).map((channel) => (
                    <ChannelToggle
                      key={channel}
                      channel={channel}
                      active={channels.includes(channel)}
                      onToggle={toggleChannel}
                    />
                  ))}
                </div>
              </div>

              {error ? <p className="text-sm text-rose-400">{error}</p> : null}

              <button
                type="submit"
                disabled={loading || channels.length === 0}
                className="w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary/90 disabled:bg-white/20 disabled:text-white/50"
              >
                {loading ? "Generating…" : "Generate Outreach Plan"}
              </button>
            </form>
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-200">
            <div className="flex items-center justify-between">
              <h3 className="text-xs uppercase tracking-[0.3em] text-white/60">Shortcuts</h3>
              <button
                type="button"
                onClick={resetToPreset}
                className="text-xs font-medium text-primary hover:text-primary/80"
              >
                Load Preset
              </button>
            </div>
            <ul className="mt-3 space-y-2">
              <li>• Import lead lists straight into GoHighLevel pipelines.</li>
              <li>• Spin up Meta ad sets aligned with each channel hook.</li>
              <li>• Track replies and appointments directly from this cockpit.</li>
            </ul>
          </section>
        </aside>

        <section className="min-h-[420px]">
          {plan ? (
            <PlanView plan={plan} />
          ) : (
            <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-dark/50 p-10 text-center text-slate-300">
              <img
                src="https://assets.vercel.com/image/upload/q_auto/front/assets/design/nextjs-dark"
                alt="Agent console illustration"
                className="mb-6 h-12 w-12 opacity-60"
              />
              <h2 className="text-lg font-semibold text-white">Your outreach map will appear here</h2>
              <p className="mt-3 max-w-md text-sm text-slate-300">
                Dial in the blueprint on the left and generate a channel-by-channel playbook covering hooks,
                follow-ups, KPIs, and next steps to win clients who need your Meta ads and GoHighLevel stack.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
