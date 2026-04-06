import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "../components/CodeBlock";
import { SdkSideNav } from "../components/SdkSideNav";

export const metadata: Metadata = {
  title: "Cloud Mode — Kvlar TypeScript SDK",
  description:
    "Connect the kvlar SDK to SHIELD for centralized policy management, audit logging, and human-in-the-loop escalation.",
};

const cloudCode = `import { Kvlar, KvlarDeniedError, KvlarEscalationError } from "kvlar";

const kvlar = new Kvlar({
  apiKey: process.env.KVLAR_API_KEY,    // from app.kvlar.io/settings/api-keys
  agentId: process.env.KVLAR_AGENT_ID,  // UUID from SHIELD agent registry
  apiUrl: "https://app.kvlar.io",        // default
  defaultOutcome: "deny",                // fail-closed on network error
  escalationTimeoutMs: 300_000,          // 5 min to wait for human approval
  pollIntervalMs: 3_000,                 // how often to poll escalation status
});

try {
  const result = await kvlar.enforceOrThrow({
    type: "tool_call",
    resource: "send_email",
    parameters: { to: "cto@company.com", subject: "Report" },
  });

  // If require_approval, enforceOrThrow polls SHIELD until decision
  console.log("Allowed. Escalation ID:", result.escalationId);

} catch (err) {
  if (err instanceof KvlarDeniedError) {
    // Policy returned deny, or escalation was denied by operator
    console.log("Denied:", err.message);
  } else if (err instanceof KvlarEscalationError) {
    // Operator did not respond within escalationTimeoutMs
    console.log("Escalation timed out");
  }
}`;

const envCode = `KVLAR_API_KEY=kvlar_sk_...    # from app.kvlar.io/settings/api-keys
KVLAR_AGENT_ID=agent_...      # UUID from SHIELD agent registry`;

export default function CloudModePage() {
  return (
    <div className="mx-auto flex max-w-6xl gap-12 px-6 py-16">
      <SdkSideNav currentPage="/docs/sdk/cloud-mode" />
      <article className="prose min-w-0 max-w-3xl flex-1">
        <div className="mb-4 text-sm text-text-muted">
          <Link href="/docs" className="hover:text-text">Docs</Link>
          {" / "}
          <Link href="/docs/sdk" className="hover:text-text">TypeScript SDK</Link>
          {" / "}
          <span>Cloud Mode</span>
        </div>

        <h1>Cloud Mode</h1>
        <p>
          Cloud mode connects the SDK to{" "}
          <a href="https://app.kvlar.io">SHIELD</a> — Kvlar&apos;s policy
          management and audit platform. You get centralized policy
          configuration, team RBAC, real-time audit logs, and human-in-the-loop
          escalation without changing your agent code.
        </p>

        <h2>Setup</h2>
        <p>Set environment variables:</p>
        <CodeBlock code={envCode} lang="bash" />

        <h2>Usage</h2>
        <CodeBlock code={cloudCode} lang="typescript" />

        <h2>How Escalation Works</h2>
        <ol>
          <li>
            Tool call matches a <code>require_approval</code> rule in SHIELD.
          </li>
          <li>
            SDK receives <code>{"{ outcome: 'require_approval', escalationId }"}</code>.
          </li>
          <li>
            SDK polls <code>GET /api/v1/escalations/{"{escalationId}"}</code>{" "}
            every <code>pollIntervalMs</code> milliseconds.
          </li>
          <li>
            Operator approves or denies in the SHIELD escalation center.
          </li>
          <li>
            SDK resolves with allow or throws <code>KvlarDeniedError</code> on deny.
          </li>
          <li>
            If <code>escalationTimeoutMs</code> expires, throws{" "}
            <code>KvlarEscalationError</code>.
          </li>
        </ol>

        <h2>Options Reference</h2>
        <table>
          <thead>
            <tr>
              <th>Option</th>
              <th>Type</th>
              <th>Default</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>apiKey</code></td>
              <td><code>string</code></td>
              <td>—</td>
              <td>SHIELD API key (required)</td>
            </tr>
            <tr>
              <td><code>agentId</code></td>
              <td><code>string</code></td>
              <td>—</td>
              <td>Agent UUID from SHIELD registry (required)</td>
            </tr>
            <tr>
              <td><code>apiUrl</code></td>
              <td><code>string</code></td>
              <td><code>&quot;https://app.kvlar.io&quot;</code></td>
              <td>SHIELD API base URL</td>
            </tr>
            <tr>
              <td><code>defaultOutcome</code></td>
              <td><code>&quot;allow&quot; | &quot;deny&quot;</code></td>
              <td><code>&quot;deny&quot;</code></td>
              <td>Outcome when SHIELD is unreachable</td>
            </tr>
            <tr>
              <td><code>escalationTimeoutMs</code></td>
              <td><code>number</code></td>
              <td><code>300000</code></td>
              <td>Max wait for human approval (ms)</td>
            </tr>
            <tr>
              <td><code>pollIntervalMs</code></td>
              <td><code>number</code></td>
              <td><code>3000</code></td>
              <td>Escalation polling interval (ms)</td>
            </tr>
          </tbody>
        </table>

        <div className="not-prose mt-8 flex gap-4">
          <Link href="/docs/sdk/local-mode" className="text-sm text-text-muted hover:text-text">
            ← Local Mode
          </Link>
          <Link href="/docs/sdk/anthropic" className="ml-auto text-sm text-accent hover:underline">
            Anthropic Integration →
          </Link>
        </div>
      </article>
    </div>
  );
}
