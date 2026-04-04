import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "TypeScript SDK — Kvlar Documentation",
  description:
    "kvlar npm package: local mode policy enforcement, cloud mode SHIELD integration, Anthropic and OpenAI interceptors.",
};

function SideNav() {
  const sections = [
    { id: "overview", label: "Overview" },
    { id: "installation", label: "Installation" },
    { id: "local-mode", label: "Local Mode" },
    { id: "cloud-mode", label: "Cloud Mode" },
    { id: "policy-format", label: "Policy Format" },
    { id: "condition-operators", label: "Condition Operators" },
    { id: "anthropic", label: "Anthropic Integration" },
    { id: "openai", label: "OpenAI Integration" },
    { id: "api-reference", label: "API Reference" },
    { id: "errors", label: "Error Types" },
  ];

  return (
    <nav className="hidden lg:block lg:w-56 lg:shrink-0">
      <div className="sticky top-24 space-y-1">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
          On this page
        </p>
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="block py-1 text-sm text-text-muted transition-colors hover:text-text"
          >
            {s.label}
          </a>
        ))}
        <div className="mt-6 border-t border-border pt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
            SDK Reference
          </p>
          <Link
            href="/docs/sdk"
            className="block py-1 text-sm text-accent transition-colors hover:text-text"
          >
            TypeScript SDK →
          </Link>
          <Link
            href="/docs/sdk/python"
            className="block py-1 text-sm text-text-muted transition-colors hover:text-text"
          >
            Python SDK
          </Link>
        </div>
        <div className="mt-4 border-t border-border pt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
            Docs
          </p>
          <Link
            href="/docs"
            className="block py-1 text-sm text-text-muted transition-colors hover:text-text"
          >
            ← All Documentation
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default function SdkDocsPage() {
  return (
    <div className="mx-auto flex max-w-6xl gap-12 px-6 py-16">
      <SideNav />
      <article className="prose min-w-0 max-w-3xl flex-1">
        <h1>TypeScript SDK</h1>

        {/* Overview */}
        <section id="overview">
          <h2>Overview</h2>
          <p>
            The <code>kvlar</code> npm package is a pure TypeScript runtime
            security SDK for AI agents. It enforces YAML-based policies on
            every tool call before execution — with no external server required
            in local mode.
          </p>
          <p>Two operating modes:</p>
          <ul>
            <li>
              <strong>Local mode</strong> — load a YAML policy file from disk.
              Entirely offline. No API key. Suitable for development and
              open-source agents.
            </li>
            <li>
              <strong>Cloud mode</strong> — connect to{" "}
              <a href="https://app.kvlar.io">SHIELD</a> for centralized policy
              management, audit trails, RBAC, and human-in-the-loop escalation.
            </li>
          </ul>
          <p>
            Three outcomes: <code>allow</code>, <code>deny</code>,{" "}
            <code>require_approval</code>.
          </p>
        </section>

        <hr />

        {/* Installation */}
        <section id="installation">
          <h2>Installation</h2>
          <pre>
            <code>{`npm install kvlar`}</code>
          </pre>
          <p>TypeScript types are included. No extra <code>@types/</code> package needed.</p>
        </section>

        <hr />

        {/* Local Mode */}
        <section id="local-mode">
          <h2>Local Mode</h2>
          <p>
            Evaluate actions against a local YAML policy file. No network
            calls, no API key required.
          </p>
          <pre>
            <code>{`import { Kvlar, KvlarDeniedError } from "kvlar";

const kvlar = new Kvlar({ policy: "./policy.yaml" });

// Evaluate — returns result object
const result = await kvlar.evaluate({
  type: "tool_call",
  resource: "bash",
  parameters: { command: "ls -la" },
});

console.log(result.outcome);  // "allow" | "deny" | "require_approval"
console.log(result.ruleId);   // matched rule ID, if any
console.log(result.reason);   // rule reason, if any

// enforceOrThrow — throws KvlarDeniedError on deny
try {
  await kvlar.enforceOrThrow({
    type: "tool_call",
    resource: "bash",
    parameters: { command: "rm -rf /" },
  });
} catch (err) {
  if (err instanceof KvlarDeniedError) {
    console.error("Blocked:", err.message);
  }
}`}</code>
          </pre>

          <h3>Inline policy</h3>
          <p>
            You can also pass a YAML string directly instead of a file path:
          </p>
          <pre>
            <code>{`const kvlar = new Kvlar({
  policy: \`
    name: inline-policy
    version: "1.0"
    default_outcome: deny
    rules:
      - id: allow-reads
        effect: allow
        tools: ["read_file"]
  \`,
  agentId: "my-agent",
});`}</code>
          </pre>
        </section>

        <hr />

        {/* Cloud Mode */}
        <section id="cloud-mode">
          <h2>Cloud Mode</h2>
          <p>
            Connect to SHIELD for centralized policy management, audit logging,
            and human escalation.
          </p>
          <pre>
            <code>{`import { Kvlar, KvlarDeniedError, KvlarEscalationError } from "kvlar";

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
}`}</code>
          </pre>

          <h3>How escalation works</h3>
          <ol>
            <li>
              Tool call matches a <code>require_approval</code> rule in SHIELD.
            </li>
            <li>
              SDK receives <code>{"{ outcome: 'require_approval', escalationId }"}</code>.
            </li>
            <li>
              SDK polls <code>GET /api/v1/escalations/{"{escalationId}"}</code>{" "}
              every <code>pollIntervalMs</code>.
            </li>
            <li>
              Operator approves or denies in the SHIELD escalation center.
            </li>
            <li>
              SDK resolves (allow) or throws <code>KvlarDeniedError</code>{" "}
              (deny).
            </li>
            <li>
              If <code>escalationTimeoutMs</code> expires, throws{" "}
              <code>KvlarEscalationError</code>.
            </li>
          </ol>
        </section>

        <hr />

        {/* Policy Format */}
        <section id="policy-format">
          <h2>Policy Format (Local Mode)</h2>
          <pre>
            <code>{`name: my-policy
version: "1.0"
default_outcome: deny   # "allow" | "deny" — applies when no rule matches

rules:
  - id: deny-shell          # unique rule identifier
    effect: deny            # "allow" | "deny" | "require_approval"
    tools: ["bash", "shell"]  # glob patterns supported
    reason: "Shell access blocked"

  - id: escalate-external
    effect: require_approval
    tools: ["send_email", "http_request"]
    conditions:
      - field: parameters.url
        operator: not_in_domain
        value: "company.internal"

  - id: allow-reads
    effect: allow
    tools: ["read_file", "read_*", "search"]`}</code>
          </pre>
          <p>
            Rules are evaluated in order. <strong>First match wins.</strong> If
            no rule matches, <code>default_outcome</code> is applied (defaults
            to <code>deny</code>).
          </p>
          <p>
            Tool names in <code>tools</code> support{" "}
            <a href="https://github.com/isaacs/minimatch">minimatch</a> glob
            patterns. <code>read_*</code> matches <code>read_file</code>,{" "}
            <code>read_text</code>, etc.
          </p>
        </section>

        <hr />

        {/* Condition Operators */}
        <section id="condition-operators">
          <h2>Condition Operators</h2>
          <p>
            Use <code>conditions</code> in a rule to match on tool parameters.
            <code>field</code> uses dot notation to access nested values
            (e.g., <code>parameters.url</code>, <code>parameters.command</code>).
          </p>
          <pre>
            <code>{`conditions:
  - field: parameters.command
    operator: contains
    value: "rm -rf"

  - field: parameters.url
    operator: not_in_domain
    value: "company.internal"`}</code>
          </pre>
          <table>
            <thead>
              <tr>
                <th>Operator</th>
                <th>Description</th>
                <th>Example value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>eq</code></td>
                <td>Exact equality</td>
                <td><code>"production"</code></td>
              </tr>
              <tr>
                <td><code>neq</code></td>
                <td>Not equal</td>
                <td><code>"staging"</code></td>
              </tr>
              <tr>
                <td><code>contains</code></td>
                <td>String contains substring</td>
                <td><code>"DROP"</code></td>
              </tr>
              <tr>
                <td><code>starts_with</code></td>
                <td>String starts with prefix</td>
                <td><code>"/prod/"</code></td>
              </tr>
              <tr>
                <td><code>ends_with</code></td>
                <td>String ends with suffix</td>
                <td><code>".env"</code></td>
              </tr>
              <tr>
                <td><code>matches</code></td>
                <td>Regex match</td>
                <td><code>"(?i)\\bDROP\\b"</code></td>
              </tr>
              <tr>
                <td><code>in</code></td>
                <td>Value in list</td>
                <td><code>["admin", "root"]</code></td>
              </tr>
              <tr>
                <td><code>not_in</code></td>
                <td>Value not in list</td>
                <td><code>["read", "list"]</code></td>
              </tr>
              <tr>
                <td><code>in_domain</code></td>
                <td>URL hostname matches domain</td>
                <td><code>"company.internal"</code></td>
              </tr>
              <tr>
                <td><code>not_in_domain</code></td>
                <td>URL hostname does not match domain</td>
                <td><code>"company.internal"</code></td>
              </tr>
            </tbody>
          </table>
        </section>

        <hr />

        {/* Anthropic */}
        <section id="anthropic">
          <h2>Anthropic SDK Integration</h2>
          <p>
            <code>AnthropicInterceptor</code> wraps the Anthropic client so
            that every <code>tool_use</code> block in a response is evaluated
            before being returned to your code.
          </p>
          <pre>
            <code>{`import Anthropic from "@anthropic-ai/sdk";
import { Kvlar, AnthropicInterceptor } from "kvlar";

const kvlar = new Kvlar({ policy: "./policy.yaml" });
const client = new Anthropic();
const interceptor = new AnthropicInterceptor(kvlar);
const wrapped = interceptor.wrap(client as any);

const response = await wrapped.messages.create({
  model: "claude-opus-4-6",
  max_tokens: 1024,
  tools: [...],
  messages: [...],
});

// _kvlarToolResults contains per-tool evaluation results
const toolResults = (response as any)._kvlarToolResults as Array<{
  toolName: string;
  outcome: "allow" | "deny" | "require_approval";
  blocked: boolean;
}>;

for (const r of toolResults) {
  if (r.blocked) {
    console.log(\`Tool \${r.toolName} was blocked (outcome: \${r.outcome})\`);
  }
}`}</code>
          </pre>
          <p>
            Blocked tool calls have their content replaced with a denial
            message. Non-blocked calls pass through unchanged.
          </p>
        </section>

        <hr />

        {/* OpenAI */}
        <section id="openai">
          <h2>OpenAI SDK Integration</h2>
          <p>
            <code>OpenAIInterceptor</code> wraps the OpenAI client and
            evaluates <code>tool_calls</code> in chat completion responses.
          </p>
          <pre>
            <code>{`import OpenAI from "openai";
import { Kvlar, OpenAIInterceptor } from "kvlar";

const kvlar = new Kvlar({ policy: "./policy.yaml" });
const client = new OpenAI();
const interceptor = new OpenAIInterceptor(kvlar);
const wrapped = interceptor.wrap(client as any);

const response = await wrapped.chat.completions.create({
  model: "gpt-4o",
  tools: [...],
  messages: [...],
});

// _kvlarToolResults contains per-tool evaluation results
const toolResults = (response as any)._kvlarToolResults as Array<{
  tool_call_id: string;
  content: string;       // denial message if blocked
  blocked: boolean;
}>;`}</code>
          </pre>
        </section>

        <hr />

        {/* API Reference */}
        <section id="api-reference">
          <h2>API Reference</h2>

          <h3>new Kvlar(options)</h3>
          <p><strong>Local mode:</strong></p>
          <pre>
            <code>{`{
  policy: string;      // path to YAML file or inline YAML string
  agentId?: string;    // optional agent identifier
}`}</code>
          </pre>
          <p><strong>Cloud mode:</strong></p>
          <pre>
            <code>{`{
  apiKey: string;                    // SHIELD API key
  agentId: string;                   // Agent UUID from SHIELD
  apiUrl?: string;                   // Default: https://app.kvlar.io
  defaultOutcome?: "allow" | "deny"; // On network error. Default: "deny"
  escalationTimeoutMs?: number;      // Default: 300_000 (5 min)
  pollIntervalMs?: number;           // Escalation poll interval. Default: 3_000
}`}</code>
          </pre>

          <h3>kvlar.evaluate(action): Promise&lt;ActionResult&gt;</h3>
          <p>Evaluate an action. Never throws.</p>
          <pre>
            <code>{`// Input
{
  type: "tool_call";
  resource: string;               // tool name
  parameters?: Record<string, unknown>;
  agentId?: string;               // override instance agentId
}

// Output
{
  outcome: "allow" | "deny" | "require_approval";
  ruleId?: string;
  reason?: string;
  escalationId?: string;
  durationMs?: number;
}`}</code>
          </pre>

          <h3>kvlar.enforceOrThrow(action): Promise&lt;ActionResult&gt;</h3>
          <p>
            Like <code>evaluate()</code> but throws on deny outcomes. In cloud
            mode, also polls SHIELD until escalation is resolved.
          </p>
          <ul>
            <li>Throws <code>KvlarDeniedError</code> when outcome is <code>deny</code>.</li>
            <li>Throws <code>KvlarDeniedError</code> when escalation is denied by operator.</li>
            <li>Throws <code>KvlarEscalationError</code> on escalation timeout.</li>
          </ul>
        </section>

        <hr />

        {/* Error Types */}
        <section id="errors">
          <h2>Error Types</h2>
          <table>
            <thead>
              <tr>
                <th>Class</th>
                <th>When thrown</th>
                <th>Properties</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>KvlarDeniedError</code></td>
                <td>
                  <code>enforceOrThrow()</code> on <code>deny</code> outcome,
                  or when an escalation is denied
                </td>
                <td>
                  <code>message</code>, <code>ruleId?</code>, <code>reason?</code>
                </td>
              </tr>
              <tr>
                <td><code>KvlarEscalationError</code></td>
                <td>
                  Escalation not resolved within <code>escalationTimeoutMs</code>
                </td>
                <td>
                  <code>message</code>, <code>escalationId</code>
                </td>
              </tr>
            </tbody>
          </table>
          <pre>
            <code>{`import { KvlarDeniedError, KvlarEscalationError } from "kvlar";

try {
  await kvlar.enforceOrThrow(action);
} catch (err) {
  if (err instanceof KvlarDeniedError) {
    console.log("rule:", err.ruleId);
    console.log("reason:", err.reason);
  } else if (err instanceof KvlarEscalationError) {
    console.log("escalation id:", err.escalationId);
  }
}`}</code>
          </pre>
        </section>
      </article>
    </div>
  );
}
