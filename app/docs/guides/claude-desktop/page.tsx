import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Claude Desktop Integration Guide — Kvlar",
  description:
    "Step-by-step guide to integrating Kvlar with Claude Desktop. Install kvlar, init a policy, wrap your MCP servers, verify enforcement, and customize your rules.",
};

function SideNav() {
  const sections = [
    { id: "prerequisites", label: "Prerequisites" },
    { id: "install", label: "1. Install kvlar" },
    { id: "init", label: "2. Init Policy" },
    { id: "wrap", label: "3. Wrap MCP Servers" },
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
            href="/docs/sdk"
            className="block py-1 text-sm text-text-muted transition-colors hover:text-text"
          >
            TypeScript SDK
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default function ClaudeDesktopGuidePage() {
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
          <span>Claude Desktop</span>
        </div>

        <h1>Claude Desktop Integration Guide</h1>
        <p className="lead">
          This guide walks you through adding Kvlar as a runtime security layer
          for Claude Desktop. Every MCP tool call made by Claude will be
          evaluated against your policy before execution — with zero changes to
          your workflow.
        </p>

        {/* Prerequisites */}
        <section id="prerequisites">
          <h2>Prerequisites</h2>
          <ul>
            <li>
              <strong>Claude Desktop</strong> — version 0.10 or later (
              <a
                href="https://claude.ai/download"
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
              Claude Desktop (e.g. <code>server-filesystem</code>,{" "}
              <code>server-github</code>).
            </li>
            <li>
              <strong>macOS or Linux</strong> — Windows support is in beta.
            </li>
          </ul>

          <h3>Claude Desktop config location</h3>
          <pre>
            <code>{`# macOS
~/Library/Application Support/Claude/claude_desktop_config.json

# Linux
~/.config/Claude/claude_desktop_config.json

# Windows (beta)
%APPDATA%\\Claude\\claude_desktop_config.json`}</code>
          </pre>
        </section>

        <hr />

        {/* Install */}
        <section id="install">
          <h2>1. Install kvlar</h2>
          <p>
            The <code>kvlar</code> binary is the proxy that intercepts tool
            calls and enforces your policy.
          </p>

          <h3>Option A — Install from crates.io (recommended)</h3>
          <pre>
            <code>{`cargo install kvlar-cli`}</code>
          </pre>
          <p>
            After installation, <code>kvlar</code> is available on your{" "}
            <code>$PATH</code>.
          </p>

          <h3>Option B — Build from source</h3>
          <pre>
            <code>{`git clone https://github.com/kvlar-io/kvlar
cd kvlar
cargo build --release
# Binary at: ./target/release/kvlar

# Optionally install to PATH
cp target/release/kvlar /usr/local/bin/kvlar`}</code>
          </pre>

          <h3>Verify installation</h3>
          <pre>
            <code>{`kvlar --version
# kvlar 0.3.0`}</code>
          </pre>
        </section>

        <hr />

        {/* Init */}
        <section id="init">
          <h2>2. Initialize a Policy</h2>
          <p>
            Kvlar reads a YAML policy file — by default at{" "}
            <code>~/.kvlar/policy.yaml</code>. The <code>kvlar init</code>{" "}
            command generates a starter policy for your use case.
          </p>

          <h3>Choose a template</h3>
          <pre>
            <code>{`# Default template — balanced 9-rule starter policy
kvlar init

# Strict — deny-first, allowlist only what you need
kvlar init --template strict

# For the filesystem MCP server
kvlar init --template filesystem

# For the GitHub MCP server
kvlar init --template github

# Preview without writing
kvlar init --dry-run`}</code>
          </pre>

          <h3>Generated policy (~/.kvlar/policy.yaml)</h3>
          <p>
            The default template creates a policy like this:
          </p>
          <pre>
            <code>{`name: default-policy
description: Default Kvlar starter policy
version: "1.0"

rules:
  - id: deny-shell
    description: Block shell execution tools
    match_on:
      action_types: ["tool_call"]
      resources: ["bash", "shell", "exec", "run_command"]
    effect:
      type: deny
      reason: "Shell execution is blocked by policy"

  - id: deny-network-write
    description: Block outbound HTTP writes
    match_on:
      action_types: ["tool_call"]
      resources: ["http_post", "http_put", "http_delete", "http_patch"]
    effect:
      type: deny
      reason: "Outbound write requests are blocked by policy"

  - id: escalate-file-delete
    description: Require human approval for file deletions
    match_on:
      action_types: ["tool_call"]
      resources: ["delete_file", "remove_file", "unlink"]
    effect:
      type: escalate
      reason: "File deletion requires human approval"

  - id: allow-all
    description: Allow everything else
    match_on:
      action_types: ["tool_call"]
    effect:
      type: allow`}</code>
          </pre>

          <p>
            Edit <code>~/.kvlar/policy.yaml</code> to match your security
            requirements before proceeding.
          </p>
        </section>

        <hr />

        {/* Wrap */}
        <section id="wrap">
          <h2>3. Wrap MCP Servers</h2>
          <p>
            The <code>kvlar wrap</code> command modifies your{" "}
            <code>claude_desktop_config.json</code> to insert the Kvlar proxy
            in front of every MCP server. Claude Desktop will communicate with
            Kvlar, which in turn forwards allowed calls to the original server.
          </p>

          <h3>Before: original config</h3>
          <pre>
            <code>{`{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/alice/Documents"
      ]
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_..."
      }
    }
  }
}`}</code>
          </pre>

          <h3>Run kvlar wrap</h3>
          <pre>
            <code>{`# Auto-detect Claude Desktop config and wrap all servers
kvlar wrap

# Preview changes without applying
kvlar wrap --dry-run

# Wrap targeting a specific config file
kvlar wrap --config ~/Library/Application\\ Support/Claude/claude_desktop_config.json`}</code>
          </pre>

          <h3>After: wrapped config</h3>
          <p>
            Kvlar rewrites each server entry so the <code>kvlar proxy</code>{" "}
            binary sits in front. The original command is passed as arguments:
          </p>
          <pre>
            <code>{`{
  "mcpServers": {
    "filesystem": {
      "command": "kvlar",
      "args": [
        "proxy",
        "--policy", "/Users/alice/.kvlar/policy.yaml",
        "--",
        "npx", "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/alice/Documents"
      ]
    },
    "github": {
      "command": "kvlar",
      "args": [
        "proxy",
        "--policy", "/Users/alice/.kvlar/policy.yaml",
        "--",
        "npx", "-y", "@modelcontextprotocol/server-github"
      ],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_..."
      }
    }
  }
}`}</code>
          </pre>

          <p>
            <strong>Important:</strong> Restart Claude Desktop after wrapping
            for the changes to take effect. Use{" "}
            <em>File → Quit</em> (not just close the window) and reopen the
            app.
          </p>
        </section>

        <hr />

        {/* Verify */}
        <section id="verify">
          <h2>4. Verify Enforcement</h2>
          <p>
            After restarting Claude Desktop, confirm that Kvlar is intercepting
            tool calls and enforcing your policy.
          </p>

          <h3>Check the Kvlar log</h3>
          <pre>
            <code>{`# Follow the live audit log
kvlar log --follow

# View last 20 events
kvlar log --last 20

# Filter to deny events only
kvlar log --filter deny`}</code>
          </pre>

          <h3>Test with a policy test file</h3>
          <p>
            Write a test file that mirrors your policy rules:
          </p>
          <pre>
            <code>{`# ~/.kvlar/policy.test.yaml
policy: "~/.kvlar/policy.yaml"
tests:
  - id: deny-shell
    action:
      resource: bash
    expect: deny
    rule: deny-shell

  - id: deny-http-post
    action:
      resource: http_post
    expect: deny
    rule: deny-network-write

  - id: escalate-file-delete
    action:
      resource: delete_file
    expect: escalate
    rule: escalate-file-delete

  - id: allow-read-file
    action:
      resource: read_file
    expect: allow`}</code>
          </pre>
          <pre>
            <code>{`kvlar test -f ~/.kvlar/policy.test.yaml

# Expected output:
# ✓ deny-shell         [deny]     OK
# ✓ deny-http-post     [deny]     OK
# ✓ escalate-file-delete [escalate] OK
# ✓ allow-read-file    [allow]    OK
# 4 passed, 0 failed`}</code>
          </pre>

          <h3>Trigger a denial from Claude Desktop</h3>
          <p>
            In Claude Desktop, ask Claude to run a shell command — for example:{" "}
            <em>&ldquo;Run ls -la in the terminal&rdquo;</em>. With the default
            policy, the tool call should be blocked and Claude will receive a
            denial response explaining that shell execution is blocked by policy.
          </p>

          <pre>
            <code>{`# After triggering a blocked action, verify in the log:
kvlar log --last 5 --filter deny

# Example output:
# 2024-01-15T10:23:45Z  DENY  bash  "Shell execution is blocked by policy"  [deny-shell]`}</code>
          </pre>
        </section>

        <hr />

        {/* Customize */}
        <section id="customize">
          <h2>5. Customize Your Policy</h2>
          <p>
            Policies use a first-match-wins evaluation model. Rules are
            evaluated top-to-bottom; the first matching rule determines the
            outcome.
          </p>

          <h3>Allow a specific tool by name</h3>
          <pre>
            <code>{`# Add BEFORE the deny-shell rule to allow one specific tool
- id: allow-safe-commands
  description: Allow pre-approved shell commands
  match_on:
    action_types: ["tool_call"]
    resources: ["bash"]
    conditions:
      - field: "input.command"
        operator: "in"
        value: ["ls", "pwd", "echo", "cat", "grep"]
  effect:
    type: allow`}</code>
          </pre>

          <h3>Restrict file access to specific paths</h3>
          <pre>
            <code>{`- id: allow-docs-only
  description: Only allow reading from ~/Documents
  match_on:
    action_types: ["tool_call"]
    resources: ["read_file", "list_directory"]
    conditions:
      - field: "input.path"
        operator: "starts_with"
        value: "/Users/alice/Documents"
  effect:
    type: allow

- id: deny-all-files
  description: Deny file access outside allowed paths
  match_on:
    action_types: ["tool_call"]
    resources: ["read_file", "write_file", "list_directory"]
  effect:
    type: deny
    reason: "File access restricted to ~/Documents"`}</code>
          </pre>

          <h3>Escalate sensitive operations to Kvlar Shield</h3>
          <p>
            Use <code>escalate</code> to require human approval via the{" "}
            <a href="https://app.kvlar.io" target="_blank" rel="noopener noreferrer">
              Kvlar Shield dashboard
            </a>
            :
          </p>
          <pre>
            <code>{`- id: escalate-git-push
  description: Require approval before pushing to remote
  match_on:
    action_types: ["tool_call"]
    resources: ["git_push"]
  effect:
    type: escalate
    reason: "Git push requires human approval"

# In your Kvlar config, point to Shield for escalations:
# ~/.kvlar/config.yaml
shield_url: https://app.kvlar.io
api_key: kvl_your_api_key_here
agent_id: claude-desktop`}</code>
          </pre>

          <h3>Hot-reload policy changes</h3>
          <p>
            Kvlar watches <code>~/.kvlar/policy.yaml</code> for changes and
            reloads automatically. You do <strong>not</strong> need to restart
            Claude Desktop when editing your policy.
          </p>
          <pre>
            <code>{`# Edit your policy
nano ~/.kvlar/policy.yaml

# Verify the new rules take effect immediately
kvlar test -f ~/.kvlar/policy.test.yaml`}</code>
          </pre>
        </section>

        <hr />

        {/* Troubleshoot */}
        <section id="troubleshoot">
          <h2>Troubleshooting</h2>

          <h3>MCP servers not loading after wrap</h3>
          <p>
            Claude Desktop may fail to start MCP servers if the{" "}
            <code>kvlar</code> binary is not on the system <code>$PATH</code>{" "}
            used by GUI apps.
          </p>
          <pre>
            <code>{`# Check which kvlar binary is used
which kvlar

# If kvlar is in ~/.cargo/bin, add it to your shell profile
echo 'export PATH="$HOME/.cargo/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc

# For GUI apps on macOS, set PATH via launchctl
sudo launchctl config user path "$HOME/.cargo/bin:/usr/local/bin:/usr/bin:/bin"

# Then fully quit and relaunch Claude Desktop`}</code>
          </pre>

          <h3>Policy file not found</h3>
          <pre>
            <code>{`# Kvlar expects the policy at:
~/.kvlar/policy.yaml

# Verify it exists
ls -la ~/.kvlar/policy.yaml

# If missing, regenerate:
kvlar init

# Or specify a custom path when wrapping:
kvlar wrap --policy /path/to/my-policy.yaml`}</code>
          </pre>

          <h3>Tool calls being blocked unexpectedly</h3>
          <pre>
            <code>{`# View recent events to see which rule matched
kvlar log --last 20

# Run policy tests to verify rule logic
kvlar test -f ~/.kvlar/policy.test.yaml --verbose

# Temporarily use permissive policy to isolate the issue
kvlar init --template permissive --output /tmp/permissive.yaml
kvlar wrap --policy /tmp/permissive.yaml --dry-run`}</code>
          </pre>

          <h3>Reverting to original config</h3>
          <p>
            The <code>kvlar unwrap</code> command restores your original{" "}
            <code>claude_desktop_config.json</code>:
          </p>
          <pre>
            <code>{`kvlar unwrap

# Kvlar creates a backup before wrapping:
# ~/Library/Application Support/Claude/claude_desktop_config.json.kvlar-backup
# You can also restore manually from this backup.`}</code>
          </pre>

          <h3>Enable debug logging</h3>
          <pre>
            <code>{`# Run kvlar proxy with debug output
KVLAR_LOG=debug kvlar proxy --policy ~/.kvlar/policy.yaml -- npx -y @modelcontextprotocol/server-filesystem ~/Documents

# Or set globally in ~/.kvlar/config.yaml
log_level: debug`}</code>
          </pre>

          <h3>Common error messages</h3>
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
                    <code>policy file not found</code>
                  </td>
                  <td>
                    <code>~/.kvlar/policy.yaml</code> missing
                  </td>
                  <td>
                    Run <code>kvlar init</code>
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>binary not found: kvlar</code>
                  </td>
                  <td>
                    <code>kvlar</code> not on GUI app PATH
                  </td>
                  <td>Add to launchctl PATH (see above)</td>
                </tr>
                <tr>
                  <td>
                    <code>policy parse error</code>
                  </td>
                  <td>Invalid YAML syntax</td>
                  <td>
                    Run <code>kvlar validate</code> to check
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>upstream server failed to start</code>
                  </td>
                  <td>Original MCP server command broken</td>
                  <td>
                    Test original command directly with <code>npx</code>
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>escalation timeout</code>
                  </td>
                  <td>
                    Shield not reachable or <code>api_key</code> missing
                  </td>
                  <td>
                    Check <code>~/.kvlar/config.yaml</code> shield_url +
                    api_key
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
