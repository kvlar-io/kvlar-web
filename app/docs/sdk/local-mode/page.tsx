import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "../components/CodeBlock";
import { SdkSideNav } from "../components/SdkSideNav";

export const metadata: Metadata = {
  title: "Local Mode — Kvlar TypeScript SDK",
  description:
    "Evaluate tool calls against a local YAML policy file with no API key or network required.",
};

const basicCode = `import { Kvlar, KvlarDeniedError } from "kvlar";

const kvlar = new Kvlar({ policy: "./policy.yaml" });

// evaluate() — never throws, returns result object
const result = await kvlar.evaluate({
  type: "tool_call",
  resource: "bash",
  parameters: { command: "ls -la" },
});

console.log(result.outcome);  // "allow" | "deny" | "require_approval"
console.log(result.ruleId);   // matched rule ID, if any
console.log(result.reason);   // rule reason, if any

// enforceOrThrow() — throws KvlarDeniedError on deny
try {
  await kvlar.enforceOrThrow({
    type: "tool_call",
    resource: "bash",
    parameters: { command: "rm -rf /" },
  });
} catch (err) {
  if (err instanceof KvlarDeniedError) {
    console.error("Blocked:", err.message);
    console.error("Rule:", err.ruleId);
  }
}`;

const inlineCode = `const kvlar = new Kvlar({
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
});`;

const policyCode = `name: my-policy
version: "1.0"
default_outcome: deny   # applies when no rule matches

rules:
  - id: deny-shell
    effect: deny
    tools: ["bash", "shell"]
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
    tools: ["read_file", "read_*", "search"]`;

const operatorsCode = `conditions:
  - field: parameters.command
    operator: contains
    value: "rm -rf"

  - field: parameters.url
    operator: not_in_domain
    value: "company.internal"`;

export default function LocalModePage() {
  return (
    <div className="mx-auto flex max-w-6xl gap-12 px-6 py-16">
      <SdkSideNav currentPage="/docs/sdk/local-mode" />
      <article className="prose min-w-0 max-w-3xl flex-1">
        <div className="mb-4 text-sm text-text-muted">
          <Link href="/docs" className="hover:text-text">Docs</Link>
          {" / "}
          <Link href="/docs/sdk" className="hover:text-text">TypeScript SDK</Link>
          {" / "}
          <span>Local Mode</span>
        </div>

        <h1>Local Mode</h1>
        <p>
          Evaluate tool calls against a local YAML policy file. No network
          calls, no API key required. Entirely offline. Ideal for development,
          CI, and open-source agents.
        </p>

        <h2>Basic Usage</h2>
        <CodeBlock code={basicCode} lang="typescript" />

        <h2>Inline Policy</h2>
        <p>
          Pass a YAML string directly instead of a file path — useful for
          tests and embedding policies in code:
        </p>
        <CodeBlock code={inlineCode} lang="typescript" />

        <h2>Policy Format</h2>
        <p>
          Policy files are YAML. Rules are evaluated in order —{" "}
          <strong>first match wins.</strong> If no rule matches,{" "}
          <code>default_outcome</code> is applied (defaults to{" "}
          <code>deny</code> if omitted).
        </p>
        <CodeBlock code={policyCode} lang="yaml" />

        <h2>Condition Operators</h2>
        <p>
          Use <code>conditions</code> to match on tool parameters.{" "}
          <code>field</code> uses dot notation (e.g.{" "}
          <code>parameters.url</code>, <code>parameters.command</code>).
        </p>
        <CodeBlock code={operatorsCode} lang="yaml" />

        <table>
          <thead>
            <tr>
              <th>Operator</th>
              <th>Description</th>
              <th>Example value</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>eq</code></td><td>Exact equality</td><td><code>&quot;production&quot;</code></td></tr>
            <tr><td><code>neq</code></td><td>Not equal</td><td><code>&quot;staging&quot;</code></td></tr>
            <tr><td><code>contains</code></td><td>String contains substring</td><td><code>&quot;DROP&quot;</code></td></tr>
            <tr><td><code>starts_with</code></td><td>String starts with prefix</td><td><code>&quot;/prod/&quot;</code></td></tr>
            <tr><td><code>ends_with</code></td><td>String ends with suffix</td><td><code>&quot;.env&quot;</code></td></tr>
            <tr><td><code>matches</code></td><td>Regex match</td><td><code>&quot;(?i)\\bDROP\\b&quot;</code></td></tr>
            <tr><td><code>in</code></td><td>Value in list</td><td><code>[&quot;admin&quot;, &quot;root&quot;]</code></td></tr>
            <tr><td><code>not_in</code></td><td>Value not in list</td><td><code>[&quot;read&quot;, &quot;list&quot;]</code></td></tr>
            <tr><td><code>in_domain</code></td><td>URL hostname matches domain</td><td><code>&quot;company.internal&quot;</code></td></tr>
            <tr><td><code>not_in_domain</code></td><td>URL hostname does not match domain</td><td><code>&quot;company.internal&quot;</code></td></tr>
          </tbody>
        </table>

        <div className="not-prose mt-8 flex gap-4">
          <Link href="/docs/sdk/overview" className="text-sm text-text-muted hover:text-text">
            ← Overview
          </Link>
          <Link href="/docs/sdk/cloud-mode" className="ml-auto text-sm text-accent hover:underline">
            Cloud Mode →
          </Link>
        </div>
      </article>
    </div>
  );
}
