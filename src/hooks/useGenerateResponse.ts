import { useCallback, useState } from "react";

export type Entry = {
  name: string;
  type: string;
  location: string;
  summary: string;
  relevance_score: string;
  source: string;
  id: string;
  brief_id: string;
};
export type GenerateResponse = Array<Entry>;

export type UseGenerateResponseResult = {
  response: GenerateResponse | null;
  loading: boolean;
  error: string | null;
  generate: (prompt: string) => Promise<GenerateResponse | null>;
  reset: () => void;
};

/**
 * useGenerateResponse provides a shared handler for triggering a prompt-based generation flow.
 * Back-end integration is not yet available, so the hook currently returns a mocked response
 * while preserving loading / error semantics and a reset helper.
 */
export const useGenerateResponse = (): UseGenerateResponseResult => {
  const [response, setResponse] = useState<GenerateResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(async (prompt: string) => {
    const trimmedPrompt = prompt.trim();

    if (!trimmedPrompt) {
      const validationMessage = "Prompt cannot be empty";
      setError(validationMessage);
      setResponse(null);
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        "https://andrewkrasty.app.n8n.cloud/webhook/1c0f2ba1-8615-421a-8dcf-db38e04e8ed6",
        {
          method: "POST",
          body: JSON.stringify({ brief: trimmedPrompt }),
        }
      );
      const data = await response.json();
      setResponse(data);
      return data;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to generate response";
      setError(message);
      setResponse(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResponse(null);
    setError(null);
  }, []);

  return { response, loading, error, generate, reset };
};

export default useGenerateResponse;
