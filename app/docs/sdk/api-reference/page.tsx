import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "../components/CodeBlock";
import { SdkSideNav } from "../components/SdkSideNav";

export const metadata: Metadata = {
  title: "API Reference — Kvlar TypeScript SDK",
  description:
    "Complete API reference for the kvlar npm package: constructor options, methods, types, and error classes.",
};

const constructorLocalCode = `import { Kvlar } from "kvlar";

// Local mode — evaluate against a YAML policy file
const kvlar = new Kvlar({
  policy: "./policy.yaml",  // path to YAML file OR inline YAML string
  agentId: "my-agent",      // optional agent identifier
});`;

const constructorCloudCode = `import { Kvlar } from "kvlar";

// Cloud mode — connect to SHIELD
const kvlar = new Kvlar({
  apiKey: process.env.KVLAR_API_KEY!,     // SHIELD API key (required)
  agentId: process.env.KVLAR_AGENT_ID!,   // agent UUID from SHIELD (required)
  apiUrl: "https://app.kvlar.io",          // default
  defaultOutcome: "deny",                  // on network error: "allow" | "deny"
  escalationTimeoutMs: 300_000,            // 5 min wait for human approval
  pollIntervalMs: 3_000,                   // escalation poll interval
});`;

const evaluateCode = `// Input type
interface EvaluateAction {
  type: "tool_call";
  resource: string;                        // tool name
  parameters?: Record<string, unknown>;    // tool parameters
  agentId?: string;                        // override instance agentId
}

// Output type
interface ActionResult {
  outcome: "allow" | "deny" | "require_approval";
  ruleId?: string;          // matched rule ID (local mode)
  reason?: string;          // rule reason string (local mode)
  escalationId?: string;    // escalation UUID (cloud mode)
  durationMs?: number;      // evaluation latency in ms
}

// Usage
const result = await kvlar.evaluate({
  type: "tool_call",
  resource: "bash",
  parameters: { command: "ls -la" },
});

console.log(result.outcome);  // "allow" | "deny" | "require_approval"`;

const enforceCode = `// Like evaluate(), but throws on deny outcomes.
// In cloud mode, also polls SHIELD for escalation decisions.

try {
  const result = await kvlar.enforceOrThrow({
    type: "tool_call",
    resource: "send_email",
    parameters: { to: "user@example.com" },
  });
  // Outcome is "allow" (or "require_approval" resolved to allow)
  console.log("Allowed. Duration:", result.durationMs, "ms");

} catch (err) {
  if (err instanceof KvlarDeniedError) {
    // Outcome was "deny", or escalation denied by operator
    console.log("Denied. Rule:", err.ruleId);
    console.log("Reason:", err.reason);
  } else if (err instanceof KvlarEscalationError) {
    // Escalation not resolved within escalationTimeoutMs
    console.log("Escalation timed out. ID:", err.escalationId);
  }
}`;

const errorsCode = `import { KvlarDeniedError, KvlarEscalationError } from "kvlar";

// KvlarDeniedError
// Thrown by enforceOrThrow() when outcome is "deny"
// or when an escalation is denied by an operator.
class KvlarDeniedError extends Error {
  ruleId?: string;    // matched rule ID
  reason?: string;    // rule reason
}

// KvlarEscalationError
// Thrown by enforceOrThrow() (cloud mode) when the escalation
// is not resolved within escalationTimeoutMs.
class KvlarEscalationError extends Error {
  escalationId: string;   // the SHIELD escalation UUID
}`;

