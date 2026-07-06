import { useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
  Rocket,
  Plug,
  Lock,
  Check,
  X,
} from "lucide-react";
import { LandingNav } from "../components/landing/nav";
import { FloatingPills } from "../components/landing/floating-pills";

const WORKFLOW_STEPS = [
  {
    key: "ingest",
    title: "Structure Your Critical Data",
    body: "Upload leases, rent rolls, loan docs, and property files. Strata automatically abstracts and structures the information with industry-leading precision, and maps it into a connected property-level graph, so your team has a data foundation you can trust.",
  },
  {
    key: "orchestrate",
    title: "Automate the Busywork Across Your Portfolio",
    body: "From critical-date tracking and rent roll reconciliation to clause-level risk checks, Strata handles the repetitive operational lift so your team can focus on tenants, deals, and growth.",
  },
  {
    key: "optimize",
    title: "Decide With Full Context",
    body: "Strata doesn't just read documents — it connects data across your files and operations to reconcile conflicts and surface insights proactively that your team would never find manually.",
  },
];

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Identify Risk Sooner",
    body: "Risk compounds fast across your portfolio. Strata surfaces it early.",
  },
  {
    icon: Zap,
    title: "Eliminate Manual Busywork",
    body: "Automate repetitive work and scale operations without scaling your headcount.",
  },
  {
    icon: Layers,
    title: "Decisions With the Full Picture",
    body: "Turn scattered data into actionable insights with AI-powered analysis.",
  },
  {
    icon: Rocket,
    title: "Up and Running in Days",
    body: "No long implementations required. Get started in days, not quarters.",
  },
  {
    icon: Plug,
    title: "Seamless Integration",
    body: "Your data lives across systems. Strata connects it.",
  },
  {
    icon: Lock,
    title: "Enterprise-Grade Security",
    body: "Protect sensitive data with encrypted, compliant, and secure AI operations.",
  },
];

const AUDIENCES = [
  {
    key: "pm",
    label: "Property Management",
    title: "Portfolio-Wide Visibility, Without the Spreadsheets",
    body: "Search every clause across every lease in your portfolio instantly. Track critical dates automatically. Reconcile rent rolls in minutes instead of days.",
  },
  {
    key: "leasing",
    label: "Leasing & Asset Management",
    title: "Surface Risk Before It Costs You",
    body: "Strata flags co-tenancy exposure, termination rights, and rent escalation risk the moment a lease is uploaded — so nothing slips through at renewal or disposition.",
  },
  {
    key: "brokers",
    label: "Tenant Rep & Leasing Brokers",
    title: "Compare LOIs and Leases in Minutes",
    body: "Run side-by-side lease and LOI comparisons for clients, with plain-English summaries of the terms that matter most.",
  },
  {
    key: "ops",
    label: "Owners & Operators",
    title: "White-Label Reports Your Investors Will Actually Read",
    body: "Generate branded, portfolio-wide owner reports directly from structured lease data — no manual assembly required.",
  },
];

const COMPARISON = {
  general: [
    "Limited CRE context",
    "Inconsistent data accuracy",
    "Requires expert prompting and manual execution",
    "Limited to one model, one interface",
  ],
  strata: [
    "Trained on CRE-specific lease language",
    "Complete context means accurate and reliable",
    "One click, pre-packaged workflows",
    "Purpose-built for small-to-mid property teams",
  ],
};

const TESTIMONIALS = [
  {
    quote:
      "Honestly, the speed to value surprised us. We uploaded our portfolio and started getting usable intelligence almost immediately — it changed how fast our team operates.",
    name: "Danielle Ruiz",
    role: "Director of Asset Management",
    stat: "100+",
    statLabel: "Hours Saved in First 30 Days",
  },
  {
    quote:
      "We weren't looking to grow headcount — we needed to scale output. Strata has helped our existing team operate at a much higher level without adding more people.",
    name: "Marcus Feld",
    role: "Managing Partner",
    stat: "5X",
    statLabel: "Existing Team Productivity",
  },
];

