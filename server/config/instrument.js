// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: "https://d109af93eec8a89d5015cb0240e90d33@o4510029691813888.ingest.us.sentry.io/4510029701447680",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
//   tracesSampleRate: 1.0, // Capture 100% of transactions for performance monitoring.

  integrations: [
    // other integrations you might have
    Sentry.mongooseIntegration(),
  ],
});
