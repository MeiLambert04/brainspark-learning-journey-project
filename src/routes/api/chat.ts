import { createOpenAI } from "@ai-sdk/openai";
import { createFileRoute } from "@tanstack/react-router";
import { streamText } from "ai";
import { z } from "zod";
import { GRADES } from "@/content/grades";

const INSTRUCTIONS = `You are Sparky, the friendly BrainSpark learning helper for K-12 students.
Rules: be kind, short and age-appropriate. Explain step by step and ask guiding questions instead of just giving homework answers.
Never ask for or store personal information (full name, address, school, phone, photos). If a student shares it, gently remind them not to.
Money topics use pretend coins only; never give real investment advice or help with real wallets or purchases.
For unsafe, adult or upsetting topics, kindly decline and suggest talking to a trusted adult.
Reply in the same language the student uses (English or Spanish).`;

const chatRequest = z.object({
  grade: z.string().nullish(),
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      parts: z.array(z.object({ type: z.literal("text"), text: z.string() })),
    }),
  ).min(1),
});

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env["OPENAI_API_KEY"]?.trim();
        if (!apiKey) return Response.json({ error: "AI chat is unavailable." }, { status: 503 });

        const parsed = chatRequest.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return Response.json({ error: "Invalid chat request." }, { status: 400 });

        const { grade, messages } = parsed.data;
        const gradeLabel = GRADES.find(({ id }) => id === grade)?.label.en;
        const openai = createOpenAI({ apiKey });
        return streamText({
          model: openai.responses(process.env["OPENAI_MODEL"]?.trim() || "gpt-4.1-mini"),
          instructions: gradeLabel ? `${INSTRUCTIONS}\nThe student is in ${gradeLabel}.` : INSTRUCTIONS,
          messages: messages.slice(-20).map(({ role, parts }) => ({
            role,
            content: parts.map(({ text }) => text).join(""),
          })),
          abortSignal: request.signal,
          providerOptions: { openai: { store: false } },
        }).toUIMessageStreamResponse();
      },
    },
  },
});