export default function Index() {
  const [activeAudience, setActiveAudience] = useState(AUDIENCES[0].key);
  const audience = AUDIENCES.find((a) => a.key === activeAudience)!;

  return (
    <div className="font-body min-h-screen bg-[#0a1015] text-white">
      <LandingNav />

      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-32 pt-44 md:px-10 md:pt-52">
        <FloatingPills />
        <div className="relative z-10 mx-auto max-w-4xl text-center animate-fade-up">
          <p className="mb-6 text-xs uppercase tracking-[0.25em] text-[#6c6d80]">
            Introducing Strata
          </p>
          <h1 className="font-display text-4xl leading-[1.1] tracking-tight text-white sm:text-5xl md:text-7xl">
            Commercial Real Estate,
            <br />
            Without the Blind Spots.
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-base text-[#cecfd0] md:text-lg">
            Strata connects your legal, financial, physical, and operational lease data
            into one AI-powered platform — so small and mid-size property teams can make
            faster, smarter portfolio decisions.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
            >
              Talk to us
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <Link to="/app">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5 cursor-pointer">
                See the product
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* TRUSTED BY */}
      <section className="border-y border-white/5 bg-black/40 px-6 py-10 md:px-10">
        <div className="mx-auto max-w-[1200px] text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[#6c6d80]">
            Trusted by the bold who build
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="px-6 py-32 md:px-10">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#6c6d80]">How it works</p>
          <h2 className="font-display max-w-2xl text-3xl leading-tight text-white md:text-5xl">
            Your Portfolio Data. Put to Work.
          </h2>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {WORKFLOW_STEPS.map((step, idx) => (
              <div
                key={step.key}
                className="rounded-2xl border border-[#232b32] bg-[#12181d] p-8 transition-colors hover:bg-[#1a2128]"
              >
                <span className="text-xs uppercase tracking-[0.2em] text-[#6c6d80]">
                  0{idx + 1} · {step.key}
                </span>
                <h3 className="mt-4 text-xl font-medium text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#cecfd0]">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="px-6 py-32 md:px-10 bg-black/30 border-y border-white/5">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#6c6d80]">Benefits</p>
          <h2 className="font-display max-w-2xl text-3xl leading-tight text-white md:text-5xl">
            Real Estate is About People. Not Paperwork.
          </h2>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-[#232b32] bg-[#12181d] p-7"
              >
                <b.icon className="size-6 text-[#3b6cf6]" />
                <h3 className="mt-5 text-lg font-medium text-white">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#cecfd0]">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section id="who-we-serve" className="px-6 py-32 md:px-10">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#6c6d80]">Who we serve</p>
          <h2 className="font-display max-w-2xl text-3xl leading-tight text-white md:text-5xl">
            Workflows for the Entire Firm.
          </h2>

          <div className="mt-12 flex flex-wrap gap-3">
            {AUDIENCES.map((a) => (
              <button
                key={a.key}
                onClick={() => setActiveAudience(a.key)}
                className={`rounded-full border px-5 py-2 text-sm transition-colors ${
                  activeAudience === a.key
                    ? "border-white bg-white text-black"
                    : "border-[#232b32] bg-[#12181d] text-[#cecfd0] hover:bg-[#1a2128]"
                }`}
              >
                {a.label}
              </button>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[#232b32] bg-[#12181d] p-10">
            <h3 className="font-display text-2xl text-white md:text-3xl">{audience.title}</h3>
            <p className="mt-4 max-w-2xl text-[#cecfd0]">{audience.body}</p>
            <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white hover:underline">
              Talk to us <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="why-us" className="px-6 py-32 md:px-10 bg-black/30 border-y border-white/5">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#6c6d80]">Why us</p>
          <h2 className="font-display max-w-2xl text-3xl leading-tight text-white md:text-5xl">
            Why Choose Strata
          </h2>
          <p className="mt-4 max-w-xl text-[#cecfd0]">
            Stop relying on general AI solutions alone. Context is critical.
          </p>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#232b32] bg-[#12181d] p-8">
              <h3 className="text-sm font-medium uppercase tracking-wide text-[#6c6d80]">
                General AI Tools (alone)
              </h3>
              <ul className="mt-6 space-y-4">
                {COMPARISON.general.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#cecfd0]">
                    <X className="mt-0.5 size-4 shrink-0 text-[#6c6d80]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[#3b6cf6]/30 bg-[#0f1a2e] p-8">
              <h3 className="text-sm font-medium uppercase tracking-wide text-[#3b6cf6]">
                Strata
              </h3>
              <ul className="mt-6 space-y-4">
                {COMPARISON.strata.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#3b6cf6]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-6 py-32 md:px-10">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#6c6d80]">Testimonials</p>
          <h2 className="font-display max-w-2xl text-3xl leading-tight text-white md:text-5xl">
            Real results. Real teams. Powered by Strata.
          </h2>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-2xl border border-[#232b32] bg-[#12181d] p-8">
                <p className="text-lg leading-relaxed text-white">“{t.quote}”</p>
                <div className="mt-6 flex items-center justify-between border-t border-[#232b32] pt-6">
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-[#6c6d80]">{t.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-3xl text-[#3b6cf6]">{t.stat}</p>
                    <p className="text-xs text-[#6c6d80]">{t.statLabel}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="px-6 py-32 md:px-10">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#232b32] bg-gradient-to-b from-[#12181d] to-black p-14 text-center">
          <h2 className="font-display text-3xl text-white md:text-5xl">Ready to make your mark?</h2>
          <p className="mx-auto mt-5 max-w-lg text-[#cecfd0]">
            See how Strata can streamline your work, accelerate decision-making, and give your team
            instant access to critical deal and asset data.
          </p>
          <Link to="/app">
            <span className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.03]">
              Talk to us <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 px-6 py-10 md:px-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 text-xs text-[#6c6d80] md:flex-row">
          <span className="font-display text-white">Strata</span>
          <span>Strata 2026. All Rights Reserved.</span>
        </div>
      </footer>
    </div>
  );
}
