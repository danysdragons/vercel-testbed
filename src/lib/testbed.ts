export type TestbedStatus = {
  appName: string;
  greeting: string;
  environment: string;
  integrationUrlConfigured: boolean;
  integrationHost: string | null;
  serverTime: string;
};

const FALLBACK_GREETING = "Hello from the Vercel testbed";

export function getTestbedStatus(): TestbedStatus {
  const integrationUrl = process.env.TESTBED_INTEGRATION_URL;

  return {
    appName: "vercel-testbed",
    greeting: process.env.TESTBED_GREETING ?? FALLBACK_GREETING,
    environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "unknown",
    integrationUrlConfigured: Boolean(integrationUrl),
    integrationHost: getHost(integrationUrl),
    serverTime: new Date().toISOString(),
  };
}

function getHost(url: string | undefined): string | null {
  if (!url) {
    return null;
  }

  try {
    return new URL(url).host;
  } catch {
    return "invalid-url";
  }
}
