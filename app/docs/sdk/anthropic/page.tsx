import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "../components/CodeBlock";
import { SdkSideNav } from "../components/SdkSideNav";

export const metadata: Metadata = {
  title: "Anthropic Integration — Kvlar TypeScript SDK",
  description:
    "Wrap the Anthropic client with kvlar to intercept and enforce policies on every tool_use block.",
};

const installCode = `npm install kvlar @anthropic-ai/sdk`;

const basicCode = `import Anthropic from "@anthropic-ai/sdk";
import { Kvlar, AnthropicInterceptor } from "kvlar";

const kvlar = new Kvlar({ policy: "./policy.yaml" });
const client = new Anthropic();
const interceptor = new AnthropicInterceptor(kvlar);
const wrapped = interceptor.wrap(client as any);

const response = await wrapped.messages.create({
  model: "claude-opus-4-5",
  max_tokens: 1024,
  tools: [
    {
      name: "bash",
      description: "Run a bash command",
      input_schema: {
        type: "object",
        properties: { command: { type: "string" } },
        required: ["command"],
      },
    },
  ],
  messages: [{ role: "user", content: "List files in /tmp" }],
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
}`;

const cloudCode = `import Anthropic from "@anthropic-ai/sdk";
import { Kvlar, AnthropicInterceptor } from "kvlar";

// Cloud mode: policies enforced by SHIELD
const kvlar = new Kvlar({
  apiKey: process.env.KVLAR_API_KEY!,
  agentId: process.env.KVLAR_AGENT_ID!,
  defaultOutcome: "deny",
  escalationTimeoutMs: 300_000,
});

const client = new Anthropic();
const interceptor = new AnthropicInterceptor(kvlar);
const wrapped = interceptor.wrap(client as any);

// Blocked tools are replaced with a denial message in the response.
// require_approval tools will poll SHIELD until a human decides.
const response = await wrapped.messages.create({
  model: "claude-opus-4-5",
  max_tokens: 1024,
  tools: [...],
  messages: [...],
});`;

const behaviorCode = `// Allowed tool_use blocks pass through unchanged.
// Blocked tool_use blocks have their content replaced:
{
  type: "tool_use",
  id: "toolu_xxx",
  name: "bash",
  input: { command: "rm -rf /" },
  // content is replaced with denial message:
  // "[kvlar] Tool call 'bash' was blocked (outcome: deny)"
}`;

export default function AnthropicPage() {
  return (
    <div className="mx-auto flex max-w-6xl gap-12 px-6 py-16">
      <SdkSideNav currentPage="/docs/sdk/anthropic" />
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
          <span>Anthropic Integration</span>
        </div>

        <h1>Anthropic SDK Integration</h1>
        <p>
          <code>AnthropicInterceptor</code> wraps the Anthropic client so that
          every <code>tool_use</code> block in a response is evaluated against
          your kvlar policy before being returned to your code.
        </p>

        <h2>Installation</h2>
        <CodeBlock code={installCode} lang="bash" />

        <h2>Basic Usage (Local Mode)</h2>
        <p>
          Use a local YAML policy file — no API key or network required. Ideal
          for development and testing.
        </p>
        <CodeBlock code={basicCode} lang="typescript" />

        <h2>Cloud Mode</h2>
        <p>
          Connect to SHIELD for centralized policy management, audit trails, and
          human escalation.
        </p>
        <CodeBlock code={cloudCode} lang="typescript" />

        <h2>How Blocking Works</h2>
        <p>
          When a tool call is blocked, the interceptor replaces the{" "}
          <code>tool_use</code> block content with a denial message. Your agent
          loop sees the response as normal — you inspect{" "}
          <code>_kvlarToolResults</code> to check which tools were blocked.
        </p>
        <CodeBlock code={behaviorCode} lang="typescript" />

        <h2>Result Shape</h2>
        <p>
          Each entry in <code>_kvlarToolResults</code> has:
        </p>
        <ul>
          <li>
            <code>toolName</code> — the tool name from the{" "}
            <code>tool_use</code> block.
          </li>
          <li>
            <code>outcome</code> —{" "}
            <code>&quot;allow&quot; | &quot;deny&quot; | &quot;require_approval&quot;</code>.
          </li>
          <li>
            <code>blocked</code> — <code>true</code> if the tool call was
            denied or timed out.
          </li>
        </ul>

        <div className="not-prose mt-8 flex gap-4">
          <Link
            href="/docs/sdk/cloud-mode"
            className="text-sm text-text-muted hover:text-text"
          >
            ← Cloud Mode
          </Link>
          <Link
            href="/docs/sdk/openai"
            className="ml-auto text-sm text-accent hover:underline"
          >
            OpenAI Integration →
          </Link>
        </div>
      </article>
    </div>
  );
}
