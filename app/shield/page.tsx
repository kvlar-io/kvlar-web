import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SHIELD — Enterprise Agent Security",
  description:
    "Kvlar SHIELD: managed runtime enforcement for AI agents. Enterprise-grade security policies, audit logging, RBAC, SIEM export, and SLA guarantees.",
};

const tiers = [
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
      { label: "Agents", value: "1" },
      { label: "Policy evaluations / mo", value: "10K" },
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
      { label: "Agents", value: "5" },
      { label: "Policy evaluations / mo", value: "500K" },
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
    ctaStyle: "bg-accent text-background hover:bg-text",
    highlight: true,
    features: [
      { label: "Agents", value: "25" },
      { label: "Policy evaluations / mo", value: "5M" },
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
      { label: "Policy evaluations / mo", value: "Unlimited" },
      { label: "Team members", value: "Unlimited" },
      { label: "Policies", value: "Unlimited" },
      { label: "Audit retention", value: "Custom" },
      { label: "RBAC", value: "Included" },
      { label: "SIEM export", value: "Included" },
      { label: "SSO / SAML", value: "Included" },
      { label: "SLA", value: "99.99%" },
      { label: "Dedicated support", value: "Included" },
      { label: "Compliance reports", value: "Included" },
    ],
  },
];

const comparisonFeatures = [
  {
    category: "Usage",
    features: [
      {
        name: "Agents",
        community: "1",
        pro: "5",
        team: "25",
        enterprise: "Unlimited",
      },
      {
        name: "Policy evaluations / mo",
        community: "10K",
        pro: "500K",
        team: "5M",
        enterprise: "Unlimited",
      },
      {
        name: "Team members",
        community: "1",
        pro: "3",
        team: "10",
        enterprise: "Unlimited",
      },
      {
        name: "Policies",
        community: "5",
        pro: "25",
        team: "Unlimited",
        enterprise: "Unlimited",
      },
    ],
  },
  {
    category: "Security",
    features: [
      {
        name: "Policy engine",
        community: true,
        pro: true,
        team: true,
        enterprise: true,
      },
      {
        name: "Fail-closed enforcement",
        community: true,
        pro: true,
        team: true,
        enterprise: true,
      },
      {
        name: "Approval webhooks",
        community: true,
        pro: true,
        team: true,
        enterprise: true,
      },
      {
        name: "RBAC",
        community: false,
        pro: false,
        team: true,
        enterprise: true,
      },
      {
        name: "SSO / SAML",
        community: false,
        pro: false,
        team: false,
        enterprise: true,
      },
      {
        name: "Policy hot-reload",
        community: true,
        pro: true,
        team: true,
        enterprise: true,
      },
    ],
  },
  {
    category: "Observability",
    features: [
      {
        name: "Audit logging",
        community: "7 days",
        pro: "30 days",
        team: "90 days",
        enterprise: "Custom",
      },
      {
        name: "SIEM export (CEF, JSONL)",
        community: false,
        pro: false,
        team: true,
        enterprise: true,
      },
      {
        name: "Real-time dashboard",
        community: false,
        pro: true,
        team: true,
        enterprise: true,
      },
      {
        name: "Anomaly detection",
        community: false,
        pro: false,
        team: false,
        enterprise: true,
      },
    ],
  },
  {
    category: "Support & Compliance",
    features: [
      {
        name: "Community support",
        community: true,
        pro: true,
        team: true,
        enterprise: true,
      },
      {
        name: "Email support",
        community: false,
        pro: true,
        team: true,
        enterprise: true,
      },
      {
        name: "Priority support",
        community: false,
        pro: false,
        team: true,
        enterprise: true,
      },
      {
        name: "Dedicated support engineer",
        community: false,
        pro: false,
        team: false,
        enterprise: true,
      },
      {
        name: "SLA",
        community: "\u2014",
        pro: "\u2014",
        team: "99.9%",
        enterprise: "99.99%",
      },
      {
        name: "Compliance reports",
        community: false,
        pro: false,
        team: false,
        enterprise: true,
      },
    ],
  },
];

