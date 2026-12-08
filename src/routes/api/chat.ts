import { createFileRoute } from "@tanstack/react-router";
import { helperChatResponse } from "@/lib/helper-chat.server";

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: ({ request }) => helperChatResponse(request),
    },
  },
});
