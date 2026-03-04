import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Kvlar privacy policy — how we handle your data.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <article className="prose">
        <h1>Privacy Policy</h1>
        <p className="text-text-muted">Last updated: March 2026</p>

        <h2>Overview</h2>
        <p>
          Kvlar (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is committed to
          protecting your privacy. This policy explains what data we collect
          through the kvlar.io website and how we use it.
        </p>

        <h2>Analytics</h2>
        <p>
          We use{" "}
          <a href="https://plausible.io" target="_blank" rel="noopener noreferrer">
            Plausible Analytics
          </a>
          , a privacy-respecting analytics service. Plausible:
        </p>
        <ul>
          <li>Does not use cookies</li>
          <li>Does not collect personal information</li>
          <li>Does not track users across websites</li>
          <li>Is fully compliant with GDPR, CCPA, and PECR</li>
        </ul>
        <p>
          The only data collected is aggregate page view statistics, referrer
          sources, browser type, and country of origin. No individual user data
          is stored or processed.
        </p>

        <h2>Cookies</h2>
        <p>
          This website does not use cookies. No cookie consent banner is
          required.
        </p>

        <h2>Third-party services</h2>
        <p>
          This website is hosted on{" "}
          <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">
            Vercel
          </a>
          . Vercel may collect standard server logs (IP address, timestamp,
          request URL) for operational purposes. See{" "}
          <a
            href="https://vercel.com/legal/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Vercel&apos;s privacy policy
          </a>{" "}
          for details.
        </p>

        <h2>Open-source software</h2>
        <p>
          The Kvlar SDK is open-source software licensed under Apache 2.0. The
          SDK does not collect telemetry, analytics, or any user data. It runs
          entirely on your local machine.
        </p>

        <h2>Data we do NOT collect</h2>
        <ul>
          <li>Personal information (name, email, phone)</li>
          <li>Tracking pixels or fingerprinting</li>
          <li>User behavior tracking</li>
          <li>Data from your MCP sessions or policy files</li>
        </ul>

        <h2>Contact</h2>
        <p>
          If you have questions about this privacy policy, reach out at{" "}
          <a href="mailto:privacy@kvlar.io">privacy@kvlar.io</a>.
        </p>
      </article>
    </div>
  );
}
