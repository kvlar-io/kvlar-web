import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Getting started, policy reference, CLI reference, and architecture guide for Kvlar.",
};

function SideNav() {
  const sections = [
    { id: "getting-started", label: "Getting Started" },
    { id: "policy-reference", label: "Policy Reference" },
    { id: "server-policies", label: "Server Policies" },
    { id: "approval-webhooks", label: "Approval Webhooks" },
    { id: "health-checks", label: "Health Checks" },
    { id: "python-sdk", label: "Python SDK" },
    { id: "typescript-sdk", label: "TypeScript SDK" },
    { id: "audit-export", label: "Audit Export" },
    { id: "cli-reference", label: "CLI Reference" },
    { id: "architecture", label: "Architecture" },
    { id: "mcp-compatibility", label: "MCP Compatibility" },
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
            className="block py-1 text-sm text-accent transition-colors hover:text-text"
          >
            Python SDK →
          </Link>
        </div>
        <div className="mt-4 border-t border-border pt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
            Guides
          </p>
          <Link
            href="/docs/guides/claude-desktop"
            className="block py-1 text-sm text-accent transition-colors hover:text-text"
          >
            Claude Desktop →
          </Link>
          <Link
            href="/docs/guides/cursor"
            className="block py-1 text-sm text-accent transition-colors hover:text-text"
          >
            Cursor →
          </Link>
          <Link
            href="/docs/integrations"
            className="block py-1 text-sm text-accent transition-colors hover:text-text"
          >
            Integrations →
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default function DocsPage() {
  return (
    <div className="mx-auto flex max-w-6xl gap-12 px-6 py-16">
      <SideNav />
      <article className="prose min-w-0 max-w-3xl flex-1">
        <h1>Documentation</h1>

        {/* Getting Started */}
        <section id="getting-started">
          <h2>Getting Started</h2>
          <p>
            Kvlar is an open-source policy engine and runtime security layer for
            AI agents. It sits between your agent and its tools, evaluating every
            action against YAML-based security policies before execution.
          </p>

          <h3>Install (Rust CLI)</h3>
          <pre>
            <code>{`# Install from crates.io
cargo install kvlar-cli

# Or build from source
git clone https://github.com/kvlar-io/kvlar && cd kvlar
cargo build --release
# Binary at: target/release/kvlar`}</code>
          </pre>

          <h3>Install (TypeScript / Node.js SDK)</h3>
          <p>
            If you are building a Node.js agent or want to add policy enforcement
            without the Rust CLI, use the <code>kvlar</code> npm package:
          </p>
          <pre>
            <code>{`npm install kvlar
# or
pnpm add kvlar`}</code>
          </pre>
          <p>
            TypeScript types are included. No separate <code>@types/kvlar</code>{" "}
            package is needed. See the{" "}
            <a href="/docs/sdk">TypeScript SDK reference</a> and{" "}
            <a href="/docs/integrations">integration examples</a> for Anthropic
            and OpenAI quickstarts.
          </p>
          <pre>
            <code>{`import { Kvlar } from "kvlar";

// Local mode — no API key required
const kvlar = new Kvlar({ policy: "./policy.yaml" });

const result = await kvlar.evaluate({
  type: "tool_call",
  resource: "bash",
  parameters: { command: "ls -la" },
});

console.log(result.outcome); // "allow" | "deny" | "require_approval"

// Cloud mode — connect to SHIELD
const kvlarCloud = new Kvlar({
  apiKey: process.env.KVLAR_API_KEY,
  agentId: process.env.KVLAR_AGENT_ID,
});`}</code>
          </pre>

          <h3>Initialize a policy</h3>
          <pre>
            <code>{`# Create ~/.kvlar/policy.yaml from a starter template
kvlar init                          # default template (9 rules)
kvlar init --template strict        # strict — deny-heavy
kvlar init --template permissive    # permissive — allow-heavy
kvlar init --template filesystem    # @modelcontextprotocol/server-filesystem
kvlar init --template postgres      # @modelcontextprotocol/server-postgres
kvlar init --template github        # @modelcontextprotocol/server-github
kvlar init --template slack         # @modelcontextprotocol/server-slack
kvlar init --template shell         # Shell/exec MCP servers`}</code>
          </pre>

          <h3>Wrap your MCP servers</h3>
          <pre>
            <code>{`# Inject Kvlar into your MCP client config
kvlar wrap                       # auto-detect Claude Desktop or Cursor
kvlar wrap --dry-run             # preview changes
kvlar wrap --client cursor       # target Cursor
kvlar wrap --config ./mcp.json   # use a custom config file`}</code>
          </pre>
          <p>
            Restart your MCP client after wrapping. Every tool call now flows
            through Kvlar&apos;s policy engine.
          </p>

          <h3>Test your policy</h3>
          <pre>
            <code>{`# policy.test.yaml
policy: "../policy.yaml"
tests:
  - id: deny-bash
    action:
      resource: bash
    expect: deny
    rule: deny-shell

  - id: allow-read
    action:
      resource: read_file
    expect: allow`}</code>
          </pre>
          <pre>
            <code>{`kvlar test -f policy.test.yaml           # human output
kvlar test -f policy.test.yaml --verbose  # show passing tests
kvlar test -f policy.test.yaml --json     # JSON for CI`}</code>
          </pre>

          <h3>Unwrap (remove Kvlar)</h3>
          <pre>
            <code>{`kvlar unwrap  # restore original MCP server commands`}</code>
          </pre>
        </section>

        <hr />

        {/* Policy Reference */}
        <section id="policy-reference">
          <h2>Policy Reference</h2>

          <h3>Policy structure</h3>
          <p>A Kvlar policy is a YAML file with the following structure:</p>
          <pre>
            <code>{`name: my-policy
description: Security policy for my agent
version: "1.0"

rules:
  - id: rule-name
    description: Human-readable description
    match_on:
      action_types: ["tool_call"]
      resources: ["resource_name"]
      agent_ids: ["agent-*"]
    effect:
      type: allow | deny | require_approval
      reason: "Why this rule exists"`}</code>
          </pre>

          <h3>Rule matching</h3>
          <p>
            Rules are evaluated in order. The first matching rule determines the
            decision. If no rule matches, the action is <strong>denied</strong>{" "}
            (fail-closed).
          </p>

          <h4>Match fields</h4>
          <ul>
            <li>
              <code>resources</code> — Tool or resource names to match (e.g.,{" "}
              <code>&quot;read_file&quot;</code>,{" "}
              <code>&quot;delete_*&quot;</code>)
            </li>
            <li>
              <code>action_types</code> — Action type filter (e.g.,{" "}
              <code>&quot;tool_call&quot;</code>)
            </li>
            <li>
              <code>agent_ids</code> — Agent identity filter with glob support
            </li>
          </ul>

          <h4>Glob patterns</h4>
          <p>
            Match fields support glob/wildcard patterns:
          </p>
          <ul>
            <li>
              <code>*</code> — matches any characters (e.g.,{" "}
              <code>read_*</code> matches <code>read_file</code>,{" "}
              <code>read_text_file</code>)
            </li>
            <li>
              <code>?</code> — matches a single character
            </li>
            <li>
              <code>[abc]</code> — matches any character in the set
            </li>
            <li>
              <code>[!abc]</code> — matches any character NOT in the set
            </li>
          </ul>

          <h4>Parameter matching</h4>
          <p>
            Match on tool arguments using regex patterns or conditional
            expressions:
          </p>
          <pre>
            <code>{`# Regex pattern matching on parameters
match_on:
  resources: ["query"]
  parameters:
    sql: "(?i)\\\\bDROP\\\\b"    # matches SQL containing DROP

# Conditional expressions for advanced matching
match_on:
  resources: ["query"]
  conditions:
    - field: sql
      operator: contains
      value: "DROP"

# Available operators:
# equals, not_equals, contains, starts_with, ends_with,
# greater_than, less_than, exists, not_exists, one_of`}</code>
          </pre>

          <h3>Effects</h3>
          <table>
            <thead>
              <tr>
                <th>Effect</th>
                <th>Behavior</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>allow</code>
                </td>
                <td>Action is forwarded to the MCP server</td>
              </tr>
              <tr>
                <td>
                  <code>deny</code>
                </td>
                <td>
                  Action is blocked — error returned to agent with rule ID and
                  reason
                </td>
              </tr>
              <tr>
                <td>
                  <code>require_approval</code>
                </td>
                <td>Action is blocked pending human approval</td>
              </tr>
            </tbody>
          </table>

          <h3>Example: Filesystem policy</h3>
          <pre>
            <code>{`name: filesystem-demo
version: "1.0"

rules:
  - id: deny-delete
    match_on:
      resources: ["delete_directory"]
    effect:
      type: deny
      reason: "Directory deletion is blocked"

  - id: approve-write
    match_on:
      resources: ["write_file"]
    effect:
      type: require_approval
      reason: "File writes require human approval"

  - id: allow-reads
    match_on:
      resources: ["read_*"]
    effect:
      type: allow`}</code>
          </pre>

          <h3 id="server-policies">Server-specific policies</h3>
          <p>
            Kvlar ships curated policies for popular MCP servers. Each policy
            is designed around the actual tools exposed by that server.
          </p>
          <table>
            <thead>
              <tr>
                <th>Template</th>
                <th>Server</th>
                <th>Deny</th>
                <th>Approve</th>
                <th>Allow</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>postgres</code></td>
                <td>server-postgres</td>
                <td>DROP, TRUNCATE, ALTER, GRANT, REVOKE</td>
                <td>DELETE, UPDATE, INSERT, CREATE</td>
                <td>SELECT, read queries</td>
              </tr>
              <tr>
                <td><code>github</code></td>
                <td>server-github</td>
                <td>create_repository, fork_repository</td>
                <td>push_files, merge_pull_request</td>
                <td>get_*, list_*, search_*</td>
              </tr>
              <tr>
                <td><code>slack</code></td>
                <td>server-slack</td>
                <td>&mdash;</td>
                <td>post_message, reply_to_thread</td>
                <td>All read operations</td>
              </tr>
              <tr>
                <td><code>shell</code></td>
                <td>Shell/exec servers</td>
                <td>rm -rf, sudo, curl|bash</td>
                <td>mv, cp, pip/npm install</td>
                <td>ls, cat, grep, echo</td>
              </tr>
            </tbody>
          </table>

          <h3>Policy composition</h3>
          <p>
            Use the <code>extends</code> directive to compose policies. Your rules
            take priority (first-match wins), and base policy rules are appended
            after yours.
          </p>
          <pre>
            <code>{`name: my-custom-policy
version: "1.0"
extends:
  - postgres        # built-in template
  - ./extra.yaml    # file path

rules:
  # Your overrides go here — evaluated first
  - id: allow-inserts
    match_on:
      resources: ["query"]
      parameters:
        sql: "(?i)\\\\bINSERT\\\\b"
    effect:
      type: allow  # override postgres template's require_approval`}</code>
          </pre>
          <p>
            Available built-in names: <code>default</code>, <code>strict</code>,{" "}
            <code>permissive</code>, <code>filesystem</code>,{" "}
            <code>postgres</code>, <code>github</code>, <code>slack</code>,{" "}
            <code>shell</code>.
          </p>
        </section>

        <hr />

        {/* Approval Webhooks */}
        <section id="approval-webhooks">
          <h2>Approval Webhooks</h2>
          <p>
            When a policy rule uses <code>require_approval</code>, the proxy can
            route the decision to an external system via HTTP webhooks. This enables
            human-in-the-loop workflows with Slack, email, or custom approval UIs.
          </p>

          <h3>How it works</h3>
          <p>
            When a tool call matches a <code>require_approval</code> rule, the proxy
            sends a POST request to your webhook URL with the approval request:
          </p>
          <pre>
            <code>{`POST https://approvals.internal/kvlar
Content-Type: application/json

{
  "tool_name": "query",
  "arguments": {"sql": "DELETE FROM users WHERE id = 5"},
  "matched_rule": "approve-data-modification",
  "request_id": "req_abc123",
  "timestamp": "2026-03-05T10:30:00Z"
}`}</code>
          </pre>

          <h3>Webhook response</h3>
          <p>Your webhook responds with an approval decision:</p>
          <pre>
            <code>{`// Approved
{"decision": "approved"}

// Denied (with optional reason)
{"decision": "denied", "reason": "Not allowed during peak hours"}`}</code>
          </pre>

          <h3>Configuring the webhook</h3>
          <p>
            The webhook backend is configured programmatically via the Rust API.
            CLI integration is coming in a future release.
          </p>
          <pre>
            <code>{`use kvlar_proxy::WebhookApprovalBackend;
use std::time::Duration;

let backend = WebhookApprovalBackend::new(
    "https://approvals.internal/kvlar",
    Duration::from_secs(300), // 5 min timeout for human review
);`}</code>
          </pre>

          <h3>Designing approval rules</h3>
          <p>
            Reserve <code>require_approval</code> for actions that have real
            consequences but aren&apos;t categorically dangerous — data mutations,
            sending messages, modifying configuration. Actions that are always
            dangerous should be <code>deny</code>. Actions that are always safe
            should be <code>allow</code>.
          </p>
        </section>

        <hr />

        {/* Health Checks */}
        <section id="health-checks">
          <h2>Health Checks</h2>
          <p>
            The proxy includes a built-in HTTP health endpoint for liveness probes
            (Docker, Kubernetes, load balancers).
          </p>

          <h3>Enable the health endpoint</h3>
          <pre>
            <code>{`# CLI flag
kvlar proxy --stdio --policy policy.yaml --health 127.0.0.1:9101 -- npx server-name

# Or in proxy config YAML
health_addr: "127.0.0.1:9101"`}</code>
          </pre>

          <h3>Response format</h3>
          <pre>
            <code>{`GET /health HTTP/1.1

{
  "status": "ok",
  "uptime_secs": 3600,
  "policy_loaded": true,
  "rules_count": 14,
  "requests_evaluated": 1247,
  "requests_allowed": 1189,
  "requests_denied": 42,
  "requests_approval": 16,
  "version": "0.3.0"
}`}</code>
          </pre>

          <h3>Docker health check</h3>
          <pre>
            <code>{`HEALTHCHECK --interval=30s --timeout=3s \\
  CMD curl -f http://localhost:9101/health || exit 1`}</code>
          </pre>

          <h3>Kubernetes liveness probe</h3>
          <pre>
            <code>{`livenessProbe:
  httpGet:
    path: /health
    port: 9101
  initialDelaySeconds: 5
  periodSeconds: 30`}</code>
          </pre>
        </section>

        <hr />

        {/* Python SDK */}
        <section id="python-sdk">
          <h2>Python SDK</h2>
          <p>
            The Python SDK wraps the <code>kvlar</code> CLI binary, providing
            a native Python interface for policy evaluation, validation, and
            testing.
          </p>

          <h3>Installation</h3>
          <pre>
            <code>{`pip install kvlar

# Requires the kvlar CLI binary on PATH
cargo install kvlar-cli`}</code>
          </pre>

          <h3>Evaluate an action</h3>
          <pre>
            <code>{`from kvlar import KvlarEngine, Decision

engine = KvlarEngine()

result = engine.evaluate(
    policy="policy.yaml",
    resource="query",
    parameters={"sql": "DROP TABLE users"}
)

if result.decision == Decision.DENY:
    print(f"Blocked: {result.reason}")
elif result.decision == Decision.ALLOW:
    print("Action allowed")
elif result.decision == Decision.REQUIRE_APPROVAL:
    print("Needs human approval")`}</code>
          </pre>

          <h3>Validate a policy</h3>
          <pre>
            <code>{`from kvlar import KvlarEngine, KvlarError

engine = KvlarEngine()

try:
    engine.validate("policy.yaml")
    print("Policy is valid")
except KvlarError as e:
    print(f"Invalid: {e}")`}</code>
          </pre>

          <h3>Run test suites</h3>
          <pre>
            <code>{`result = engine.test_policy("tests.yaml")
print(f"{result.passed}/{result.total} tests passed")
print(f"All passed: {result.all_passed}")`}</code>
          </pre>
        </section>

        <hr />

        {/* TypeScript SDK */}
        <section id="typescript-sdk">
          <h2>TypeScript SDK</h2>
          <p>
            The <code>kvlar</code> npm package provides a pure TypeScript runtime
            security SDK for AI agents. It supports two modes:{" "}
            <strong>local mode</strong> (YAML policy file, no server required)
            and <strong>cloud mode</strong> (connects to{" "}
            <a href="https://app.kvlar.io">SHIELD</a> for centralized policy
            management and human escalation).
          </p>

          <h3>Installation</h3>
          <pre>
            <code>{`npm install kvlar`}</code>
          </pre>

          <h3>Local mode — YAML policy file</h3>
          <p>Evaluate actions against a local policy file. No API key required.</p>
          <pre>
            <code>{`import { Kvlar, KvlarDeniedError } from "kvlar";

const kvlar = new Kvlar({ policy: "./policy.yaml" });

const result = await kvlar.evaluate({
  type: "tool_call",
  resource: "bash",
  parameters: { command: "ls -la" },
});

if (result.outcome === "deny") {
  console.log("Blocked:", result.reason);
}

// Throw automatically on deny
try {
  await kvlar.enforceOrThrow({ type: "tool_call", resource: "bash" });
} catch (err) {
  if (err instanceof KvlarDeniedError) {
    console.error("Action denied:", err.message);
  }
}`}</code>
          </pre>

          <h3>Cloud mode — SHIELD integration</h3>
          <p>
            Connect to SHIELD for centralized policy management, audit logs,
            and human-in-the-loop escalation.
          </p>
          <pre>
            <code>{`import { Kvlar, KvlarDeniedError, KvlarEscalationError } from "kvlar";

const kvlar = new Kvlar({
  apiKey: "kvlar_sk_...",      // from app.kvlar.io/settings/api-keys
  agentId: "your-agent-id",    // UUID from SHIELD agent registry
  defaultOutcome: "deny",       // fail-closed if SHIELD is unreachable
  escalationTimeoutMs: 300_000, // wait up to 5 min for human approval
});

try {
  const result = await kvlar.enforceOrThrow({
    type: "tool_call",
    resource: "send_email",
    parameters: { to: "cto@company.com" },
  });
  console.log("Allowed, escalation id:", result.escalationId);
} catch (err) {
  if (err instanceof KvlarDeniedError) {
    console.log("Denied:", err.message);
  } else if (err instanceof KvlarEscalationError) {
    console.log("Escalation timed out");
  }
}`}</code>
          </pre>

          <h3>Policy format (local mode)</h3>
          <pre>
            <code>{`name: my-policy
version: "1.0"
default_outcome: deny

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
    tools: ["read_file", "search"]`}</code>
          </pre>

          <h3>Condition operators</h3>
          <table>
            <thead>
              <tr>
                <th>Operator</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>eq</code></td><td>Exact equality</td></tr>
              <tr><td><code>neq</code></td><td>Not equal</td></tr>
              <tr><td><code>contains</code></td><td>String contains substring</td></tr>
              <tr><td><code>starts_with</code></td><td>String starts with prefix</td></tr>
              <tr><td><code>ends_with</code></td><td>String ends with suffix</td></tr>
              <tr><td><code>matches</code></td><td>Regex match</td></tr>
              <tr><td><code>in</code></td><td>Value in list</td></tr>
              <tr><td><code>not_in</code></td><td>Value not in list</td></tr>
              <tr><td><code>in_domain</code></td><td>URL hostname matches domain</td></tr>
              <tr><td><code>not_in_domain</code></td><td>URL hostname does not match domain</td></tr>
            </tbody>
          </table>

          <h3>Anthropic SDK integration</h3>
          <pre>
            <code>{`import Anthropic from "@anthropic-ai/sdk";
import { Kvlar, AnthropicInterceptor } from "kvlar";

const kvlar = new Kvlar({ policy: "./policy.yaml" });
const interceptor = new AnthropicInterceptor(kvlar);
const wrapped = interceptor.wrap(new Anthropic() as any);

// tool_use blocks are evaluated before returning
const response = await wrapped.messages.create({ ... });
const toolResults = (response as any)._kvlarToolResults;`}</code>
          </pre>

          <h3>OpenAI SDK integration</h3>
          <pre>
            <code>{`import OpenAI from "openai";
import { Kvlar, OpenAIInterceptor } from "kvlar";

const kvlar = new Kvlar({ policy: "./policy.yaml" });
const interceptor = new OpenAIInterceptor(kvlar);
const wrapped = interceptor.wrap(new OpenAI() as any);

const response = await wrapped.chat.completions.create({ ... });
const toolResults = (response as any)._kvlarToolResults;`}</code>
          </pre>

          <h3>API reference</h3>
          <table>
            <thead>
              <tr>
                <th>Method</th>
                <th>Returns</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>kvlar.evaluate(action)</code></td>
                <td><code>{"Promise<{ outcome, ruleId?, reason?, escalationId? }>"}</code></td>
              </tr>
              <tr>
                <td><code>kvlar.enforceOrThrow(action)</code></td>
                <td>Same, but throws <code>KvlarDeniedError</code> on deny</td>
              </tr>
            </tbody>
          </table>

          <p>
            Full source and examples on{" "}
            <a
              href="https://github.com/hextrot/kvlar-sdk"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            .
          </p>
        </section>

        <hr />

        {/* Audit Export */}
        <section id="audit-export">
          <h2>Audit Export</h2>
          <p>
            Export audit logs from the Kvlar proxy in SIEM-compatible formats.
            Supports JSONL, CEF (Common Event Format), and CSV with flexible
            filtering by time range, outcome, resource, and agent.
          </p>

          <h3>Export to CEF (Splunk, ArcSight, QRadar)</h3>
          <pre>
            <code>{`# Export all events as CEF
kvlar audit export -f audit.jsonl --format cef

# Export denied events from the last 24 hours
kvlar audit export -f audit.jsonl --format cef \\
  --outcome denied \\
  --since 2026-03-04T00:00:00Z

# Export to file
kvlar audit export -f audit.jsonl --format cef -o export.cef`}</code>
          </pre>

          <h3>Export to CSV</h3>
          <pre>
            <code>{`# Export all events as CSV
kvlar audit export -f audit.jsonl --format csv -o audit.csv

# Filter by resource and agent
kvlar audit export -f audit.jsonl --format csv \\
  --resource bash --agent agent-1`}</code>
          </pre>

          <h3>Audit statistics</h3>
          <pre>
            <code>{`kvlar audit stats -f audit.jsonl

# Output:
# Audit Log Summary
# ─────────────────
# Events:   1,247
# Period:   2026-03-01 09:15 → 2026-03-04 17:42
#
# Outcomes:
#   Allowed:          892
#   Denied:           301
#   Pending Approval: 54
#
# Top Resources:
#   read_file            412
#   bash                 301
#   query                198`}</code>
          </pre>

          <h3>Supported formats</h3>
          <table>
            <thead>
              <tr>
                <th>Format</th>
                <th>Flag</th>
                <th>Use case</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>JSONL</td>
                <td><code>--format jsonl</code></td>
                <td>Splunk, Datadog, Elastic, custom pipelines</td>
              </tr>
              <tr>
                <td>CEF</td>
                <td><code>--format cef</code></td>
                <td>ArcSight, QRadar, Splunk Enterprise Security</td>
              </tr>
              <tr>
                <td>CSV</td>
                <td><code>--format csv</code></td>
                <td>Spreadsheets, data analysis, reporting</td>
              </tr>
            </tbody>
          </table>

          <h3>Filter options</h3>
          <table>
            <thead>
              <tr>
                <th>Flag</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>--since</code></td>
                <td>Events after this time (RFC 3339)</td>
              </tr>
              <tr>
                <td><code>--until</code></td>
                <td>Events before this time (RFC 3339)</td>
              </tr>
              <tr>
                <td><code>--outcome</code></td>
                <td>Filter by outcome: allowed, denied, pending_approval</td>
              </tr>
              <tr>
                <td><code>--resource</code></td>
                <td>Filter by resource (substring match)</td>
              </tr>
              <tr>
                <td><code>--agent</code></td>
                <td>Filter by agent ID (substring match)</td>
              </tr>
            </tbody>
          </table>
        </section>

        <hr />

        {/* CLI Reference */}
        <section id="cli-reference">
          <h2>CLI Reference</h2>
          <table>
            <thead>
              <tr>
                <th>Command</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>kvlar init</code>
                </td>
                <td>
                  Create a starter policy file (<code>~/.kvlar/policy.yaml</code>)
                </td>
              </tr>
              <tr>
                <td>
                  <code>kvlar wrap</code>
                </td>
                <td>Inject Kvlar proxy into MCP client config</td>
              </tr>
              <tr>
                <td>
                  <code>kvlar unwrap</code>
                </td>
                <td>Remove Kvlar wrapping, restore original commands</td>
              </tr>
              <tr>
                <td>
                  <code>kvlar test</code>
                </td>
                <td>Run policy test suites</td>
              </tr>
              <tr>
                <td>
                  <code>kvlar validate</code>
                </td>
                <td>Validate a policy YAML file</td>
              </tr>
              <tr>
                <td>
                  <code>kvlar evaluate</code>
                </td>
                <td>Evaluate a single action against a policy</td>
              </tr>
              <tr>
                <td>
                  <code>kvlar inspect</code>
                </td>
                <td>Show policy summary (rules, effects)</td>
              </tr>
              <tr>
                <td>
                  <code>kvlar schema</code>
                </td>
                <td>Export JSON Schema for policy validation</td>
              </tr>
              <tr>
                <td>
                  <code>kvlar proxy</code>
                </td>
                <td>Start the MCP security proxy (stdio or TCP)</td>
              </tr>
              <tr>
                <td>
                  <code>kvlar audit export</code>
                </td>
                <td>Export audit logs (JSONL, CEF, CSV) with filtering</td>
              </tr>
              <tr>
                <td>
                  <code>kvlar audit stats</code>
                </td>
                <td>Show audit log summary statistics</td>
              </tr>
            </tbody>
          </table>

          <h3>kvlar init</h3>
          <pre>
            <code>{`kvlar init [--template <name>] [--dir <path>]

Templates: default, strict, permissive, filesystem,
           postgres, github, slack, shell
Output: ~/.kvlar/policy.yaml (or --dir)`}</code>
          </pre>

          <h3>kvlar wrap</h3>
          <pre>
            <code>{`kvlar wrap [--client <name>] [--config <path>] [--dry-run]

Clients: claude-desktop (default), cursor
Options:
  --dry-run    Preview changes without writing
  --client     Target a specific MCP client
  --config     Path to MCP client config file
  --policy     Policy file (default: ~/.kvlar/policy.yaml)
  --only       Wrap only specific servers
  --skip       Skip specific servers`}</code>
          </pre>

          <h3>kvlar test</h3>
          <pre>
            <code>{`kvlar test -f <test-file> [--policy <file>] [--json] [--verbose]

Options:
  -f, --file     Test suite YAML file (required)
  --policy       Override policy file path
  --json         JSON output for CI
  --verbose      Show passing tests`}</code>
          </pre>

          <h3>kvlar proxy</h3>
          <pre>
            <code>{`kvlar proxy [--policy <file>] [--stdio] [--watch] [--port <n>] [--health <addr>] -- <upstream-command> [args...]

Options:
  --policy    Policy file (default: ~/.kvlar/policy.yaml)
  --stdio     Stdio transport mode (for MCP clients)
  --watch     Watch policy files and reload on change
  --port      TCP port (default: 3000)
  --health    Health check endpoint (e.g., 127.0.0.1:9101)
  --          Upstream MCP server command (stdio mode)`}</code>
          </pre>

          <h3>Policy hot-reload</h3>
          <p>
            Use <code>--watch</code> to automatically reload policies when the
            YAML file changes. No proxy restart needed.
          </p>
          <pre>
            <code>{`# Start proxy with hot-reload
kvlar proxy --stdio --policy policy.yaml --watch -- npx server-name

# Edit policy.yaml in your editor — changes apply instantly
# If the new policy has errors, the old policy stays active`}</code>
          </pre>
          <p>
            Hot-reload uses filesystem watching with debouncing. All reload
            messages go to stderr, so they&apos;re safe in stdio mode. You can
            also enable it via <code>hot_reload: true</code> in a proxy config
            file.
          </p>
        </section>

        <hr />

        {/* Architecture */}
        <section id="architecture">
          <h2>Architecture</h2>
          <pre>
            <code>{`Agent ──stdio/TCP──► kvlar-proxy ──stdio/TCP──► MCP Tool Server
                         │
                    kvlar-core (policy evaluation)
                         │
                    kvlar-audit (structured logging)`}</code>
          </pre>

          <h3>Crates</h3>
          <table>
            <thead>
              <tr>
                <th>Crate</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>kvlar-core</code>
                </td>
                <td>
                  Policy engine — pure logic, no I/O, fully deterministic
                </td>
              </tr>
              <tr>
                <td>
                  <code>kvlar-proxy</code>
                </td>
                <td>
                  MCP security proxy — intercepts and evaluates tool calls
                </td>
              </tr>
              <tr>
                <td>
                  <code>kvlar-audit</code>
                </td>
                <td>Structured audit logging — JSONL and human output</td>
              </tr>
              <tr>
                <td>
                  <code>kvlar-cli</code>
                </td>
                <td>CLI tool — 9 commands for policy management and proxy</td>
              </tr>
            </tbody>
          </table>

          <h3>Design principles</h3>
          <ul>
            <li>
              <strong>Fail-closed</strong> — deny if no rule matches (ADR-001)
            </li>
            <li>
              <strong>YAML policies</strong> — human-readable,
              version-controllable (ADR-002)
            </li>
            <li>
              <strong>Pure core</strong> — kvlar-core has zero I/O, fully
              deterministic (ADR-003)
            </li>
            <li>
              <strong>Stdio MITM</strong> — proxy spawns upstream server as
              child process (ADR-004)
            </li>
          </ul>
        </section>

        <hr />

        {/* MCP Compatibility */}
        <section id="mcp-compatibility">
          <h2>MCP Compatibility</h2>
          <table>
            <thead>
              <tr>
                <th>Property</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Spec version</td>
                <td>2024-11-05</td>
              </tr>
              <tr>
                <td>Transport</td>
                <td>stdio (primary), TCP</td>
              </tr>
              <tr>
                <td>Protocol</td>
                <td>JSON-RPC 2.0 over newline-delimited JSON</td>
              </tr>
              <tr>
                <td>Tested with</td>
                <td>
                  Claude Desktop, Cursor, server-filesystem, server-postgres,
                  server-github, server-slack
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </article>
    </div>
  );
}
