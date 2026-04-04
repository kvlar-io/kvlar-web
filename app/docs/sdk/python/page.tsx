import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Python SDK — Kvlar Documentation",
  description:
    "kvlar Python package: local mode policy enforcement, cloud mode SHIELD integration, evaluate() and enforce_or_throw() API reference.",
};

function SideNav() {
  const sections = [
    { id: "overview", label: "Overview" },
    { id: "installation", label: "Installation" },
    { id: "local-mode", label: "Local Mode" },
    { id: "cloud-mode", label: "Cloud Mode" },
    { id: "policy-format", label: "Policy Format" },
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
            className="block py-1 text-sm text-text-muted transition-colors hover:text-text"
          >
            TypeScript SDK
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

export default function PythonSdkDocsPage() {
  return (
    <div className="mx-auto flex max-w-6xl gap-12 px-6 py-16">
      <SideNav />
      <article className="prose min-w-0 max-w-3xl flex-1">
        <h1>Python SDK</h1>

        {/* Overview */}
        <section id="overview">
          <h2>Overview</h2>
          <p>
            The <code>kvlar</code> Python package is a runtime security SDK for
            AI agents. It enforces YAML-based policies on every tool call before
            execution — with no external server required in local mode.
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
            <code>{`pip install kvlar`}</code>
          </pre>
          <p>
            Requires Python 3.9+. Type stubs are included — no separate{" "}
            <code>kvlar-stubs</code> package needed.
          </p>
        </section>

        <hr />

        {/* Local Mode */}
        <section id="local-mode">
          <h2>Local Mode</h2>
          <p>
            Evaluate actions against a local YAML policy file. No network calls,
            no API key required.
          </p>

          <h3>Quickstart</h3>
          <pre>
            <code>{`from kvlar import Kvlar, KvlarDeniedError

kvlar = Kvlar(policy="./policy.yaml")

# evaluate() — returns result dict, never raises
result = kvlar.evaluate(
    resource="bash",
    parameters={"command": "ls -la"},
)

print(result["outcome"])   # "allow" | "deny" | "require_approval"
print(result["rule_id"])   # matched rule ID, if any
print(result["reason"])    # rule reason, if any`}</code>
          </pre>

          <h3>enforce_or_throw()</h3>
          <p>
            Use <code>enforce_or_throw()</code> to raise an exception when a
            tool call is denied, making it easy to block execution inline:
          </p>
          <pre>
            <code>{`from kvlar import Kvlar, KvlarDeniedError

kvlar = Kvlar(policy="./policy.yaml")

try:
    result = kvlar.enforce_or_throw(
        resource="bash",
        parameters={"command": "rm -rf /"},
    )
    # proceed — action was allowed
    print("Allowed, rule:", result.get("rule_id"))

except KvlarDeniedError as e:
    print("Blocked:", e.message)
    print("Rule ID:", e.rule_id)
    print("Reason:", e.reason)`}</code>
          </pre>

          <h3>Inline policy</h3>
          <p>
            Pass a YAML string directly instead of a file path:
          </p>
          <pre>
            <code>{`kvlar = Kvlar(
    policy="""
name: inline-policy
version: "1.0"
default_outcome: deny
rules:
  - id: allow-reads
    effect: allow
    tools: ["read_file"]
""",
    agent_id="my-agent",
)`}</code>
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

          <h3>Quickstart</h3>
          <pre>
            <code>{`import os
from kvlar import Kvlar, KvlarDeniedError, KvlarEscalationError

kvlar = Kvlar(
    api_key=os.environ["KVLAR_API_KEY"],       # from app.kvlar.io/settings/api-keys
    agent_id=os.environ["KVLAR_AGENT_ID"],     # UUID from SHIELD agent registry
    api_url="https://app.kvlar.io",            # default
    default_outcome="deny",                    # fail-closed on network error
    escalation_timeout_ms=300_000,             # 5 min to wait for human approval
    poll_interval_ms=3_000,                    # how often to poll escalation status
)

try:
    result = kvlar.enforce_or_throw(
        resource="send_email",
        parameters={"to": "cto@company.com", "subject": "Report"},
    )
    # If require_approval, enforce_or_throw polls SHIELD until decision
    print("Allowed. Escalation ID:", result.get("escalation_id"))

except KvlarDeniedError as e:
    # Policy returned deny, or escalation was denied by operator
    print("Denied:", e.message)

except KvlarEscalationError as e:
    # Operator did not respond within escalation_timeout_ms
    print("Escalation timed out. ID:", e.escalation_id)`}</code>
          </pre>

          <h3>How escalation works</h3>
          <ol>
            <li>
              Tool call matches a <code>require_approval</code> rule in SHIELD.
            </li>
            <li>
              SDK receives{" "}
              <code>{`{"outcome": "require_approval", "escalation_id": "..."}`}</code>.
            </li>
            <li>
              SDK polls{" "}
              <code>GET /api/v1/escalations/{"{escalation_id}"}</code> every{" "}
              <code>poll_interval_ms</code>.
            </li>
            <li>
              Operator approves or denies in the SHIELD escalation center.
            </li>
            <li>
              SDK resolves (allow) or raises <code>KvlarDeniedError</code>{" "}
              (deny).
            </li>
            <li>
              If <code>escalation_timeout_ms</code> expires, raises{" "}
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
        </section>

        <hr />

        {/* API Reference */}
        <section id="api-reference">
          <h2>API Reference</h2>

          <h3>Kvlar(options)</h3>
          <p>
            <strong>Local mode:</strong>
          </p>
          <pre>
            <code>{`Kvlar(
    policy: str,        # path to YAML file, or inline YAML string
    agent_id: str = "", # optional agent identifier
)`}</code>
          </pre>
          <p>
            <strong>Cloud mode:</strong>
          </p>
          <pre>
            <code>{`Kvlar(
    api_key: str,                       # SHIELD API key
    agent_id: str,                      # Agent UUID from SHIELD
    api_url: str = "https://app.kvlar.io",
    default_outcome: str = "deny",      # "allow" | "deny" on network error
    escalation_timeout_ms: int = 300_000,
    poll_interval_ms: int = 3_000,
)`}</code>
          </pre>

          <h3>kvlar.evaluate(resource, parameters, **kwargs) → dict</h3>
          <p>
            Evaluate a tool call. Never raises. Returns a result dictionary.
          </p>
          <pre>
            <code>{`result = kvlar.evaluate(
    resource="bash",               # tool name
    parameters={"command": "ls"},  # tool arguments
    agent_id="override-id",        # optional: override instance agent_id
)

# Result dict keys:
# outcome     → "allow" | "deny" | "require_approval"
# rule_id     → matched rule ID (str | None)
# reason      → rule reason (str | None)
# escalation_id → escalation UUID in cloud mode (str | None)
# duration_ms → evaluation time in milliseconds (int | None)`}</code>
          </pre>

          <h3>kvlar.enforce_or_throw(resource, parameters, **kwargs) → dict</h3>
          <p>
            Like <code>evaluate()</code> but raises on deny outcomes. In cloud
            mode, also polls SHIELD until escalation is resolved.
          </p>
          <ul>
            <li>
              Raises <code>KvlarDeniedError</code> when outcome is{" "}
              <code>deny</code>.
            </li>
            <li>
              Raises <code>KvlarDeniedError</code> when escalation is denied by
              operator.
            </li>
            <li>
              Raises <code>KvlarEscalationError</code> on escalation timeout.
            </li>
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
                <th>When raised</th>
                <th>Attributes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>KvlarDeniedError</code>
                </td>
                <td>
                  <code>enforce_or_throw()</code> on <code>deny</code> outcome,
                  or when an escalation is denied
                </td>
                <td>
                  <code>message</code>, <code>rule_id</code>,{" "}
                  <code>reason</code>
                </td>
              </tr>
              <tr>
                <td>
                  <code>KvlarEscalationError</code>
                </td>
                <td>
                  Escalation not resolved within{" "}
                  <code>escalation_timeout_ms</code>
                </td>
                <td>
                  <code>message</code>, <code>escalation_id</code>
                </td>
              </tr>
            </tbody>
          </table>
          <pre>
            <code>{`from kvlar import KvlarDeniedError, KvlarEscalationError

try:
    kvlar.enforce_or_throw(resource="bash", parameters={"command": "rm -rf /"})
except KvlarDeniedError as e:
    print("rule_id:", e.rule_id)
    print("reason:", e.reason)
except KvlarEscalationError as e:
    print("escalation_id:", e.escalation_id)`}</code>
          </pre>
        </section>
      </article>
    </div>
  );
}