const interceptorsCode = `import { AnthropicInterceptor, OpenAIInterceptor } from "kvlar";

// AnthropicInterceptor
// Wraps an Anthropic client. Evaluates every tool_use block in
// messages.create() responses.
const anthropicInterceptor = new AnthropicInterceptor(kvlar);
const wrappedAnthropic = anthropicInterceptor.wrap(anthropicClient as any);

// Response includes _kvlarToolResults: Array<{
//   toolName: string;
//   outcome: "allow" | "deny" | "require_approval";
//   blocked: boolean;
// }>

// OpenAIInterceptor
// Wraps an OpenAI client. Evaluates every tool_calls entry in
// chat.completions.create() responses.
const openaiInterceptor = new OpenAIInterceptor(kvlar);
const wrappedOpenAI = openaiInterceptor.wrap(openaiClient as any);

// Response includes _kvlarToolResults: Array<{
//   tool_call_id: string;
//   content: string;    // denial message if blocked
//   blocked: boolean;
// }>`;

export default function ApiReferencePage() {
  return (
    <div className="mx-auto flex max-w-6xl gap-12 px-6 py-16">
      <SdkSideNav currentPage="/docs/sdk/api-reference" />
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
          <span>API Reference</span>
        </div>

        <h1>API Reference</h1>
        <p>
          Complete reference for the <code>kvlar</code> npm package. All public
          classes, methods, and types.
        </p>

        <h2>
          <code>new Kvlar(options)</code>
        </h2>
        <p>Create a Kvlar instance. Pass either local-mode or cloud-mode options.</p>

        <h3>Local Mode</h3>
        <CodeBlock code={constructorLocalCode} lang="typescript" />

        <h3>Cloud Mode</h3>
        <CodeBlock code={constructorCloudCode} lang="typescript" />

        <table>
          <thead>
            <tr>
              <th>Option</th>
              <th>Type</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>policy</code></td>
              <td><code>string</code></td>
              <td>Path to YAML file or inline YAML string (local mode)</td>
            </tr>
            <tr>
              <td><code>apiKey</code></td>
              <td><code>string</code></td>
              <td>SHIELD API key (cloud mode, required)</td>
            </tr>
            <tr>
              <td><code>agentId</code></td>
              <td><code>string</code></td>
              <td>Agent identifier; required in cloud mode</td>
            </tr>
            <tr>
              <td><code>apiUrl</code></td>
              <td><code>string</code></td>
              <td>SHIELD base URL. Default: <code>https://app.kvlar.io</code></td>
            </tr>
            <tr>
              <td><code>defaultOutcome</code></td>
              <td><code>&quot;allow&quot; | &quot;deny&quot;</code></td>
              <td>Outcome on network error. Default: <code>&quot;deny&quot;</code></td>
            </tr>
            <tr>
              <td><code>escalationTimeoutMs</code></td>
              <td><code>number</code></td>
              <td>Max ms to wait for human approval. Default: <code>300000</code></td>
            </tr>
            <tr>
              <td><code>pollIntervalMs</code></td>
              <td><code>number</code></td>
              <td>Escalation poll interval in ms. Default: <code>3000</code></td>
            </tr>
          </tbody>
        </table>

        <h2>
          <code>kvlar.evaluate(action)</code>
        </h2>
        <p>
          Evaluate an action against the policy. Never throws — always returns
          an <code>ActionResult</code>.
        </p>
        <CodeBlock code={evaluateCode} lang="typescript" />

        <h2>
          <code>kvlar.enforceOrThrow(action)</code>
        </h2>
        <p>
          Like <code>evaluate()</code> but throws on deny outcomes. In cloud
          mode, polls SHIELD until an escalation is resolved or times out.
        </p>
        <CodeBlock code={enforceCode} lang="typescript" />

        <h2>Error Classes</h2>
        <CodeBlock code={errorsCode} lang="typescript" />

        <h2>Interceptors</h2>
        <CodeBlock code={interceptorsCode} lang="typescript" />

        <div className="not-prose mt-8 flex gap-4">
          <Link
            href="/docs/sdk/openai"
            className="text-sm text-text-muted hover:text-text"
          >
            ← OpenAI Integration
          </Link>
          <Link
            href="/docs/sdk"
            className="ml-auto text-sm text-accent hover:underline"
          >
            SDK Home →
          </Link>
        </div>
      </article>
    </div>
  );
}
