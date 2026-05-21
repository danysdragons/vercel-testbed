import { createOpenAITestbedSummary } from "@/lib/openai-testbed";

export const runtime = "nodejs";

type OpenAISummaryRequest = {
  prompt?: unknown;
};

export async function POST(request: Request) {
  let body: OpenAISummaryRequest = {};

  try {
    body = (await request.json()) as OpenAISummaryRequest;
  } catch {
    body = {};
  }

  try {
    const result = await createOpenAITestbedSummary(
      typeof body.prompt === "string" ? body.prompt : undefined,
    );

    return Response.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to generate summary.";

    return Response.json({ error: message }, { status: 500 });
  }
}
