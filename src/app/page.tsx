import { connection } from "next/server";
import { OpenAISummaryWidget } from "./openai-summary-widget";
import { getTestbedStatus } from "@/lib/testbed";

const checks = [
  {
    label: "Server-rendered page",
    detail: "The homepage reads runtime configuration on the server.",
  },
  {
    label: "Backend route",
    detail: "The same status model is exposed from /api/status.",
  },
  {
    label: "Vercel-ready config",
    detail: "Environment variables are documented for local and hosted deploys.",
  },
];

export default async function Home() {
  await connection();

  const status = getTestbedStatus();

  return (
    <main className="min-h-screen bg-[#f7f4ef] text-[#1f2933]">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-between px-6 py-8 sm:px-10 lg:px-12">
        <header className="flex flex-col gap-3 border-b border-[#d8d0c3] pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#6f5f45]">
              Next.js + TypeScript
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-normal text-[#17202a] sm:text-5xl">
              Vercel Testbed
            </h1>
          </div>
          <a
            href="/api/status"
            className="inline-flex h-11 items-center justify-center rounded-md border border-[#9f8d73] px-4 text-sm font-semibold text-[#2f3a45] transition hover:bg-[#ede6da]"
          >
            View API JSON
          </a>
        </header>

        <div className="grid gap-8 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <section className="space-y-8">
            <div className="max-w-2xl">
              <p className="text-lg leading-8 text-[#415161]">{status.greeting}</p>
              <p className="mt-5 text-2xl font-semibold leading-9 text-[#17202a] sm:text-3xl">
                A deliberately small full-stack starting point for Codex changes,
                GitHub history, and Vercel previews.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {checks.map((check) => (
                <article
                  key={check.label}
                  className="rounded-lg border border-[#d8d0c3] bg-white/70 p-5 shadow-sm"
                >
                  <h2 className="text-base font-semibold text-[#17202a]">
                    {check.label}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-[#566575]">
                    {check.detail}
                  </p>
                </article>
              ))}
            </div>

            <OpenAISummaryWidget />
          </section>

          <aside className="rounded-lg border border-[#d8d0c3] bg-[#fffaf2] p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-[#17202a]">Runtime status</h2>
            <dl className="mt-6 space-y-5">
              <StatusRow label="App" value={status.appName} />
              <StatusRow label="Environment" value={status.environment} />
              <StatusRow
                label="Integration URL"
                value={
                  status.integrationUrlConfigured
                    ? (status.integrationHost ?? "configured")
                    : "not configured"
                }
              />
              <StatusRow label="Server time" value={status.serverTime} />
            </dl>
          </aside>
        </div>

        <footer className="border-t border-[#d8d0c3] pt-5 text-sm text-[#617080]">
          Configure <code className="font-mono">TESTBED_GREETING</code> and{" "}
          <code className="font-mono">TESTBED_INTEGRATION_URL</code> locally or
          in Vercel to confirm runtime behavior.
        </footer>
      </section>
    </main>
  );
}

function StatusRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7a6a52]">
        {label}
      </dt>
      <dd className="mt-1 break-words font-mono text-sm text-[#24313d]">
        {value}
      </dd>
    </div>
  );
}
