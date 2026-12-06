import { streamResponse, GatewayError } from "@lovable.dev/ai-gateway";
import { createUIMessageStream, createUIMessageStreamResponse } from "ai";
import { z } from "zod";
import { GRADES } from "@/content/grades";

const INSTRUCTIONS = `You are Sparky, the friendly BrainSpark learning helper for K-12 students.
Be kind, brief, age-appropriate and bilingual (English and Spanish). Explain one step at a time and ask guiding questions rather than giving homework answers.
Never ask for personal information (full name, address, school, phone, photos). If a student shares it, remind them not to and do not repeat it.
Use pretend coins only. Never give real investment advice or help with real wallets or purchases.
For unsafe, adult or upsetting topics, kindly decline and suggest talking to a trusted adult.
Reply in the student's language. For Kindergarten to Grade 2 use simple words and short sentences. Explain letter sounds carefully and encourage reading with a trusted adult.`;

export const chatRequest = z.object({
  grade: z.string().max(2).nullish(),
  messages: z.array(z.object({
    role: z.enum(["user", "assistant"]),
    parts: z.array(z.object({ type: z.literal("text"), text: z.string().max(12000) })).min(1).max(8),
  })).min(1).max(40),
});

export async function helperChatResponse(request: Request): Promise<Response> {
  const origin = request.headers.get("origin");
  if ((origin && origin !== new URL(request.url).origin) || request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ error: "This chat is only available inside BrainSpark." }, { status: 403 });
  }
  const parsed = chatRequest.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Invalid chat request." }, { status: 400 });
  const { grade, messages } = parsed.data;
  const gradeLabel = GRADES.find(({ id }) => id === grade)?.label.en;
  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      // The gateway manages credentials and uses the zero-retention Responses surface.
      const response = await streamResponse({
        model: "openai/gpt-6-astra",
        instructions: gradeLabel ? `${INSTRUCTIONS}\nThe student is in ${gradeLabel}.` : INSTRUCTIONS,
        input: messages.slice(-20).map(({ role, parts }) => ({
          role,
          content: parts.map(({ text }) => text).join(""),
        })),
      }, { signal: request.signal });
      const id = crypto.randomUUID();
      writer.write({ type: "start", messageId: id });
      writer.write({ type: "text-start", id });
      for await (const event of response) {
        if (event.type === "response.output_text.delta" || event.type === "response.refusal.delta") {
          writer.write({ type: "text-delta", id, delta: event.delta });
        } else if (event.type === "response.failed" || event.type === "response.incomplete" || event.type === "error") {
          throw new Error("Sparky’s response did not finish.");
        }
      }
      writer.write({ type: "text-end", id });
      writer.write({ type: "finish" });
    },
    onError: (error) => {
      // Keep student prompts out of application logs.
      if (error instanceof GatewayError) console.error("Sparky gateway failure", { code: error.code, ids: error.ids });
      else console.error("Sparky response failed");
      return "Sparky couldn’t answer right now. Please try again. / Sparky no pudo responder. Intenta de nuevo.";
    },
  });
  return createUIMessageStreamResponse({ stream, headers: { "Cache-Control": "no-store" } });
}