---
title: "Introducing Kvlar RADAR: Real-Time Observability for AI Agents"
date: "2026-03-04"
description: "RADAR brings behavioral baselining, anomaly detection, and SIEM integration to AI agent operations. See what your agents are actually doing — in real time."
author: "Kvlar Team"
---

Your AI agents are making thousands of decisions per hour. Tool calls, file reads, API requests, database queries. Each one is a potential security event. But unless you're actively watching, you have no idea what's happening.

Today, we're launching **Kvlar RADAR** — real-time observability and anomaly detection for AI agents.

## The observability gap

Most teams deploying AI agents today have a blind spot. They can tell you what their web servers are doing (thanks to Datadog, Splunk, and friends), but ask them what their AI agents did last Tuesday at 3 AM, and you'll get a blank stare.

This isn't a hypothetical problem. Agents are autonomous — they make decisions, access resources, and take actions without human supervision. When an agent starts accessing files it's never touched before, or its denial rate spikes from 5% to 80%, you need to know immediately. Not in tomorrow's log review.

## What RADAR does

RADAR is an agent-specific SIEM (Security Information and Event Management) system. It ingests every policy decision from the Kvlar SDK and SHIELD, builds behavioral baselines per agent, and flags anomalies in real time.

### Behavioral baselines

Every agent develops patterns. The code-assistant reads source files between 9 AM and 6 PM. The deploy-bot runs `kubectl apply` a few times per deploy cycle. The data-analyst queries the `analytics` schema.

RADAR learns these patterns across five dimensions:

- **Tool frequency** — how often each tool is called
- **Resource patterns** — which files, APIs, and databases are accessed
- **Timing profiles** — when the agent is typically active
- **Denial rates** — what percentage of requests get blocked
- **Action distribution** — the mix of reads vs. writes vs. executes

When behavior deviates from the baseline, RADAR generates an anomaly with a confidence score and severity classification.

### Anomaly detection

Not all anomalies are equal. RADAR classifies them by type:

- **New resource access** — agent touching a file or API it's never used before
- **Denial surge** — sudden spike in blocked requests
- **Behavioral shift** — change in the overall pattern of tool usage
- **Volume spike** — unusually high activity for a given time window
- **Unusual timing** — agent active outside its normal hours
- **Pattern drift** — gradual shift in resource access patterns

Each anomaly gets a severity (critical, high, medium, low) and a confidence score from 0 to 1. A deploy-bot suddenly reading `/etc/shadow` gets a 0.98 critical. A code-assistant working an hour late gets a 0.42 low.

### SIEM integration

RADAR doesn't replace your existing security stack — it feeds into it. Out-of-the-box integrations with:

- **Splunk** via HTTP Event Collector
- **Datadog** via Logs API
- **Elastic** via Bulk API
- **Custom webhooks** for any HTTP endpoint
- **Syslog** (RFC 5424) for legacy systems

Your SOC team gets agent security events alongside everything else they're already monitoring.

## The data pipeline

The architecture is straightforward:

```
SDK/SHIELD → POST /api/v1/events → RADAR DB
                                      ↓
                               Baseline Engine
                                      ↓
                              Anomaly Detection
                                      ↓
                           Alerts + SIEM Export
```

Events flow in from the Kvlar SDK (via audit hooks) or SHIELD (via API). RADAR stores them, updates behavioral baselines, runs anomaly detection, and pushes alerts to your configured channels.

The event ingestion API accepts individual events or batches, and returns within milliseconds. Your agents don't slow down.

## Pricing

RADAR follows the same tier structure as the rest of the Kvlar platform:

- **Community** — free forever, 1,000 events/day, 7-day retention
- **Pro** ($59/mo) — 50,000 events/day, 30-day retention, 5 SIEM integrations
- **Team** ($249/mo) — 500,000 events/day, 90-day retention, unlimited integrations
- **Enterprise** — custom volume, 1-year retention, dedicated support

Already using SHIELD? Bundle pricing is available — get both products at a discount.

## Getting started

RADAR is available today. If you're already using the Kvlar SDK, adding RADAR takes about five minutes:

1. Create a RADAR account at [radar.kvlar.io](https://radar.kvlar.io)
2. Generate an API key with event ingestion scope
3. Point your SDK's audit output to the RADAR ingestion endpoint
4. Watch your first baseline build within 24 hours

If you're using SHIELD, the integration is even simpler — SHIELD can forward events to RADAR with a single toggle in settings.

## What's next

This is the MVP. The roadmap includes:

- **Automated investigation playbooks** — when anomalies are detected, trigger predefined response workflows
- **Cross-agent correlation** — detect coordinated anomalies across multiple agents
- **ML-powered detection** — move beyond statistical baselines to learned behavioral models
- **Compliance reporting** — generate audit-ready reports for SOC 2, HIPAA, and ISO 27001

RADAR is the second product in the Kvlar platform. Together with the SDK and SHIELD, it gives you a complete security stack for AI agents: define policies, enforce them at runtime, and observe everything that happens.

Your agents are making decisions right now. Shouldn't you know what they are?
