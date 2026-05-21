"use client";

import { useState } from "react";

type SummaryState =
  | { status: "idle" }
  | { status: "loading" }
  | {
      status: "success";
      model: string;
      summary: string;
      generatedAt: string;
    }
  | { status: "error"; message: string };

type SummaryResponse = {
  model?: unknown;
  summary?: unknown;
  generatedAt?: unknown;
  error?: unknown;
};

const prompt =
  "Explain in one concise sentence why this Next.js app needs a server runtime instead of GitHub Pages.";

export function OpenAISummaryWidget() {
  const [state, setState] = useState<SummaryState>({ status: "idle" });

  async function generateSummary() {
    setState({ status: "loading" });

    try {
      const response = await fetch("/api/openai-summary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });
      const data = (await response.json()) as SummaryResponse;

      if (!response.ok) {
        throw new Error(getErrorMessage(data.error));
      }

      if (
        typeof data.model !== "string" ||
        typeof data.summary !== "string" ||
        typeof data.generatedAt !== "string"
      ) {
        throw new Error("Unexpected response from the OpenAI route.");
      }

      setState({
        status: "success",
        model: data.model,
        summary: data.summary,
        generatedAt: data.generatedAt,
      });
    } catch (error) {
      setState({
        status: "error",
        message:
          error instanceof Error ? error.message : "Unable to call the server route.",
      });
    }
  }

  return (
    <div className="rounded-lg border border-[#b8c7d9] bg-[#f4f8fb] p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#47647f]">
            Server-only OpenAI route
          </p>
          <h2 className="mt-2 text-xl font-semibold text-[#17202a]">
            Generate a runtime proof
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#4d5d6d]">
            This button calls a Next.js Route Handler that reads{" "}
            <code className="font-mono">OPENAI_API_KEY</code> on the server.
          </p>
        </div>
        <button
          type="button"
          onClick={generateSummary}
          disabled={state.status === "loading"}
          className="inline-flex h-11 min-w-[9.5rem] items-center justify-center rounded-md bg-[#1d4f73] px-4 text-sm font-semibold text-white transition hover:bg-[#173f5c] disabled:cursor-not-allowed disabled:bg-[#8aa4b8]"
        >
          {state.status === "loading" ? "Generating..." : "Ask OpenAI"}
        </button>
      </div>

      <div className="mt-5 min-h-24 rounded-md border border-[#ccd9e6] bg-white p-4">
        {state.status === "idle" ? (
          <p className="text-sm leading-6 text-[#5d6b78]">
            Click the button to make a live server-side OpenAI request.
          </p>
        ) : null}
        {state.status === "loading" ? (
          <p className="text-sm leading-6 text-[#5d6b78]">Waiting for OpenAI...</p>
        ) : null}
        {state.status === "success" ? (
          <div>
            <p className="text-base leading-7 text-[#17202a]">{state.summary}</p>
            <p className="mt-4 text-xs font-mono text-[#627487]">
              {state.model} at {new Date(state.generatedAt).toLocaleString()}
            </p>
          </div>
        ) : null}
        {state.status === "error" ? (
          <p className="text-sm leading-6 text-[#8a2f2f]">{state.message}</p>
        ) : null}
      </div>
    </div>
  );
}

function getErrorMessage(error: unknown): string {
  return typeof error === "string" ? error : "Unable to call the OpenAI route.";
}
