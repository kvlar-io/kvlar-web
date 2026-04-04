import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing — SHIELD & RADAR Plans",
  description:
    "Transparent pricing for Kvlar SHIELD and RADAR. Start free, upgrade when you need it. Bundle SHIELD + RADAR for up to 20% savings.",
};

const shieldTiers = [
  {
    name: "Community",
    price: "Free",
    period: "",
    description: "For individuals exploring agent security.",
    cta: "Start Free",
    ctaHref: "https://github.com/kvlar-io/kvlar",
    ctaStyle: "border border-border hover:border-text",
    highlight: false,
    features: [
      { label: "Agents", value: "3" },
      { label: "Actions / month", value: "10K" },
      { label: "Team members", value: "1" },
      { label: "Policies", value: "5" },
      { label: "Audit retention", value: "7 days" },
      { label: "Support", value: "Community" },
    ],
  },
  {
    name: "Pro",
    price: "$49",
    period: "/mo",
    description: "For developers shipping agents in production.",
    cta: "Get Started",
    ctaHref: "https://buy.stripe.com/test_8x2aEY5TwgQl1ag4dE4gg00",
    ctaStyle: "border border-border hover:border-text",
    highlight: false,
    features: [
      { label: "Agents", value: "10" },
      { label: "Actions / month", value: "100K" },
      { label: "Team members", value: "3" },
      { label: "Policies", value: "25" },
      { label: "Audit retention", value: "30 days" },
      { label: "Support", value: "Email" },
    ],
  },
  {
    name: "Team",
    price: "$199",
    period: "/mo",
    description: "For teams that need control, compliance, and visibility.",
    cta: "Get Started",
    ctaHref: "https://buy.stripe.com/test_14A3cw3Lo8jP1agfWm4gg01",
    ctaStyle: "bg-[#22d3ee] text-black hover:bg-[#06b6d4]",
    highlight: true,
    features: [
      { label: "Agents", value: "50" },
      { label: "Actions / month", value: "1M" },
      { label: "Team members", value: "10" },
      { label: "Policies", value: "Unlimited" },
      { label: "Audit retention", value: "90 days" },
      { label: "RBAC", value: "Included" },
      { label: "SIEM export", value: "Included" },
      { label: "SLA", value: "99.9%" },
      { label: "Support", value: "Priority" },
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organizations with advanced security requirements.",
    cta: "Contact Sales",
    ctaHref: "mailto:sales@kvlar.io?subject=SHIELD%20Enterprise",
    ctaStyle: "border border-border hover:border-text",
    highlight: false,
    features: [
      { label: "Agents", value: "Unlimited" },
      { label: "Actions / month", value: "Unlimited" },
      { label: "Team members", value: "Unlimited" },
      { label: "Policies", value: "Unlimited" },
      { label: "Audit retention", value: "1 year+" },
      { label: "RBAC", value: "Advanced" },
      { label: "SIEM export", value: "Custom" },
      { label: "SSO / SAML", value: "Included" },
      { label: "SLA", value: "99.99%" },
      { label: "Support", value: "Dedicated" },
    ],
  },
];

const radarTiers = [
  {
    name: "Community",
    price: "Free",
    period: "",
    description: "For individuals exploring agent observability.",
    cta: "Start Free",
    ctaHref: "https://github.com/kvlar-io/kvlar",
    ctaStyle: "border border-border hover:border-text",
    highlight: false,
    features: [
      { label: "Agents", value: "3" },
      { label: "Events / month", value: "10K" },
      { label: "Data retention", value: "7 days" },
      { label: "Dashboards", value: "Basic" },
      { label: "Anomaly detection", value: "\u2014" },
      { label: "Alerts", value: "Email" },
    ],
  },
  {
    name: "Pro",
    price: "$59",
    period: "/mo",
    description: "For teams shipping agents with observability built in.",
    cta: "Get Started",
    ctaHref: "https://buy.stripe.com/test_fZucN63LoarXaKQ5hI4gg02",
    ctaStyle: "border border-border hover:border-text",
    highlight: false,
    features: [
      { label: "Agents", value: "10" },
      { label: "Events / month", value: "100K" },
      { label: "Data retention", value: "30 days" },
      { label: "Dashboards", value: "Full" },
      { label: "Anomaly detection", value: "Statistical" },
      { label: "Alerts", value: "Email + Slack" },
      { label: "Investigations", value: "Basic" },
    ],
  },
  {
    name: "Team",
    price: "$249",
    period: "/mo",
    description: "For security teams that need detection, investigation, and SIEM integration.",
    cta: "Get Started",
    ctaHref: "https://buy.stripe.com/test_3cIaEY0zc1VraKQ25w4gg03",
    ctaStyle: "bg-[#22d3ee] text-black hover:bg-[#06b6d4]",
    highlight: true,
    features: [
      { label: "Agents", value: "50" },
      { label: "Events / month", value: "1M" },
      { label: "Data retention", value: "90 days" },
      { label: "Dashboards", value: "Custom" },
      { label: "Anomaly detection", value: "ML-based" },
      { label: "Alerts", value: "All channels" },
      { label: "Investigations", value: "Full" },
      { label: "SIEM export", value: "Splunk, Datadog, Elastic" },
      { label: "Support", value: "Priority (8h)" },
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organizations with advanced detection and compliance needs.",
    cta: "Contact Sales",
    ctaHref: "mailto:sales@kvlar.io?subject=RADAR%20Enterprise",
    ctaStyle: "border border-border hover:border-text",
    highlight: false,
    features: [
      { label: "Agents", value: "Unlimited" },
      { label: "Events / month", value: "Unlimited" },
      { label: "Data retention", value: "1 year+" },
      { label: "Dashboards", value: "White-label" },
      { label: "Anomaly detection", value: "Custom models" },
      { label: "Alerts", value: "All + custom" },
      { label: "Investigations", value: "Full + playbooks" },
      { label: "SIEM export", value: "All + custom formats" },
      { label: "SSO / SAML", value: "Included" },
      { label: "SLA", value: "99.99%" },
      { label: "Compliance reports", value: "Included" },
    ],
  },
];

const bundles = [
  {
    name: "Pro Bundle",
    price: "$89",
    period: "/mo",
    saving: "Save $19/mo",
    savingDetail: "vs. $49 + $59 separately",
    description:
      "SHIELD Pro + RADAR Pro. Full coverage for developers shipping agents with security and observability.",
    includes: ["SHIELD Pro — policy enforcement, 100K actions/mo", "RADAR Pro — observability, 100K events/mo, anomaly detection"],
    cta: "Get Pro Bundle",
    ctaHref: "mailto:sales@kvlar.io?subject=Pro%20Bundle",
    highlight: false,
  },
  {
    name: "Team Bundle",
    price: "$399",
    period: "/mo",
    saving: "Save $49/mo",
    savingDetail: "vs. $199 + $249 separately",
    description:
      "SHIELD Team + RADAR Team. The complete security stack for teams — enforcement, visibility, and compliance in one.",
    includes: [
      "SHIELD Team — unlimited policies, RBAC, SIEM export, 99.9% SLA",
      "RADAR Team — ML anomaly detection, investigations, all alert channels",
    ],
    cta: "Get Team Bundle",
    ctaHref: "mailto:sales@kvlar.io?subject=Team%20Bundle",
    highlight: true,
  },
];

function TierCard({
  tier,
}: {
  tier: (typeof shieldTiers)[number];
}) {
  return (
    <div
      className={`flex flex-col rounded-lg border p-6 ${
        tier.highlight
          ? "border-[#22d3ee]/50 bg-[#22d3ee]/5"
          : "border-border bg-surface"
      }`}
    >
      {tier.highlight && (
        <div className="mb-4 inline-flex w-fit rounded-full bg-[#22d3ee]/20 px-3 py-0.5 text-xs font-mono text-[#22d3ee]">
          Most Popular
        </div>
      )}
      <h3 className="font-mono text-sm uppercase tracking-wider text-text-muted">
        {tier.name}
      </h3>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-3xl font-bold text-text">{tier.price}</span>
        {tier.period && (
          <span className="text-sm text-text-muted">{tier.period}</span>
        )}
      </div>
      <p className="mt-2 text-sm text-text-muted">{tier.description}</p>
      <ul className="mt-4 flex-1 space-y-2">
        {tier.features.map((f) => (
          <li key={f.label} className="flex items-center justify-between text-sm">
            <span className="text-text-muted">{f.label}</span>
            <span className="font-mono text-text">{f.value}</span>
          </li>
        ))}
      </ul>
      <a
        href={tier.ctaHref}
        className={`mt-6 inline-flex h-9 items-center justify-center rounded px-4 font-mono text-xs uppercase tracking-wider transition-colors ${tier.ctaStyle}`}
      >
        {tier.cta}
      </a>
    </div>
  );
}

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background text-text">
      {/* Hero */}
      <section className="border-b border-border py-20 text-center">
        <div className="mx-auto max-w-3xl px-8">
          <p className="font-mono text-xs uppercase tracking-wider text-[#22d3ee]">
            Pricing
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Simple, transparent pricing
          </h1>
          <p className="mt-4 text-lg text-text-muted">
            Start free. Upgrade when you need it. Bundle SHIELD + RADAR for up
            to 20% savings.
          </p>
        </div>
      </section>

      {/* SHIELD Section */}
      <section className="border-b border-border py-20">
        <div className="mx-auto max-w-7xl px-8">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#22d3ee]">
                SHIELD
              </p>
              <h2 className="mt-2 text-2xl font-bold text-text">
                Policy enforcement &amp; access control
              </h2>
              <p className="mt-2 text-text-muted">
                Evaluate every agent tool call against your security policies in
                real time.
              </p>
            </div>
            <Link
              href="/shield"
              className="hidden font-mono text-xs uppercase tracking-wider text-[#22d3ee] hover:text-text transition-colors sm:block"
            >
              Learn more about SHIELD &rarr;
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {shieldTiers.map((tier) => (
              <TierCard key={tier.name} tier={tier} />
            ))}
          </div>
        </div>
      </section>

      {/* RADAR Section */}
      <section className="border-b border-border py-20">
        <div className="mx-auto max-w-7xl px-8">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#22d3ee]">
                RADAR
              </p>
              <h2 className="mt-2 text-2xl font-bold text-text">
                Observability &amp; anomaly detection
              </h2>
              <p className="mt-2 text-text-muted">
                Stream every agent event into a real-time detection and
                investigation platform.
              </p>
            </div>
            <Link
              href="/radar"
              className="hidden font-mono text-xs uppercase tracking-wider text-[#22d3ee] hover:text-text transition-colors sm:block"
            >
              Learn more about RADAR &rarr;
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {radarTiers.map((tier) => (
              <TierCard key={tier.name} tier={tier} />
            ))}
          </div>
        </div>
      </section>

      {/* Bundle Section */}
      <section className="border-b border-border py-20">
        <div className="mx-auto max-w-7xl px-8">
          <div className="mb-12 text-center">
            <p className="font-mono text-xs uppercase tracking-wider text-[#22d3ee]">
              Bundles
            </p>
            <h2 className="mt-2 text-2xl font-bold text-text">
              SHIELD + RADAR together
            </h2>
            <p className="mt-2 text-text-muted">
              Get enforcement and observability in one package at a discounted
              rate.
            </p>
          </div>
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
            {bundles.map((bundle) => (
              <div
                key={bundle.name}
                className={`flex flex-col rounded-lg border p-8 ${
                  bundle.highlight
                    ? "border-[#22d3ee]/50 bg-[#22d3ee]/5"
                    : "border-border bg-surface"
                }`}
              >
                {bundle.highlight && (
                  <div className="mb-4 inline-flex w-fit rounded-full bg-[#22d3ee]/20 px-3 py-0.5 text-xs font-mono text-[#22d3ee]">
                    Best Value
                  </div>
                )}
                <h3 className="font-mono text-sm uppercase tracking-wider text-text-muted">
                  {bundle.name}
                </h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-text">
                    {bundle.price}
                  </span>
                  <span className="text-sm text-text-muted">{bundle.period}</span>
                  <span className="ml-auto rounded-full bg-green-900/30 px-3 py-0.5 text-xs font-mono text-green-400">
                    {bundle.saving}
                  </span>
                </div>
                <p className="mt-1 text-xs text-text-muted">{bundle.savingDetail}</p>
                <p className="mt-3 text-sm text-text-muted">{bundle.description}</p>
                <ul className="mt-4 flex-1 space-y-2">
                  {bundle.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-text-muted">
                      <span className="mt-0.5 text-[#22d3ee]">&#10003;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={bundle.ctaHref}
                  className={`mt-6 inline-flex h-10 items-center justify-center rounded px-6 font-mono text-xs uppercase tracking-wider transition-colors ${
                    bundle.highlight
                      ? "bg-[#22d3ee] text-black hover:bg-[#06b6d4]"
                      : "border border-border hover:border-text"
                  }`}
                >
                  {bundle.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ / Footer CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-8 text-center">
          <h2 className="text-2xl font-bold text-text">Questions?</h2>
          <p className="mt-4 text-text-muted">
            All plans include a 14-day free trial on paid tiers. No credit card
            required for Community. Enterprise pricing includes custom SLAs,
            dedicated support, and volume discounts.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="mailto:sales@kvlar.io"
              className="inline-flex h-10 items-center rounded border border-border px-6 font-mono text-xs uppercase tracking-wider transition-colors hover:border-text"
            >
              Contact Sales
            </a>
            <Link
              href="/docs"
              className="inline-flex h-10 items-center rounded px-6 font-mono text-xs uppercase tracking-wider text-text-muted transition-colors hover:text-text"
            >
              Read the Docs &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
