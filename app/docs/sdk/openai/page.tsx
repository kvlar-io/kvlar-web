import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "../components/CodeBlock";
import { SdkSideNav } from "../components/SdkSideNav";

export const metadata: Metadata = {
  title: "OpenAI Integration — Kvlar TypeScript SDK",
  description:
    "Wrap the OpenAI client with kvlar to intercept and enforce policies on every tool_call in chat completions.",
};

const installCode = `npm install kvlar openai`;

const basicCode = `import OpenAI from "openai";
import { Kvlar, OpenAIInterceptor } from "kvlar";

const kvlar = new Kvlar({ policy: "./policy.yaml" });
const client = new OpenAI();
const interceptor = new OpenAIInterceptor(kvlar);
const wrapped = interceptor.wrap(client as any);

const response = await wrapped.chat.completions.create({
  model: "gpt-4o",
  tools: [
    {
      type: "function",
      function: {
        name: "bash",
        description: "Run a bash command",
        parameters: {
          type: "object",
          properties: { command: { type: "string" } },
          required: ["command"],
        },
      },
    },
  ],
  messages: [{ role: "user", content: "List files in /tmp" }],
});

// _kvlarToolResults contains per-tool evaluation results
const toolResults = (response as any)._kvlarToolResults as Array<{
  tool_call_id: string;
  content: string;     // denial message if blocked
  blocked: boolean;
}>;

for (const r of toolResults) {
  if (r.blocked) {
    console.log(\`Tool call \${r.tool_call_id} was blocked\`);
    console.log("Reason:", r.content);
  }
}`;

const cloudCode = `import OpenAI from "openai";
import { Kvlar, OpenAIInterceptor } from "kvlar";

// Cloud mode: policies enforced by SHIELD
const kvlar = new Kvlar({
  apiKey: process.env.KVLAR_API_KEY!,
  agentId: process.env.KVLAR_AGENT_ID!,
  defaultOutcome: "deny",
  escalationTimeoutMs: 300_000,
});

const client = new OpenAI();
const interceptor = new OpenAIInterceptor(kvlar);
const wrapped = interceptor.wrap(client as any);

// Blocked tools are replaced with denial messages.
// require_approval tools poll SHIELD until a human decides.
const response = await wrapped.chat.completions.create({
  model: "gpt-4o",
  tools: [...],
  messages: [...],
});`;

const behaviorCode = `// Allowed tool_calls pass through unchanged.
// Blocked tool_calls have their arguments replaced with a denial message.
// The finish_reason remains "tool_calls" so your agent loop handles it normally.

// Check which calls were blocked:
const toolResults = (response as any)._kvlarToolResults;
// [
//   {
//     tool_call_id: "call_abc123",
//     content: "[kvlar] Tool call 'bash' was blocked (outcome: deny)",
//     blocked: true,
//   }
// ]`;

export default function OpenAIPage() {
  return (
    <div className="mx-auto flex max-w-6xl gap-12 px-6 py-16">
      <SdkSideNav currentPage="/docs/sdk/openai" />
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
          <span>OpenAI Integration</span>
        </div>

        <h1>OpenAI SDK Integration</h1>
        <p>
          <code>OpenAIInterceptor</code> wraps the OpenAI client and evaluates
          every <code>tool_calls</code> entry in a chat completion response
          against your kvlar policy before returning to your code.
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
          When a tool call is blocked, its arguments are replaced with a denial
          message in the response. The <code>finish_reason</code> remains{" "}
          <code>&quot;tool_calls&quot;</code> so your agent loop handles it
          normally — check <code>_kvlarToolResults</code> to identify blocked
          calls.
        </p>
        <CodeBlock code={behaviorCode} lang="typescript" />

        <h2>Result Shape</h2>
        <p>
          Each entry in <code>_kvlarToolResults</code> has:
        </p>
        <ul>
          <li>
            <code>tool_call_id</code> — the OpenAI tool call ID.
          </li>
          <li>
            <code>content</code> — denial message if blocked, empty string if
            allowed.
          </li>
          <li>
            <code>blocked</code> — <code>true</code> if the tool call was
            denied or timed out.
          </li>
        </ul>

        <div className="not-prose mt-8 flex gap-4">
          <Link
            href="/docs/sdk/anthropic"
            className="text-sm text-text-muted hover:text-text"
          >
            ← Anthropic Integration
          </Link>
          <Link
            href="/docs/sdk/api-reference"
            className="ml-auto text-sm text-accent hover:underline"
          >
            API Reference →
          </Link>
        </div>
      </article>
    </div>
  );
}
