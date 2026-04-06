import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "../components/CodeBlock";
import { SdkSideNav } from "../components/SdkSideNav";

export const metadata: Metadata = {
  title: "TypeScript SDK Overview — Kvlar",
  description:
    "Overview of the kvlar npm package: local policy enforcement and cloud SHIELD integration for AI agents.",
};

const installCode = `npm install kvlar`;

const quickstartCode = `import { Kvlar, KvlarDeniedError } from "kvlar";

// Local mode: no API key required
const kvlar = new Kvlar({ policy: "./policy.yaml" });

const result = await kvlar.evaluate({
  type: "tool_call",
  resource: "bash",
  parameters: { command: "ls -la" },
});

console.log(result.outcome); // "allow" | "deny" | "require_approval"`;

export default function SdkOverviewPage() {
  return (
    <div className="mx-auto flex max-w-6xl gap-12 px-6 py-16">
      <SdkSideNav currentPage="/docs/sdk/overview" />
      <article className="prose min-w-0 max-w-3xl flex-1">
        <div className="mb-4 text-sm text-text-muted">
          <Link href="/docs" className="hover:text-text">
            Docs
          </Link>
          {" / "}
          <Link href="/docs/sdk" className="hover:text-text">
            TypeScript SDK
          </Link>
          {" / "}
          <span>Overview</span>
        </div>

        <h1>TypeScript SDK Overview</h1>
        <p>
          The <code>kvlar</code> npm package is a pure TypeScript runtime
          security SDK for AI agents. It enforces YAML-based policies on every
          tool call before execution.
        </p>

        <h2>Two Operating Modes</h2>
        <div className="not-prose mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-surface p-4">
            <h3 className="mb-1 font-semibold text-text">Local Mode</h3>
            <p className="text-sm text-text-muted">
              Load a YAML policy file from disk. Entirely offline. No API key.
              Ideal for development and open-source agents.
            </p>
            <Link
              href="/docs/sdk/local-mode"
              className="mt-2 inline-block text-sm text-accent hover:underline"
            >
              Local Mode docs →
            </Link>
          </div>
          <div className="rounded-lg border border-border bg-surface p-4">
            <h3 className="mb-1 font-semibold text-text">Cloud Mode</h3>
            <p className="text-sm text-text-muted">
              Connect to SHIELD for centralized policy management, audit
              trails, RBAC, and human-in-the-loop escalation.
            </p>
            <Link
              href="/docs/sdk/cloud-mode"
              className="mt-2 inline-block text-sm text-accent hover:underline"
            >
              Cloud Mode docs →
            </Link>
          </div>
        </div>

        <h2>Installation</h2>
        <CodeBlock code={installCode} lang="bash" />
        <p>TypeScript types are included. No extra <code>@types/</code> package needed.</p>

        <h2>Quick Start</h2>
        <CodeBlock code={quickstartCode} lang="typescript" />

        <h2>Outcomes</h2>
        <p>Every evaluation returns one of three outcomes:</p>
        <ul>
          <li>
            <strong>allow</strong> — tool call is permitted to proceed.
          </li>
          <li>
            <strong>deny</strong> — tool call is blocked. <code>enforceOrThrow()</code>{" "}
            throws <code>KvlarDeniedError</code>.
          </li>
          <li>
            <strong>require_approval</strong> — escalated to a human operator
            in SHIELD (cloud mode only).
          </li>
        </ul>

        <h2>Next Steps</h2>
        <ul>
          <li>
            <Link href="/docs/sdk/local-mode" className="text-accent hover:underline">
              Local Mode
            </Link>{" "}
            — evaluate against a YAML policy file, no network required.
          </li>
          <li>
            <Link href="/docs/sdk/cloud-mode" className="text-accent hover:underline">
              Cloud Mode
            </Link>{" "}
            — connect to SHIELD for centralized policy + human escalation.
          </li>
          <li>
            <Link href="/docs/sdk/anthropic" className="text-accent hover:underline">
              Anthropic Integration
            </Link>{" "}
            — wrap the Anthropic client to intercept tool_use blocks.
          </li>
          <li>
            <Link href="/docs/sdk/openai" className="text-accent hover:underline">
              OpenAI Integration
            </Link>{" "}
            — wrap the OpenAI client to intercept tool_calls.
          </li>
          <li>
            <Link href="/docs/sdk/api-reference" className="text-accent hover:underline">
              API Reference
            </Link>{" "}
            — complete method and type reference.
          </li>
        </ul>
      </article>
    </div>
  );
}
