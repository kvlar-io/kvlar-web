---
title: "TypeScript SDK and SIEM Export: Kvlar Speaks Your Language"
date: "2026-03-05"
description: "Kvlar now ships a TypeScript SDK for Node.js and a SIEM export system with CEF, CSV, and JSONL output — bringing policy evaluation and audit compliance to every stack."
author: "Kvlar Team"
---

Two new capabilities just landed in Kvlar: a TypeScript SDK for Node.js developers, and a full audit log export system with SIEM-compatible output formats.

## TypeScript SDK

The Python SDK launched with v0.3.0. Now TypeScript developers get the same experience — a type-safe wrapper around the `kvlar` CLI with full support for policy evaluation, validation, and testing.

```typescript
import { KvlarEngine } from "kvlar";

const engine = new KvlarEngine("policy.yaml");
const result = engine.evaluate({
  tool: "query",
  arguments: { sql: "DROP TABLE users" },
});

if (result.decision === "deny") {
  console.log(`Blocked: ${result.reason}`);
}
```

The SDK uses `execFileSync` under the hood — same subprocess pattern as the Python SDK, same deterministic behavior. No native modules, no build step, no runtime dependencies beyond the `kvlar` binary.

Three methods: `evaluate()`, `testPolicy()`, `validate()`. All synchronous, all type-safe. The `Decision` type is a union of `"allow" | "deny" | "require_approval"` — TypeScript's type system catches invalid comparisons at compile time.

Install with `npm install kvlar` (requires `cargo install kvlar-cli` for the binary).

## Audit log export

Every tool call that passes through the Kvlar proxy is logged to a JSONL file. That's useful for debugging, but production security teams need more — SIEM integration, compliance reporting, incident investigation.

The new `kvlar audit export` command converts audit logs into industry-standard formats:

**CEF (Common Event Format)** — the lingua franca of enterprise SIEMs. Works with Splunk Enterprise Security, ArcSight, QRadar, and any CEF-compatible collector:

```bash
kvlar audit export -f audit.jsonl --format cef
```

**CSV** — for spreadsheets, data analysis, and custom reporting pipelines:

```bash
kvlar audit export -f audit.jsonl --format csv -o report.csv
```

Both commands support filtering by time range, outcome, resource, and agent:

```bash
# All denied actions in the last 24 hours
kvlar audit export -f audit.jsonl --format cef \
  --outcome denied \
  --since 2026-03-04T00:00:00Z
```

The `kvlar audit stats` command gives a quick summary without exporting:

```bash
kvlar audit stats -f audit.jsonl
```

This outputs total events, outcome breakdown, top resources, and top agents — useful for daily security reviews.

## Why this matters

Security tooling that only works in one language or one format doesn't scale. With SDKs for Python and TypeScript (Rust is the core), and export support for the three most common SIEM formats, Kvlar fits into existing security infrastructure rather than replacing it.

The audit export is also the foundation for Kvlar RADAR — our upcoming observability product that will add real-time streaming, anomaly detection, and dashboards on top of the same event data.

## What's next

- npm publish for the TypeScript SDK
- Audit log rotation and size management
- Real-time event streaming (the foundation for RADAR)
- More SDK languages based on community demand
