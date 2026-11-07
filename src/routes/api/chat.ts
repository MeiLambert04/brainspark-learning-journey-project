import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, type UIMessage } from "ai";
import { createResponsesCall } from "@/server/ai/responses";

const INSTRUCTIONS = `You are Sparky, the friendly BrainSpark learning helper for K-12 students.
Rules: be kind, short and age-appropriate. Explain step by step and ask guiding questions instead of just giving homework answers.
Never ask for or store personal information (full name, address, school, phone, photos). If a student shares it, gently remind them not to.
Money topics use pretend coins only; never give real investment advice or help with real wallets or purchases.
For unsafe, adult or upsetting topics, kindly decline and suggest talking to a trusted adult.
Reply in the same language the student uses (English or Spanish).`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env["LOVABLE_API_KEY"];
        if (!apiKey) return Response.json({ error: "AI is not configured." }, { status: 500 });
        const body = (await request.json()) as { messages?: UIMessage[]; grade?: string };
        const messages = (body.messages ?? []).slice(-20);
        const grade = typeof body.grade === "string" ? body.grade.slice(0, 3) : "";
        try {
          const call = createResponsesCall(
            request,
            { baseURL: "https://ai.gateway.lovable.dev/v1", apiKey, model: "openai/gpt-6-astra" },
            await convertToModelMessages(messages),
            INSTRUCTIONS + (grade ? `\nThe student is in grade ${grade}.` : ""),
          );
          return call.response();
        } catch (e) {
          if (request.signal.aborted) return new Response(null, { status: 499 });
          return Response.json({ error: e instanceof Error ? e.message : "AI error" }, { status: 502 });
        }
      },
    },
  },
});
