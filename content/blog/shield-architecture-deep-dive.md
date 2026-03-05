---
title: "From Open Source to Enterprise: The Kvlar SHIELD Architecture"
date: "2026-03-02"
description: "A technical deep-dive into how SHIELD extends the Kvlar SDK with centralized policy sync, real-time audit streaming, and multi-tenant infrastructure."
author: "Kvlar Team"
---

SHIELD is the enterprise layer on top of the Kvlar open-source SDK. This post walks through the architecture — how the SDK and SHIELD connect, how policies flow from dashboard to agent, and the design decisions behind the system.

## The integration model

SHIELD doesn't replace the Kvlar proxy. It extends it. Your agents still run the same `kvlar wrap` command locally. The difference is two new data flows:

1. **Policy sync** — the proxy fetches its policy from SHIELD instead of reading a local YAML file
2. **Audit push** — the proxy streams audit events to SHIELD instead of writing to local logs

```
┌─────────────┐     ┌──────────────┐     ┌──────────────┐
│   AI Agent   │────►│  Kvlar Proxy │────►│  MCP Server  │
└─────────────┘     └──────┬───────┘     └──────────────┘
                           │
                    ┌──────┴───────┐
                    │  SHIELD API  │
                    ├──────────────┤
                    │ GET /policy  │  ◄── Policy sync (startup + interval)
                    │ POST /events │  ──► Audit push (real-time batch)
                    └──────┬───────┘
                           │
                    ┌──────┴───────┐
                    │   Database   │
                    └──────────────┘
```

This is a deliberate design choice. The proxy remains a single-binary, zero-dependency process. It doesn't need a persistent connection to SHIELD. If SHIELD is unreachable, the proxy continues enforcing the last-known policy — fail-closed, even at the infrastructure level.

## Authentication

Each agent gets a unique API key when registered in SHIELD. The key is a UUID-based token, shown once during registration and stored as a SHA-256 hash in the database.

The proxy uses this key to authenticate with SHIELD's API:

```
GET /api/v1/agents/{agentId}/policy
Authorization: Bearer kvlar_sk_abc123...

POST /api/v1/events
Authorization: Bearer kvlar_sk_abc123...
```

API keys are scoped to a single agent within a single organization. They can be rotated without affecting other agents, and revoking a key immediately cuts off policy sync and audit reporting for that agent.

## Policy sync

When the proxy starts, it fetches its policy from SHIELD:

```
GET /api/v1/agents/{agentId}/policy
→ 200 OK
Content-Type: application/x-yaml

name: filesystem-strict
version: "2"
rules:
  - id: allow-reads
    match_on:
      resources: ["read_*", "list_*"]
    effect:
      type: allow
  ...
```

The response is standard Kvlar YAML — the same format you'd use with a local policy file. The proxy parses it with the same `kvlar-core` engine. No special handling, no enterprise-specific policy format.

The proxy re-syncs on a configurable interval (default: 60 seconds). This means policy changes propagate to all agents within a minute of being published, without any manual deployment step.

## Audit event streaming

The proxy batches audit events and pushes them to SHIELD in real-time:

```
POST /api/v1/events
Content-Type: application/json

{
  "events": [
    {
      "agent_id": "ag_abc123",
      "action": "read_file",
      "resource": "/src/config.ts",
      "parameters": { "path": "/src/config.ts" },
      "outcome": "allow",
      "rule_id": "allow-reads",
      "timestamp": "2026-03-04T14:30:00Z"
    }
  ]
}
```

Events include the full context: which agent, what action, what arguments, which rule matched, what the decision was. This gives SHIELD enough data for filtering, alerting, and compliance reporting without requiring the proxy to maintain state.

Batching is configurable — default is every 5 seconds or 100 events, whichever comes first. If the SHIELD API is unreachable, events are buffered locally and retried with exponential backoff.

## Multi-tenant data model

SHIELD is built as a multi-tenant SaaS from day one. The data model centers on organizations:

```
Organization
├── Members (users with roles)
├── Agents (registered proxies)
│   └── API Keys
├── Policies (versioned)
│   └── Policy Versions
├── Audit Events
└── Alert Rules
```

Every query is scoped to an organization. There's no way for one tenant to access another's data — the database schema enforces this at the query level with organization ID foreign keys on every table.

## The tech stack

SHIELD is built with:

- **Next.js 16** — App Router, React Server Components, API routes
- **Drizzle ORM** — type-safe queries, migration management
- **Neon Postgres** — serverless Postgres, per-branch databases for preview deployments
- **NextAuth.js v5** — OAuth (GitHub, Google), JWT sessions
- **Stripe** — subscription billing, usage metering
- **Vercel** — deployment, edge functions, preview environments

This stack was chosen for iteration speed. SHIELD is a dashboard and API — not a high-throughput data pipeline. The audit event ingestion endpoint is the hottest path, and serverless Postgres handles the write volume at our current scale comfortably.

## What's not built yet

Transparency about what's shipping and what's roadmap:

**Shipping now:** Dashboard with agent registration, policy management, audit log viewer, team management, and basic alert rules. API endpoints for policy sync and event ingestion.

**Near-term roadmap:** Webhook integrations (Slack, PagerDuty), policy templates library, RBAC refinement, SSO (SAML/OIDC), and usage-based billing via Stripe metering.

**Future:** Custom retention policies, audit log export (S3/GCS), anomaly detection with ML, compliance report generation (SOC 2, ISO 27001), and multi-region deployment.

We're shipping incrementally and learning from design partners. If you want to shape the product, now is the time to get involved.

## The open-core model

The SDK stays free and open source — Apache 2.0, forever. It's the adoption engine. Developers discover Kvlar, use it to secure their agents, and when their organization needs centralized governance, they upgrade to SHIELD.

SHIELD is proprietary but builds entirely on the open-source policy engine. There's no "enterprise-only" policy format or evaluation logic. The SDK and SHIELD use the same `kvlar-core` crate for policy evaluation. SHIELD adds the management, visibility, and collaboration layer on top.

This model aligns incentives: the more useful the SDK is, the more organizations adopt it, the more they need SHIELD. We invest in the OSS core because it directly drives commercial adoption.
