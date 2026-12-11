import React from "react";

import Link from "@docusaurus/Link";

// Shape of the `x-sailpoint-rate-limit` operation extension. The extension is
// generated from sp-gateway-routes.yaml by scripts/sync_rate_limits.py in
// cloud-api-client-common.
interface SailPointRateLimit {
  limit: number;
  intervalSeconds: number;
  type: "client" | "tenant" | "url";
  description: string;
}

function RateLimit({ item }: { item: any }) {
  const rateLimit: SailPointRateLimit | undefined =
    item?.["x-sailpoint-rate-limit"];

  if (!rateLimit?.description) {
    return null;
  }

  return (
    <details className="openapi-security__details" open={true}>
      <summary className="openapi-security__summary-container">
        <h4 className="openapi-security__summary-header">Rate limit</h4>
      </summary>
      <pre
        style={{
          display: "flex",
          flexDirection: "column",
          background: "var(--openapi-card-background-color)",
          whiteSpace: "normal",
        }}
      >
        <code style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <span>{rateLimit.description}</span>
          <span>
            <Link to="/docs/api/rate-limit">Learn more about rate limits</Link>
          </span>
        </code>
      </pre>
    </details>
  );
}

export default RateLimit;
