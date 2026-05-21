export type OpenAITestbedResult = {
  prompt: string;
  model: string;
  summary: string;
  generatedAt: string;
};

type ResponsesApiOutput = {
  output_text?: unknown;
  output?: Array<{
    content?: Array<{
      text?: unknown;
    }>;
  }>;
};

const OPENAI_RESPONSES_URL = "https://api.openai.com/v1/responses";
const DEFAULT_MODEL = "gpt-5.4-mini";
const DEFAULT_PROMPT =
  "Explain in one concise sentence why this Next.js app needs a server runtime instead of GitHub Pages.";

export async function createOpenAITestbedSummary(
  prompt = DEFAULT_PROMPT,
): Promise<OpenAITestbedResult> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  const model = process.env.OPENAI_MODEL ?? DEFAULT_MODEL;
  const cleanPrompt = normalizePrompt(prompt);
  const response = await fetch(OPENAI_RESPONSES_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      instructions:
        "You are powering a minimal Vercel testbed. Reply with one practical sentence and do not mention secrets.",
      input: cleanPrompt,
      max_output_tokens: 80,
    }),
  });

  if (!response.ok) {
    const details = await getOpenAIErrorDetails(response);
    throw new Error(`OpenAI request failed (${response.status})${details}`);
  }

  const data = (await response.json()) as ResponsesApiOutput;
  const summary = extractOutputText(data);

  if (!summary) {
    throw new Error("OpenAI returned an empty response.");
  }

  return {
    prompt: cleanPrompt,
    model,
    summary,
    generatedAt: new Date().toISOString(),
  };
}

function normalizePrompt(prompt: string): string {
  const trimmed = prompt.trim();

  if (!trimmed) {
    return DEFAULT_PROMPT;
  }

  return trimmed.slice(0, 500);
}

function extractOutputText(data: ResponsesApiOutput): string {
  if (typeof data.output_text === "string") {
    return data.output_text.trim();
  }

  return (
    data.output
      ?.flatMap((item) => item.content ?? [])
      .map((content) => content.text)
      .filter((text): text is string => typeof text === "string")
      .join("\n")
      .trim() ?? ""
  );
}

async function getOpenAIErrorDetails(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { error?: { message?: unknown } };
    const message = body.error?.message;

    return typeof message === "string" ? `: ${message}` : "";
  } catch {
    return "";
  }
}
