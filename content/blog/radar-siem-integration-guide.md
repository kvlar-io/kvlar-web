---
title: "Connecting RADAR to Your SIEM: A Practical Guide"
date: "2026-03-02"
description: "Step-by-step guide for integrating Kvlar RADAR with Splunk, Datadog, Elastic, and custom webhooks. Get AI agent security events into your existing monitoring stack."
author: "Kvlar Team"
---

Your SOC team already has a SIEM. They're not going to abandon it for another dashboard. That's why Kvlar RADAR was built to export agent security events directly into the tools your team already uses.

This guide covers the four main integration paths: Splunk, Datadog, Elastic, and custom webhooks.

## The event format

Before diving into integrations, here's what RADAR sends. Every event follows this structure:

```json
{
  "event_id": "evt-a1b2c3d4",
  "event_type": "policy_decision",
  "agent_id": "agent-003",
  "agent_name": "deploy-bot",
  "action": "read_file",
  "resource": "/etc/shadow",
  "outcome": "deny",
  "rule_matched": "deny-sensitive-files",
  "severity": "critical",
  "score": 0.98,
  "source": "sdk",
  "environment": "production",
  "duration_ms": 3,
  "timestamp": "2026-03-04T14:23:00.000Z",
  "org_id": "org-xyz",
  "metadata": {
    "anomaly_type": "new_resource",
    "baseline_deviation": 4.2
  }
}
```

Anomaly events include additional fields like `anomaly_type`, `baseline_deviation`, and `related_events_count`.

## Splunk (HTTP Event Collector)

Splunk's HEC endpoint is the simplest integration path. RADAR sends events as JSON directly to your Splunk instance.

### Setup

1. In Splunk, go to **Settings → Data Inputs → HTTP Event Collector**
2. Create a new token. Set the source type to `_json` and choose your target index
3. Copy the HEC token
4. In RADAR, go to **Integrations → Add Integration → Splunk**
5. Enter your Splunk HEC URL (e.g., `https://splunk.yourcompany.com:8088/services/collector`)
6. Paste the HEC token
7. Select which event types to forward (all, anomalies only, or critical only)
8. Click **Test Connection**, then **Save**

### What you get in Splunk

Events appear in your chosen index with full field extraction. You can build dashboards, alerts, and correlation searches using standard SPL:

```
index=kvlar_agents outcome=deny severity=critical
| timechart count by agent_name
```

## Datadog (Logs API)

Datadog receives events via its standard Logs API. RADAR maps severity levels to Datadog's log levels automatically.

### Setup

1. In Datadog, go to **Organization Settings → API Keys**
2. Create a new API key (or use an existing one)
3. In RADAR, go to **Integrations → Add Integration → Datadog**
4. Enter your Datadog API key
5. Select your Datadog site (US1, US3, US5, EU1, AP1)
6. Optionally set a custom `service` and `source` tag
7. Test and save

### Datadog-specific features

RADAR sets the following Datadog attributes automatically:

- `service`: `kvlar-radar`
- `source`: `kvlar`
- `host`: your RADAR org ID
- Tags: `agent:<name>`, `env:<environment>`, `severity:<level>`

This means you can use Datadog's log facets and monitors out of the box. Set up a monitor for `@severity:critical @outcome:deny` and your on-call team gets paged when an agent hits a critical policy violation.

## Elastic (Bulk API)

For Elastic/OpenSearch deployments, RADAR uses the Bulk API to send batches of events efficiently.

### Setup

1. Create an index in Elastic for agent events (e.g., `kvlar-agent-events`)
2. Optionally create an index template with appropriate mappings
3. In RADAR, go to **Integrations → Add Integration → Elastic**
4. Enter your Elastic endpoint URL
5. Provide authentication (API key or basic auth)
6. Specify the target index name
7. Test and save

### Index mapping

RADAR sends events with types that map well to Elastic's default dynamic mapping. For production use, we recommend creating an explicit mapping.

## Custom webhooks

For any system not covered by the built-in integrations, webhooks provide a flexible integration path.

### Setup

1. In RADAR, go to **Integrations → Add Integration → Webhook**
2. Enter your webhook URL
3. Configure headers (for authentication, content type, etc.)
4. Select event types to forward
5. Choose the payload format (RADAR native JSON, or CEF for legacy systems)
6. Set retry policy (1x, 3x, or 5x with exponential backoff)
7. Test and save

### Webhook contract

RADAR sends a `POST` request with a JSON body:

```json
{
  "webhook_id": "wh-001",
  "timestamp": "2026-03-04T14:23:00.000Z",
  "event_count": 1,
  "events": [
    { ... }
  ]
}
```

Your endpoint should return a `2xx` status within 10 seconds. Failed deliveries are retried according to your retry policy with exponential backoff.

### Webhook signing

Every webhook request includes an `X-Kvlar-Signature` header containing an HMAC-SHA256 signature of the request body. The signing secret is displayed when you create the integration. Always verify the signature before processing events.

## Syslog (RFC 5424)

For environments that use traditional syslog infrastructure, RADAR can forward events in RFC 5424 format over TCP or UDP.

### Setup

1. In RADAR, go to **Integrations → Add Integration → Syslog**
2. Enter your syslog server address and port
3. Select protocol (TCP or UDP)
4. Choose TLS settings (recommended for TCP)
5. Test and save

RADAR maps severity levels to syslog priorities and includes the full event payload in the structured data section.

## Best practices

**Start with anomalies only.** Don't forward every event to your SIEM on day one. Start with anomalies and critical policy violations. Once your team is comfortable with the data volume and has built their initial dashboards, expand to all events.

**Set up deduplication.** If you're using both RADAR dashboards and a SIEM integration, make sure your alert rules don't create duplicate notifications. Either alert from RADAR or from your SIEM, not both.

**Use the test connection feature.** Before saving any integration, always test it. RADAR sends a sample event and verifies the round-trip. This catches authentication issues, network problems, and format mismatches before they cause missed alerts.

**Monitor your integration health.** RADAR tracks delivery success rates and latency for each integration. Check the integrations page periodically to make sure events are flowing. A silently failing SIEM integration is worse than no integration at all.

## Next steps

- [Introducing Kvlar RADAR](/blog/introducing-radar) — product overview and architecture
- [Why Agent Observability Matters](/blog/why-agent-observability-matters) — the strategic case for agent-specific monitoring
- [RADAR documentation](https://docs.kvlar.io/radar) — full API reference and configuration guide
