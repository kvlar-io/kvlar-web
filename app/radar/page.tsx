import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "RADAR — Agent Observability & Anomaly Detection",
  description:
    "Kvlar RADAR: real-time observability, behavioral anomaly detection, investigation workflows, and SIEM integration for AI agents.",
};

const tiers = [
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
      { label: "Agents", value: "1" },
      { label: "Events / month", value: "10K" },
      { label: "Data retention", value: "7 days" },
      { label: "Dashboards", value: "Basic" },
      { label: "Anomaly detection", value: "\u2014" },
      { label: "Alerts", value: "Email" },
    ],
  },
  {
    name: "Pro",
    price: "$39",
    period: "/mo",
    description: "For teams shipping agents with observability built in.",
    cta: "Get Started",
    ctaHref: "https://buy.stripe.com/test_fZucN63LoarXaKQ5hI4gg02",
    ctaStyle: "border border-border hover:border-text",
    highlight: false,
    features: [
      { label: "Agents", value: "5" },
      { label: "Events / month", value: "500K" },
      { label: "Data retention", value: "90 days" },
      { label: "Dashboards", value: "Full" },
      { label: "Anomaly detection", value: "Statistical" },
      { label: "Alerts", value: "Email + Slack" },
      { label: "Investigations", value: "Basic" },
    ],
  },
  {
    name: "Team",
    price: "$149",
    period: "/mo",
    description: "For security teams that need detection, investigation, and SIEM integration.",
    cta: "Get Started",
    ctaHref: "https://buy.stripe.com/test_3cIaEY0zc1VraKQ25w4gg03",
    ctaStyle: "bg-accent text-background hover:bg-text",
    highlight: true,
    features: [
      { label: "Agents", value: "25" },
      { label: "Events / month", value: "5M" },
      { label: "Data retention", value: "1 year" },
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
      { label: "Data retention", value: "Unlimited" },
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

const comparisonFeatures = [
  {
    category: "Usage",
    features: [
      { name: "Agents", community: "1", pro: "5", team: "25", enterprise: "Unlimited" },
      { name: "Events / month", community: "10K", pro: "500K", team: "5M", enterprise: "Unlimited" },
      { name: "Data retention", community: "7 days", pro: "90 days", team: "1 year", enterprise: "Unlimited" },
    ],
  },
  {
    category: "Observability",
    features: [
      { name: "Event ingestion API", community: true, pro: true, team: true, enterprise: true },
      { name: "Real-time dashboards", community: false, pro: true, team: true, enterprise: true },
      { name: "Custom dashboards", community: false, pro: false, team: true, enterprise: true },
      { name: "Agent behavioral baselines", community: false, pro: true, team: true, enterprise: true },
      { name: "Event volume charts", community: true, pro: true, team: true, enterprise: true },
    ],
  },
  {
    category: "Detection & Response",
    features: [
      { name: "Statistical anomaly detection", community: false, pro: true, team: true, enterprise: true },
      { name: "ML anomaly detection", community: false, pro: false, team: true, enterprise: true },
      { name: "Custom anomaly models", community: false, pro: false, team: false, enterprise: true },
      { name: "Investigation workflows", community: false, pro: true, team: true, enterprise: true },
      { name: "Investigation playbooks", community: false, pro: false, team: false, enterprise: true },
      { name: "Cross-agent correlation", community: false, pro: false, team: true, enterprise: true },
    ],
  },
  {
    category: "Integrations & Alerting",
    features: [
      { name: "Email alerts", community: true, pro: true, team: true, enterprise: true },
      { name: "Slack alerts", community: false, pro: true, team: true, enterprise: true },
      { name: "PagerDuty / webhook alerts", community: false, pro: false, team: true, enterprise: true },
      { name: "Splunk export", community: false, pro: false, team: true, enterprise: true },
      { name: "Datadog export", community: false, pro: false, team: true, enterprise: true },
      { name: "Elastic export", community: false, pro: false, team: true, enterprise: true },
      { name: "Custom SIEM format", community: false, pro: false, team: false, enterprise: true },
    ],
  },
  {
    category: "Support & Compliance",
    features: [
      { name: "Community support", community: true, pro: true, team: true, enterprise: true },
      { name: "Email support", community: false, pro: true, team: true, enterprise: true },
      { name: "Priority support", community: false, pro: false, team: true, enterprise: true },
      { name: "Dedicated support", community: false, pro: false, team: false, enterprise: true },
      { name: "SLA", community: "\u2014", pro: "\u2014", team: "99.9%", enterprise: "99.99%" },
      { name: "Compliance reports", community: false, pro: false, team: false, enterprise: true },
      { name: "SSO / SAML", community: false, pro: false, team: false, enterprise: true },
    ],
  },
];

function CheckIcon() {
  return (
    <svg className="h-4 w-4 text-accent" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 8.5l3.5 3.5 6.5-7" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg className="h-4 w-4 text-text-muted/40" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

function CellValue({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? <CheckIcon /> : <CrossIcon />;
  }
  return <span className="text-sm text-text-muted">{value}</span>;
}

export default function RadarPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -right-40 top-0 h-full w-[60%] skew-x-[-6deg] bg-surface/50" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-accent/60 via-accent/20 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-8 py-28 lg:py-36">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Kvlar RADAR
          </p>
          <h1 className="mb-6 text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[0.95] tracking-tighter">
            Agent
            <br />
            <span className="text-accent">observability.</span>
          </h1>
          <p className="mb-10 max-w-xl text-lg leading-relaxed text-text-muted">
            Real-time observability and anomaly detection for AI agents. Know
            what your agents are doing, detect abnormal behavior, investigate
            incidents, and export to your SIEM. The agent security analytics
            layer.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://radar-gamma-hazel.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center gap-3 bg-accent px-6 font-mono text-sm font-medium text-background transition-all hover:bg-text"
            >
              Try RADAR free
              <span className="transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </a>
            <Link
              href="/docs"
              className="inline-flex h-12 items-center border border-border px-6 font-mono text-sm font-medium text-text transition-all hover:border-text"
            >
              Documentation
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="border-t border-border px-8 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-accent">
              Pricing
            </p>
            <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl">
              Pick your plan.
            </h2>
          </div>

          <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative flex flex-col bg-background p-8 ${
                  tier.highlight ? "ring-1 ring-accent/40" : ""
                }`}
              >
                {tier.highlight && (
                  <div className="absolute -top-px left-0 right-0 h-px bg-accent" />
                )}

                <div className="mb-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    {tier.name}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-4xl font-bold tracking-tight">
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className="text-sm text-text-muted">
                        {tier.period}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-text-muted">
                    {tier.description}
                  </p>
                </div>

                <ul className="mb-8 flex-1 space-y-3">
                  {tier.features.map((feature) => (
                    <li
                      key={feature.label}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-text-muted">{feature.label}</span>
                      <span className="font-mono text-xs text-text">
                        {feature.value}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={tier.ctaHref}
                  className={`inline-flex h-10 items-center justify-center font-mono text-sm font-medium transition-all ${tier.ctaStyle}`}
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>

          {/* Bundle pricing */}
          <div className="mt-12 rounded-lg border border-accent/20 bg-accent/5 p-8">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent mb-2">
              Bundle &amp; Save — SHIELD + RADAR
            </h3>
            <p className="text-sm text-text-muted mb-6">
              Get both products at a discount. SHIELD enforces policies; RADAR observes everything.
            </p>
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="flex flex-col">
                <p className="text-sm text-text-muted">Pro Bundle</p>
                <p className="text-2xl font-bold font-mono">$79<span className="text-sm text-text-muted font-normal">/mo</span></p>
                <p className="text-xs text-accent mb-3">Save $9/mo vs. separate plans</p>
                <a
                  href="mailto:sales@kvlar.io?subject=SHIELD%20%2B%20RADAR%20Pro%20Bundle"
                  className="inline-flex h-8 items-center justify-center border border-border px-4 font-mono text-xs font-medium text-text transition-all hover:border-text"
                >
                  Get bundle
                </a>
              </div>
              <div className="flex flex-col">
                <p className="text-sm text-text-muted">Team Bundle</p>
                <p className="text-2xl font-bold font-mono">$299<span className="text-sm text-text-muted font-normal">/mo</span></p>
                <p className="text-xs text-accent mb-3">Save $49/mo vs. separate plans</p>
                <a
                  href="mailto:sales@kvlar.io?subject=SHIELD%20%2B%20RADAR%20Team%20Bundle"
                  className="inline-flex h-8 items-center justify-center border border-border px-4 font-mono text-xs font-medium text-text transition-all hover:border-text"
                >
                  Get bundle
                </a>
              </div>
              <div className="flex flex-col">
                <p className="text-sm text-text-muted">Enterprise Bundle</p>
                <p className="text-2xl font-bold font-mono">Custom</p>
                <p className="text-xs text-text-muted mb-3">Volume discount for full platform</p>
                <a
                  href="mailto:sales@kvlar.io?subject=SHIELD%20%2B%20RADAR%20Enterprise%20Bundle"
                  className="inline-flex h-8 items-center justify-center border border-border px-4 font-mono text-xs font-medium text-text transition-all hover:border-text"
                >
                  Contact sales
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What RADAR does */}
      <section className="border-t border-border px-8 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-accent">
                Capabilities
              </p>
              <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl">
                What RADAR
                <br />
                sees.
              </h2>
            </div>
            <div className="flex items-end">
              <p className="max-w-xl text-lg leading-relaxed text-text-muted">
                SHIELD enforces policies. RADAR observes everything else.
                Behavioral baselines, anomaly detection, investigation workflows,
                and SIEM integration for the security team that needs to know
                what agents are actually doing.
              </p>
            </div>
          </div>

          <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Behavioral baselines",
                desc: "RADAR builds per-agent behavioral profiles from historical data. Tool usage frequency, resource patterns, timing distributions, and denial rates.",
              },
              {
                title: "Anomaly detection",
                desc: "Statistical and ML-based detection of behavioral deviations. Spikes, drifts, new resources, unusual timing, and denial surges — with confidence scores.",
              },
              {
                title: "Investigation workflows",
                desc: "When anomalies fire, security teams need investigation tools. Timelines, related events, root cause analysis, and remediation tracking.",
              },
              {
                title: "SIEM integration",
                desc: "Export agent security events to Splunk, Datadog, Elastic, or any webhook. CEF, JSON, and syslog formats supported.",
              },
              {
                title: "Real-time dashboards",
                desc: "Event volume charts, anomaly heatmaps, agent activity streams, and denial rate trends. Live view of your entire agent fleet.",
              },
              {
                title: "Alert routing",
                desc: "Route high-confidence anomalies to Slack, PagerDuty, email, or webhook. Configurable severity thresholds and cooldown periods.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-background p-8">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature comparison table */}
      <section className="border-t border-border px-8 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-accent">
              Comparison
            </p>
            <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl">
              Full feature
              <br />
              breakdown.
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-4 pr-4 text-left text-sm font-semibold text-text">Feature</th>
                  <th className="px-4 py-4 text-center font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">Community</th>
                  <th className="px-4 py-4 text-center font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">Pro</th>
                  <th className="px-4 py-4 text-center font-mono text-xs font-semibold uppercase tracking-wider text-accent">Team</th>
                  <th className="px-4 py-4 text-center font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((section) => (
                  <Fragment key={section.category}>
                    <tr>
                      <td colSpan={5} className="pb-2 pt-8 text-xs font-semibold uppercase tracking-wider text-accent">
                        {section.category}
                      </td>
                    </tr>
                    {section.features.map((feature) => (
                      <tr key={feature.name} className="border-b border-border/50 transition-colors hover:bg-surface/30">
                        <td className="py-3 pr-4 text-sm text-text">{feature.name}</td>
                        <td className="px-4 py-3 text-center"><div className="flex items-center justify-center"><CellValue value={feature.community} /></div></td>
                        <td className="px-4 py-3 text-center"><div className="flex items-center justify-center"><CellValue value={feature.pro} /></div></td>
                        <td className="px-4 py-3 text-center"><div className="flex items-center justify-center"><CellValue value={feature.team} /></div></td>
                        <td className="px-4 py-3 text-center"><div className="flex items-center justify-center"><CellValue value={feature.enterprise} /></div></td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-border px-8 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-accent">FAQ</p>
            <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl">Common<br />questions.</h2>
          </div>

          <div className="space-y-px">
            {[
              {
                q: "How does RADAR relate to SHIELD?",
                a: "SHIELD is about control \u2014 policies, enforcement, and governance. RADAR is about visibility \u2014 observability, anomaly detection, and investigation. They share the same event data and are designed to work together, with bundle pricing for organizations that need both.",
              },
              {
                q: "What events does RADAR ingest?",
                a: "RADAR ingests audit events from the Kvlar SDK proxy and SHIELD. Every tool call, policy decision, and resource access is captured with full context: agent ID, action, resource, outcome, parameters, timing, and environment.",
              },
              {
                q: "How does anomaly detection work?",
                a: "RADAR builds behavioral baselines per agent from 7+ days of historical data. It tracks tool usage frequency, resource access patterns, timing distributions, and denial rates. When current behavior deviates significantly from the baseline, an anomaly is flagged with a confidence score.",
              },
              {
                q: "Can I use RADAR without SHIELD?",
                a: "Yes. RADAR ingests events directly from the Kvlar SDK proxy via API. SHIELD is not required. However, organizations using both get a unified control-and-observe platform with bundle pricing.",
              },
              {
                q: "Which SIEMs are supported?",
                a: "Team and Enterprise plans support export to Splunk (via HEC), Datadog (via API), and Elasticsearch (via bulk API). Webhook and syslog export are also available for any custom endpoint.",
              },
              {
                q: "What happens if I exceed my event limit?",
                a: "Events above your plan limit are queued. You'll get a notification and a 7-day grace period to upgrade. No data is lost during the grace period.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="grid grid-cols-1 gap-4 border-b border-border py-6 sm:grid-cols-[1fr_2fr] sm:items-start sm:px-4"
              >
                <h3 className="text-sm font-semibold">{item.q}</h3>
                <p className="text-sm leading-relaxed text-text-muted">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative border-t border-border">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(34,211,238,0.03)_0%,transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl px-8 py-28">
          <div className="max-w-2xl">
            <h2 className="mb-6 text-4xl font-bold tracking-tighter sm:text-5xl">
              See what your agents
              <br />
              are really doing.
            </h2>
            <p className="mb-10 text-lg text-text-muted">
              Start with the free Community tier. Get full observability with Pro.
              Add ML detection and SIEM integration with Team.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://github.com/kvlar-io/kvlar"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-3 bg-accent px-6 font-mono text-sm font-medium text-background transition-all hover:bg-text"
              >
                Start free
                <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
              </a>
              <a
                href="mailto:sales@kvlar.io?subject=RADAR%20Enterprise"
                className="inline-flex h-12 items-center border border-border px-6 font-mono text-sm font-medium text-text transition-all hover:border-text"
              >
                Contact sales
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
