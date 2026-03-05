---
title: "Introducing Kvlar SHIELD: Enterprise Security for AI Agents"
date: "2026-03-04"
description: "SHIELD brings centralized policy enforcement, real-time audit logging, and team-based governance to organizations running AI agents at scale."
author: "Kvlar Team"
---

The Kvlar SDK gives individual developers runtime security for AI agents. But what happens when your organization has 50 agents across 10 teams, each with different security requirements?

Today, we're launching **Kvlar SHIELD** — the enterprise layer on top of the open-source SDK.

## The enterprise problem

The Kvlar SDK works great for a single developer managing a few agents. You write a YAML policy, wrap your MCP server, and you're done. But enterprise teams face a different set of challenges:

- **Visibility.** Who deployed what agent, and what has it been doing?
- **Consistency.** Are all agents following the same security policies?
- **Governance.** Can we prove to auditors that our AI agents are operating within approved boundaries?
- **Response.** When something goes wrong, how fast can we detect and contain it?

These aren't problems you can solve with a CLI tool and a YAML file.

## What SHIELD provides

SHIELD is a managed security platform built on top of the Kvlar policy engine. It connects to your agents via a lightweight API integration with the SDK.

### Centralized policy management

Define policies in the SHIELD dashboard and push them to your agents automatically. No more copying YAML files between repos. When you update a policy, every agent using it gets the new version within seconds.

### Real-time audit stream

Every tool call, every policy decision, every approval — streamed to a central audit log with full context. Filter by agent, by outcome, by time range. Export for compliance reporting.

### Team-based access control

Invite your team with role-based permissions. Admins manage policies and agents. Members view audit logs and manage their own agents. Viewers get read-only access for compliance.

### Alert rules

Set up alerts for specific patterns: denial rate spikes, unauthorized access attempts, anomalous agent behavior. Route alerts to Slack, PagerDuty, or email.

## How it connects

SHIELD doesn't replace the Kvlar SDK — it extends it. Your agents still run the same Kvlar proxy locally. The difference is where the policy comes from and where the audit events go.

```
Agent ──► Kvlar Proxy ──► MCP Server
               │
          Policy sync ◄── SHIELD API
          Audit push  ──► SHIELD API
               │
          SHIELD Dashboard
```

A single API key connects each agent to your SHIELD organization. The proxy fetches its policy from SHIELD on startup and pushes audit events in real-time.

## Pricing

We believe security pricing should be transparent. SHIELD is priced per agent with four tiers:

- **Community** — free, up to 3 agents, 1K actions/day
- **Pro** — $49/month, up to 10 agents, 50K actions/day
- **Team** — $199/month, up to 50 agents, 500K actions/day
- **Enterprise** — custom pricing, unlimited agents, SSO, SLA

Full pricing details at [kvlar.io/shield](/shield).

## What's next

SHIELD launches in early access today. We're working with a small number of design partners to refine the product. If you're running AI agents in a team environment and need centralized security governance, we'd like to talk.

The Kvlar SDK remains free and open source. SHIELD is the natural next step for organizations that need visibility, control, and compliance for their AI agent deployments.
