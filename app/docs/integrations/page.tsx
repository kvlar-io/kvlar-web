import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Integrations — Kvlar Documentation",
  description:
    "Integrate the kvlar npm package with Anthropic Claude, OpenAI, and local mode. Step-by-step examples for TypeScript agents.",
};

function SideNav() {
  const sections = [
    { id: "overview", label: "Overview" },
    { id: "anthropic", label: "Anthropic (Claude)" },
    { id: "openai", label: "OpenAI" },
    { id: "local-mode", label: "Local Mode" },
    { id: "cloud-mode", label: "Cloud Mode (SHIELD)" },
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

export default function IntegrationsPage() {
  return (
    <div className="mx-auto flex max-w-6xl gap-12 px-6 py-16">
      <SideNav />
      <article className="prose min-w-0 max-w-3xl flex-1">
        <h1>Integrations</h1>

        {/* Overview */}
        <section id="overview">
          <h2>Overview</h2>
          <p>
            The <code>kvlar</code> npm package wraps your AI SDK client so that
            every tool call is evaluated against your security policy before
            being returned to your agent code. Kvlar supports two operating
            modes:
          </p>
          <ul>
            <li>
              <strong>Local mode</strong> — load a YAML policy file from disk.
              No API key or network connection required. Suitable for
              development, testing, and open-source agents.
            </li>
            <li>
              <strong>Cloud mode</strong> — connect to{" "}
              <a href="https://app.kvlar.io">SHIELD</a> for centralized policy
              management, audit trails, RBAC, and human-in-the-loop escalation.
            </li>
          </ul>
          <p>
            Install the package with:
          </p>
          <pre>
            <code>{`npm install kvlar
# or
pnpm add kvlar`}</code>
          </pre>
        </section>

        <hr />

        {/* Anthropic */}
        <section id="anthropic">
          <h2>Anthropic (Claude) Integration</h2>
          <p>
            Use <code>AnthropicInterceptor</code> to wrap the Anthropic client.
            Every <code>tool_use</code> block in a Claude response is evaluated
            against your policy before being returned to your code. Blocked
            tools have their content replaced with a denial message.
          </p>

          <h3>Install dependencies</h3>
          <pre>
            <code>{`npm install kvlar @anthropic-ai/sdk`}</code>
          </pre>

          <h3>Quickstart (local mode)</h3>
          <pre>
            <code>{`import Anthropic from "@anthropic-ai/sdk";
import { Kvlar, AnthropicInterceptor, KvlarDeniedError } from "kvlar";

// 1. Create a Kvlar instance in local mode
const kvlar = new Kvlar({ policy: "./policy.yaml" });

// 2. Wrap the Anthropic client
const client = new Anthropic();
const interceptor = new AnthropicInterceptor(kvlar);
const wrapped = interceptor.wrap(client as any);

// 3. Use the wrapped client exactly like the original
const response = await wrapped.messages.create({
  model: "claude-opus-4-5",
  max_tokens: 1024,
  tools: [
    {
      name: "bash",
      description: "Run a shell command",
      input_schema: {
        type: "object",
        properties: { command: { type: "string" } },
        required: ["command"],
      },
    },
  ],
  messages: [{ role: "user", content: "List files in the current directory" }],
});

// 4. Check which tools were blocked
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

          <h3>Example policy.yaml</h3>
          <pre>
            <code>{`name: anthropic-agent-policy
version: "1.0"
default_outcome: deny

rules:
  - id: allow-read-only
    effect: allow
    tools: ["read_file", "list_files", "search"]

  - id: escalate-writes
    effect: require_approval
    tools: ["write_file", "create_file"]

  - id: deny-shell
    effect: deny
    tools: ["bash", "shell", "exec"]
    reason: "Shell access is not permitted"`}</code>
          </pre>

          <h3>Cloud mode with SHIELD</h3>
          <pre>
            <code>{`import Anthropic from "@anthropic-ai/sdk";
import { Kvlar, AnthropicInterceptor } from "kvlar";

// Connect to SHIELD for centralized policy management
const kvlar = new Kvlar({
  apiKey: process.env.KVLAR_API_KEY,
  agentId: process.env.KVLAR_AGENT_ID,
  defaultOutcome: "deny",
  escalationTimeoutMs: 300_000, // 5 minutes
});

const client = new Anthropic();
const interceptor = new AnthropicInterceptor(kvlar);
const wrapped = interceptor.wrap(client as any);

// Use exactly the same as local mode — the SDK handles escalation polling
const response = await wrapped.messages.create({
  model: "claude-opus-4-5",
  max_tokens: 1024,
  tools: [...],
  messages: [...],
});`}</code>
          </pre>
        </section>

        <hr />

        {/* OpenAI */}
        <section id="openai">
          <h2>OpenAI Integration</h2>
          <p>
            Use <code>OpenAIInterceptor</code> to wrap the OpenAI client.
            Every <code>tool_calls</code> array in a chat completion response is
            evaluated before being returned to your code.
          </p>

          <h3>Install dependencies</h3>
          <pre>
            <code>{`npm install kvlar openai`}</code>
          </pre>

          <h3>Quickstart (local mode)</h3>
          <pre>
            <code>{`import OpenAI from "openai";
import { Kvlar, OpenAIInterceptor } from "kvlar";

// 1. Create a Kvlar instance in local mode
const kvlar = new Kvlar({ policy: "./policy.yaml" });

// 2. Wrap the OpenAI client
const client = new OpenAI();
const interceptor = new OpenAIInterceptor(kvlar);
const wrapped = interceptor.wrap(client as any);

// 3. Use the wrapped client exactly like the original
const response = await wrapped.chat.completions.create({
  model: "gpt-4o",
  tools: [
    {
      type: "function",
      function: {
        name: "bash",
        description: "Run a shell command",
        parameters: {
          type: "object",
          properties: { command: { type: "string" } },
          required: ["command"],
        },
      },
    },
  ],
  messages: [{ role: "user", content: "List files in the current directory" }],
});

// 4. Check which tools were blocked
const toolResults = (response as any)._kvlarToolResults as Array<{
  tool_call_id: string;
  content: string;   // denial message if blocked
  blocked: boolean;
}>;

for (const r of toolResults) {
  if (r.blocked) {
    console.log(\`Tool call \${r.tool_call_id} was blocked\`);
  }
}`}</code>
          </pre>

          <h3>Example policy.yaml</h3>
          <pre>
            <code>{`name: openai-agent-policy
version: "1.0"
default_outcome: deny

rules:
  - id: allow-search
    effect: allow
    tools: ["search", "read_file", "list_files"]

  - id: escalate-http
    effect: require_approval
    tools: ["http_request"]
    conditions:
      - field: parameters.url
        operator: not_in_domain
        value: "api.internal"

  - id: deny-dangerous
    effect: deny
    tools: ["bash", "exec", "delete_file"]
    reason: "Destructive operations are not permitted"`}</code>
          </pre>

          <h3>Cloud mode with SHIELD</h3>
          <pre>
            <code>{`import OpenAI from "openai";
import { Kvlar, OpenAIInterceptor } from "kvlar";

const kvlar = new Kvlar({
  apiKey: process.env.KVLAR_API_KEY,
  agentId: process.env.KVLAR_AGENT_ID,
  defaultOutcome: "deny",
});

const client = new OpenAI();
const interceptor = new OpenAIInterceptor(kvlar);
const wrapped = interceptor.wrap(client as any);

const response = await wrapped.chat.completions.create({
  model: "gpt-4o",
  tools: [...],
  messages: [...],
});`}</code>
          </pre>
        </section>

        <hr />

        {/* Local Mode */}
        <section id="local-mode">
          <h2>Local Mode</h2>
          <p>
            Local mode evaluates actions against a YAML policy file on disk.
            No network calls, no API key required. Suitable for development,
            testing, and air-gapped environments.
          </p>

          <h3>Evaluate without an interceptor</h3>
          <p>
            You can call <code>kvlar.evaluate()</code> directly if you are not
            using the Anthropic or OpenAI interceptors:
          </p>
          <pre>
            <code>{`import { Kvlar, KvlarDeniedError } from "kvlar";

const kvlar = new Kvlar({ policy: "./policy.yaml" });

// evaluate() — returns result, never throws
const result = await kvlar.evaluate({
  type: "tool_call",
  resource: "bash",
  parameters: { command: "rm -rf /" },
});

console.log(result.outcome);  // "allow" | "deny" | "require_approval"
console.log(result.ruleId);   // matched rule ID
console.log(result.reason);   // rule reason

// enforceOrThrow() — throws KvlarDeniedError on deny
try {
  await kvlar.enforceOrThrow({
    type: "tool_call",
    resource: "send_email",
    parameters: { to: "cto@example.com" },
  });
} catch (err) {
  if (err instanceof KvlarDeniedError) {
    console.error("Blocked:", err.message, "rule:", err.ruleId);
  }
}`}</code>
          </pre>

          <h3>Inline policy</h3>
          <p>Pass a YAML string directly instead of a file path:</p>
          <pre>
            <code>{`const kvlar = new Kvlar({
  policy: \`
    name: inline-policy
    version: "1.0"
    default_outcome: deny
    rules:
      - id: allow-reads
        effect: allow
        tools: ["read_file", "search"]
  \`,
  agentId: "my-agent",
});`}</code>
          </pre>
        </section>

        <hr />

        {/* Cloud Mode */}
        <section id="cloud-mode">
          <h2>Cloud Mode (SHIELD)</h2>
          <p>
            Connect to <a href="https://app.kvlar.io">SHIELD</a> for
            centralized policy management, audit logging, RBAC, and
            human-in-the-loop escalation. Get your API key from{" "}
            <a href="https://app.kvlar.io/settings/api-keys">
              app.kvlar.io/settings/api-keys
            </a>
            .
          </p>
          <pre>
            <code>{`import { Kvlar, KvlarDeniedError, KvlarEscalationError } from "kvlar";

const kvlar = new Kvlar({
  apiKey: process.env.KVLAR_API_KEY,      // from SHIELD settings
  agentId: process.env.KVLAR_AGENT_ID,    // UUID from SHIELD agent registry
  apiUrl: "https://app.kvlar.io",          // default
  defaultOutcome: "deny",                  // fail-closed on network error
  escalationTimeoutMs: 300_000,            // 5 min to wait for human approval
  pollIntervalMs: 3_000,                   // how often to poll escalation status
});

try {
  const result = await kvlar.enforceOrThrow({
    type: "tool_call",
    resource: "send_email",
    parameters: { to: "cto@company.com", subject: "Report" },
  });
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
              A tool call matches a <code>require_approval</code> rule in
              SHIELD.
            </li>
            <li>
              The SDK receives{" "}
              <code>{"{ outcome: 'require_approval', escalationId }"}</code>.
            </li>
            <li>
              The SDK polls{" "}
              <code>GET /api/v1/escalations/{"{escalationId}"}</code> every{" "}
              <code>pollIntervalMs</code>.
            </li>
            <li>
              An operator approves or denies in the SHIELD escalation center.
            </li>
            <li>
              The SDK resolves (allow) or throws{" "}
              <code>KvlarDeniedError</code> (deny).
            </li>
            <li>
              If <code>escalationTimeoutMs</code> expires, the SDK throws{" "}
              <code>KvlarEscalationError</code>.
            </li>
          </ol>

          <p>
            For full API reference and all configuration options, see the{" "}
            <a href="/docs/sdk">TypeScript SDK documentation</a>.
          </p>
        </section>
      </article>
    </div>
  );
}