function CheckIcon() {
  return (
    <svg
      className="h-4 w-4 text-accent"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 8.5l3.5 3.5 6.5-7" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg
      className="h-4 w-4 text-text-muted/40"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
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

export default function ShieldPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -right-40 top-0 h-full w-[60%] skew-x-[-6deg] bg-surface/50" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-accent/60 via-accent/20 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-8 py-28 lg:py-36">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Kvlar SHIELD
          </p>
          <h1 className="mb-6 text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[0.95] tracking-tighter">
            Enterprise agent
            <br />
            <span className="text-accent">security.</span>
          </h1>
          <p className="mb-10 max-w-xl text-lg leading-relaxed text-text-muted">
            Managed runtime enforcement for AI agents. Define policies as code,
            enforce them at the transport layer, and audit every action. Built on
            the open-source Kvlar SDK.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://shield.kvlar.io"
              className="group inline-flex h-12 items-center gap-3 bg-accent px-6 font-mono text-sm font-medium text-background transition-all hover:bg-text"
            >
              Try SHIELD free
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
                  tier.highlight
                    ? "ring-1 ring-accent/40"
                    : ""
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

      {/* What SHIELD adds */}
      <section className="border-t border-border px-8 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-accent">
                Beyond the SDK
              </p>
              <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl">
                What SHIELD
                <br />
                adds.
              </h2>
            </div>
            <div className="flex items-end">
              <p className="max-w-xl text-lg leading-relaxed text-text-muted">
                The open-source Kvlar SDK is the policy engine. SHIELD wraps it
                in a managed control plane with team features, audit
                infrastructure, and enterprise integrations.
              </p>
            </div>
          </div>

          <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Centralized policies",
                desc: "Push policy updates to all agents from a single control plane. No redeployments, no config drift.",
              },
              {
                title: "Role-based access",
                desc: "RBAC for policy authoring, approval workflows, and audit access. Enforce separation of duties.",
              },
              {
                title: "Audit & compliance",
                desc: "Structured audit trail with retention guarantees. Export to Splunk, Datadog, or any SIEM via CEF/JSONL.",
              },
              {
                title: "Approval routing",
                desc: "Route require_approval actions to Slack, PagerDuty, or custom webhook endpoints with configurable timeouts.",
              },
              {
                title: "Real-time dashboard",
                desc: "Live view of agent actions, policy decisions, and security posture across your entire fleet.",
              },
              {
                title: "Enterprise SSO",
                desc: "SAML 2.0 and OIDC integration for single sign-on. Enforce identity policies across your organization.",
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
                  <th className="py-4 pr-4 text-left text-sm font-semibold text-text">
                    Feature
                  </th>
                  <th className="px-4 py-4 text-center font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                    Community
                  </th>
                  <th className="px-4 py-4 text-center font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                    Pro
                  </th>
                  <th className="px-4 py-4 text-center font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Team
                  </th>
                  <th className="px-4 py-4 text-center font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((section) => (
                  <Fragment key={section.category}>
                    <tr>
                      <td
                        colSpan={5}
                        className="pb-2 pt-8 text-xs font-semibold uppercase tracking-wider text-accent"
                      >
                        {section.category}
                      </td>
                    </tr>
                    {section.features.map((feature) => (
                      <tr
                        key={feature.name}
                        className="border-b border-border/50 transition-colors hover:bg-surface/30"
                      >
                        <td className="py-3 pr-4 text-sm text-text">
                          {feature.name}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center">
                            <CellValue value={feature.community} />
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center">
                            <CellValue value={feature.pro} />
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center">
                            <CellValue value={feature.team} />
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center">
                            <CellValue value={feature.enterprise} />
                          </div>
                        </td>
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
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-accent">
              FAQ
            </p>
            <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl">
              Common
              <br />
              questions.
            </h2>
          </div>

          <div className="space-y-px">
            {[
              {
                q: "What happens if I exceed my action limit?",
                a: "We won't cut off your agents mid-session. You'll get a notification and a 7-day grace period to upgrade or reduce usage. After that, actions above your limit will be queued for review.",
              },
              {
                q: "Can I use the open-source SDK without SHIELD?",
                a: "Absolutely. The Kvlar SDK is Apache 2.0 licensed and fully functional on its own. SHIELD adds managed infrastructure, team features, and enterprise integrations on top.",
              },
              {
                q: "How does SHIELD differ from the SDK?",
                a: "The SDK is the policy engine that runs locally. SHIELD adds a centralized control plane: push policies to all agents, manage team access with RBAC, retain audit logs with SLA guarantees, and export to your SIEM.",
              },
              {
                q: "Do you offer annual billing?",
                a: "Yes. Annual plans get two months free. Contact sales for details.",
              },
              {
                q: "What compliance standards does SHIELD support?",
                a: "Enterprise plans include compliance reports for SOC 2 Type II, GDPR, and HIPAA. We can work with your compliance team on specific requirements.",
              },
              {
                q: "Can I self-host SHIELD?",
                a: "Enterprise plans include a self-hosted deployment option. Contact sales for architecture details and requirements.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="grid grid-cols-1 gap-4 border-b border-border py-6 sm:grid-cols-[1fr_2fr] sm:items-start sm:px-4"
              >
                <h3 className="text-sm font-semibold">{item.q}</h3>
                <p className="text-sm leading-relaxed text-text-muted">
                  {item.a}
                </p>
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
              Secure your agents
              <br />
              before they ship.
            </h2>
            <p className="mb-10 text-lg text-text-muted">
              Start with the free Community tier. Upgrade when your team grows.
              Enterprise plans include dedicated support and compliance.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://github.com/kvlar-io/kvlar"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-3 bg-accent px-6 font-mono text-sm font-medium text-background transition-all hover:bg-text"
              >
                Start free
                <span className="transition-transform group-hover:translate-x-1">
                  &rarr;
                </span>
              </a>
              <a
                href="mailto:sales@kvlar.io?subject=SHIELD%20Enterprise"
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
