import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cursor Integration Guide — Kvlar",
  description:
    "Step-by-step guide to integrating Kvlar with Cursor IDE. Install kvlar, init a policy, wrap your MCP servers with --client cursor, verify enforcement, and customize your rules.",
};

function SideNav() {
  const sections = [
    { id: "prerequisites", label: "Prerequisites" },
    { id: "install", label: "1. Install kvlar" },
    { id: "init", label: "2. Init Policy" },
    { id: "wrap", label: "3. Wrap (--client cursor)" },
    { id: "verify", label: "4. Verify Enforcement" },
    { id: "customize", label: "5. Customize Policy" },
    { id: "troubleshoot", label: "Troubleshooting" },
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
            Docs
          </p>
          <Link
            href="/docs"
            className="block py-1 text-sm text-accent transition-colors hover:text-text"
          >
            ← Back to Docs
          </Link>
          <Link
            href="/docs/guides/claude-desktop"
            className="block py-1 text-sm text-text-muted transition-colors hover:text-text"
          >
            Claude Desktop Guide
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default function CursorGuidePage() {
  return (
    <div className="mx-auto flex max-w-6xl gap-12 px-6 py-16">
      <SideNav />
      <article className="prose min-w-0 max-w-3xl flex-1">
        <div className="mb-4 text-sm text-text-muted">
          <Link href="/docs" className="hover:text-text">
            Docs
          </Link>
          {" / "}
          <span>Guides</span>
          {" / "}
          <span>Cursor</span>
        </div>

        <h1>Cursor Integration Guide</h1>
        <p className="lead">
          This guide walks you through adding Kvlar as a runtime security layer
          for Cursor IDE. Every MCP tool call made by your AI agent in Cursor
          will be evaluated against your policy before execution — with no
          changes to your existing workflow.
        </p>

        {/* Prerequisites */}
        <section id="prerequisites">
          <h2>Prerequisites</h2>
          <ul>
            <li>
              <strong>Cursor IDE</strong> — version 0.40 or later with MCP
              support enabled (
              <a
                href="https://cursor.sh"
                target="_blank"
                rel="noopener noreferrer"
              >
                download
              </a>
              )
            </li>
            <li>
              <strong>Rust toolchain</strong> — required only to build from
              source. Install via{" "}
              <a
                href="https://rustup.rs"
                target="_blank"
                rel="noopener noreferrer"
              >
                rustup.rs
              </a>
              .
            </li>
            <li>
              <strong>At least one MCP server</strong> already configured in
              Cursor (e.g. <code>@modelcontextprotocol/server-filesystem</code>,{" "}
              <code>@modelcontextprotocol/server-github</code>).
            </li>
            <li>
              <strong>macOS or Linux</strong> — Windows support is in beta.
            </li>
          </ul>

          <h3>Cursor MCP config location</h3>
          <p>
            Cursor reads MCP server definitions from{" "}
            <code>.cursor/mcp.json</code> in your project root, or from the
            global config at <code>~/.cursor/mcp.json</code> for workspace-wide
            settings.
          </p>
          <pre>
            <code>{`# Project-level (applies to this repo only)
<your-project>/.cursor/mcp.json

# Global (applies to all Cursor workspaces)
~/.cursor/mcp.json`}</code>
          </pre>
        </section>

        <hr />

        {/* Install */}
        <section id="install">
          <h2>1. Install kvlar</h2>
          <p>
            The <code>kvlar</code> binary is the proxy that intercepts MCP tool
            calls and enforces your policy before they reach the underlying
            server.
          </p>

          <h3>Option A — Install from crates.io (recommended)</h3>
          <pre>
            <code>{`cargo install kvlar-cli`}</code>
          </pre>
          <p>
            After installation, <code>kvlar</code> is available on your{" "}
            <code>$PATH</code>. Verify:
          </p>
          <pre>
            <code>{`kvlar --version
# kvlar 0.3.0`}</code>
          </pre>

          <h3>Option B — Build from source</h3>
          <pre>
            <code>{`git clone https://github.com/kvlar-io/kvlar
cd kvlar
cargo build --release
# Binary at: ./target/release/kvlar
# Move to PATH:
sudo mv target/release/kvlar /usr/local/bin/kvlar`}</code>
          </pre>
        </section>

        <hr />

        {/* Init */}
        <section id="init">
          <h2>2. Init a Policy</h2>
          <p>
            Create a policy file at <code>~/.kvlar/policy.yaml</code>. Kvlar
            ships with several starter templates:
          </p>
          <pre>
            <code>{`# Default template (9 rules — good starting point)
kvlar init

# Strict — deny-heavy, explicit allow-list
kvlar init --template strict

# Permissive — allow-heavy, audit everything
kvlar init --template permissive

# Filesystem-focused (for server-filesystem users)
kvlar init --template filesystem

# GitHub-focused (for server-github users)
kvlar init --template github`}</code>
          </pre>

          <p>
            The generated <code>~/.kvlar/policy.yaml</code> looks like this:
          </p>
          <pre>
            <code>{`version: "1"
default_effect: deny

rules:
  - id: allow-read-only-fs
    description: Allow reading files but block writes outside workspace
    match_on:
      tools: ["read_file", "list_directory", "get_file_info"]
    effect:
      type: allow

  - id: block-shell-exec
    description: Block all shell execution
    match_on:
      tools: ["bash", "shell", "exec", "run_terminal_cmd"]
    effect:
      type: deny
      reason: "Shell execution is disabled by policy."

  - id: allow-github-read
    description: Allow read-only GitHub operations
    match_on:
      tools: ["get_file_contents", "list_commits", "search_repositories"]
    effect:
      type: allow`}</code>
          </pre>
        </section>

        <hr />

        {/* Wrap */}
        <section id="wrap">
          <h2>3. Wrap MCP Servers (<code>--client cursor</code>)</h2>
          <p>
            Use <code>kvlar wrap --client cursor</code> to automatically rewrite
            your <code>.cursor/mcp.json</code> so that every MCP server is
            proxied through kvlar.
          </p>

          <h3>Before wrapping</h3>
          <p>
            Here is a typical <code>.cursor/mcp.json</code> before kvlar is
            applied:
          </p>
          <pre>
            <code>{`{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/alice/projects"
      ]
    },
    "github": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-github"
      ],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "<your-token>"
      }
    }
  }
}`}</code>
          </pre>

          <h3>Run the wrap command</h3>
          <pre>
            <code>{`# Wrap project-level config (default)
kvlar wrap --client cursor

# Wrap global config
kvlar wrap --client cursor --global

# Specify a custom policy file
kvlar wrap --client cursor --policy ./policies/strict.yaml

# Preview without modifying (dry run)
kvlar wrap --client cursor --dry-run`}</code>
          </pre>

          <h3>After wrapping</h3>
          <p>
            Kvlar inserts itself as the command for each server. Your original
            server commands become arguments to <code>kvlar proxy</code>:
          </p>
          <pre>
            <code>{`{
  "mcpServers": {
    "filesystem": {
      "command": "kvlar",
      "args": [
        "proxy",
        "--policy", "~/.kvlar/policy.yaml",
        "--",
        "npx",
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/alice/projects"
      ]
    },
    "github": {
      "command": "kvlar",
      "args": [
        "proxy",
        "--policy", "~/.kvlar/policy.yaml",
        "--",
        "npx",
        "-y",
        "@modelcontextprotocol/server-github"
      ],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "<your-token>"
      }
    }
  }
}`}</code>
          </pre>

          <p>
            The original <code>.cursor/mcp.json</code> is backed up as{" "}
            <code>.cursor/mcp.json.kvlar-backup</code> before any changes are
            made.
          </p>

          <h3>Restart Cursor</h3>
          <p>
            After wrapping, reload Cursor to pick up the new MCP configuration:
          </p>
          <pre>
            <code>{`# macOS / Linux: use the Command Palette
# Cmd+Shift+P → "Developer: Reload Window"

# Or fully restart Cursor from the menu:
# File → Quit → reopen Cursor`}</code>
          </pre>
        </section>

        <hr />

        {/* Verify */}
        <section id="verify">
          <h2>4. Verify Enforcement</h2>

          <h3>Check the kvlar proxy log</h3>
          <p>
            Kvlar writes a structured audit log. Stream it while using Cursor to
            see decisions in real time:
          </p>
          <pre>
            <code>{`tail -f ~/.kvlar/audit.log | jq .`}</code>
          </pre>
          <p>You should see entries like:</p>
          <pre>
            <code>{`{
  "timestamp": "2025-01-15T10:23:41Z",
  "tool": "read_file",
  "decision": "ALLOW",
  "rule_id": "allow-read-only-fs",
  "agent": "cursor"
}
{
  "timestamp": "2025-01-15T10:23:55Z",
  "tool": "bash",
  "decision": "DENY",
  "rule_id": "block-shell-exec",
  "reason": "Shell execution is disabled by policy.",
  "agent": "cursor"
}`}</code>
          </pre>

          <h3>Trigger a denial to confirm</h3>
          <p>
            In the Cursor chat, ask the AI to run a shell command. With the
            default or strict policy, it should be blocked:
          </p>
          <pre>
            <code>{`# In Cursor chat:
# "Run: echo hello world"

# Expected: Cursor reports the tool call was denied.
# kvlar audit log shows:
# { "tool": "bash", "decision": "DENY", "rule_id": "block-shell-exec" }`}</code>
          </pre>

          <h3>Write a policy test</h3>
          <p>
            Use <code>kvlar test</code> to validate your policy without
            involving Cursor:
          </p>
          <pre>
            <code>{`# cursor-policy.test.yaml
policy: ~/.kvlar/policy.yaml

tests:
  - name: read_file is allowed
    tool: read_file
    args: { path: "/Users/alice/projects/README.md" }
    expect: allow

  - name: bash is denied
    tool: bash
    args: { command: "echo hello" }
    expect: deny

  - name: write_file is denied by default
    tool: write_file
    args: { path: "/tmp/out.txt", content: "data" }
    expect: deny`}</code>
          </pre>
          <pre>
            <code>{`kvlar test -f cursor-policy.test.yaml
# ✓ read_file is allowed
# ✓ bash is denied
# ✓ write_file is denied by default
# 3 passed, 0 failed`}</code>
          </pre>
        </section>

        <hr />

        {/* Customize */}
        <section id="customize">
          <h2>5. Customize Your Policy</h2>

          <h3>Allow writes within the project directory only</h3>
          <pre>
            <code>{`- id: allow-project-writes
  description: Allow file writes inside the current project
  match_on:
    tools: ["write_file", "create_file", "edit_file"]
    conditions:
      - field: args.path
        operator: starts_with
        value: "/Users/alice/projects/"
  effect:
    type: allow`}</code>
          </pre>

          <h3>Allow specific GitHub operations</h3>
          <pre>
            <code>{`- id: allow-github-prs
  description: Allow creating pull requests on approved repos
  match_on:
    tools: ["create_pull_request", "create_branch"]
    conditions:
      - field: args.owner
        operator: eq
        value: "my-org"
  effect:
    type: allow`}</code>
          </pre>

          <h3>Escalate sensitive operations to Kvlar Shield</h3>
          <p>
            With a{" "}
            <a
              href="https://app.kvlar.io"
              target="_blank"
              rel="noopener noreferrer"
            >
              Kvlar Shield
            </a>{" "}
            account, you can pause tool calls and require human approval:
          </p>
          <pre>
            <code>{`- id: escalate-delete-ops
  description: Require human approval before deleting files
  match_on:
    tools: ["delete_file", "move_file"]
  effect:
    type: escalate
    shield_url: https://app.kvlar.io
    api_key: \${KVLAR_API_KEY}
    timeout_seconds: 120`}</code>
          </pre>

          <h3>Hot-reload policy changes</h3>
          <p>
            Kvlar watches your policy file for changes. Edit{" "}
            <code>~/.kvlar/policy.yaml</code> and save — the proxy picks up the
            new rules within one second, no Cursor restart required.
          </p>
          <pre>
            <code>{`# Confirm hot-reload is active (look for this in audit log on save):
# { "event": "policy_reloaded", "path": "~/.kvlar/policy.yaml" }`}</code>
          </pre>
        </section>

        <hr />

        {/* Troubleshoot */}
        <section id="troubleshoot">
          <h2>Troubleshooting</h2>

          <h3>kvlar not found</h3>
          <p>
            Cursor spawns MCP servers using your login shell. If{" "}
            <code>kvlar</code> is not on the PATH available to that shell, the
            server will fail to start.
          </p>
          <pre>
            <code>{`# Find where kvlar is installed
which kvlar

# If using cargo install, add ~/.cargo/bin to your shell profile:
echo 'export PATH="$HOME/.cargo/bin:$PATH"' >> ~/.zshrc  # or ~/.bash_profile
source ~/.zshrc

# Alternatively, use the absolute path in .cursor/mcp.json:
"command": "/Users/alice/.cargo/bin/kvlar"`}</code>
          </pre>

          <h3>MCP servers not loading after wrap</h3>
          <p>
            Open Cursor Settings → MCP → check the server status. If a server
            shows an error:
          </p>
          <pre>
            <code>{`# Verify kvlar proxy starts correctly:
kvlar proxy --policy ~/.kvlar/policy.yaml -- npx -y @modelcontextprotocol/server-filesystem /tmp

# Check for policy syntax errors:
kvlar validate --policy ~/.kvlar/policy.yaml
# ✓ Policy valid (7 rules)`}</code>
          </pre>

          <h3>Unexpected tool denials</h3>
          <p>
            If the AI cannot use a tool you expect to be allowed, check the
            audit log for the rule that blocked it:
          </p>
          <pre>
            <code>{`tail -20 ~/.kvlar/audit.log | jq 'select(.decision == "DENY")'`}</code>
          </pre>
          <p>
            Then add a more specific allow rule above the blocking rule in your
            policy (rules are evaluated top-to-bottom, first match wins).
          </p>

          <h3>Revert to unwrapped config</h3>
          <p>
            To remove kvlar and restore your original{" "}
            <code>.cursor/mcp.json</code>:
          </p>
          <pre>
            <code>{`# Unwrap using kvlar
kvlar unwrap --client cursor

# Or restore the backup manually
cp .cursor/mcp.json.kvlar-backup .cursor/mcp.json`}</code>
          </pre>

          <h3>Enable debug logging</h3>
          <pre>
            <code>{`# Set KVLAR_LOG=debug in your shell before starting Cursor,
# or add it to the env block in .cursor/mcp.json:
"env": {
  "KVLAR_LOG": "debug"
}`}</code>
          </pre>

          <h3>Common errors</h3>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Error</th>
                  <th>Cause</th>
                  <th>Fix</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>policy not found</code>
                  </td>
                  <td>
                    <code>~/.kvlar/policy.yaml</code> does not exist
                  </td>
                  <td>
                    Run <code>kvlar init</code>
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>spawn error: kvlar</code>
                  </td>
                  <td>kvlar binary not on PATH for login shell</td>
                  <td>Use absolute path or fix PATH in shell profile</td>
                </tr>
                <tr>
                  <td>
                    <code>parse error: policy.yaml</code>
                  </td>
                  <td>YAML syntax error in policy file</td>
                  <td>
                    Run <code>kvlar validate --policy ~/.kvlar/policy.yaml</code>
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>escalation timeout</code>
                  </td>
                  <td>Shield approval not received within timeout</td>
                  <td>
                    Increase <code>timeout_seconds</code> or approve in Shield
                    dashboard
                  </td>
                </tr>
                <tr>
                  <td>All tools denied</td>
                  <td>
                    <code>default_effect: deny</code> with no matching allow
                    rules
                  </td>
                  <td>
                    Add allow rules or use <code>--template permissive</code>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Still stuck?</h3>
          <p>
            Open an issue on{" "}
            <a
              href="https://github.com/kvlar-io/kvlar/issues"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>{" "}
            or join the{" "}
            <a
              href="https://discord.gg/kvlar"
              target="_blank"
              rel="noopener noreferrer"
            >
              Discord community
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
