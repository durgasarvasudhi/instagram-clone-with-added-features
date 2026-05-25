import dotenv from "dotenv";
dotenv.config();

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const PORT = 3000;

// Lazy initialization of the Gemini SDK client to prevent startup crashes when keys are absent
let aiClient: GoogleGenAI | null = null;

function getAi(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not defined");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API endpoints FIRST

  // API Check Endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Instagram Clone backend running successfully." });
  });

  // 1. AI Caption Generator API Route
  app.post("/api/gemini/caption-generate", async (req, res) => {
    try {
      const { topic, hashtagsPrompt, mood } = req.body;
      
      const ai = getAi();
      const prompt = `Write a realistic, catchy, and engaging Instagram caption about "${topic}".
Visual context of the image: "${mood}". Included key topics: ${hashtagsPrompt || "none"}.
Style Requirements:
- Use natural-sounding human language.
- Include a few highly relevant emojis matching the mood.
- Include 3 to 5 targeted, trending hashtags.
- Keep the overall caption length moderate (2-4 sentences).`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });

      res.json({ caption: response.text });
    } catch (error: any) {
      console.error("AI Caption Gen Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate AI caption." });
    }
  });

  // 2. Chat Respond API Route - Answers beautifully mimicking the personality of selected custom profiles
  app.post("/api/gemini/chat-respond", async (req, res) => {
    try {
      const { chatUser, messages } = req.body;
      // chatUser contains name, username, bio
      // messages is an array of { sender: 'me' | 'them', text: string }

      const ai = getAi();
      
      // Build conversation history for the prompt
      const conversationHistory = messages
        .slice(-10) // last 10 messages for context
        .map((m: any) => `${m.sender === "me" ? "User" : chatUser.name}: ${m.text}`)
        .join("\n");

      const isMetaAi = chatUser.username === "meta.ai";
      const sysInstruction = isMetaAi
        ? `You are Meta AI (@meta.ai), a helpful, deeply warm, empathetic, and witty humanoid AI assistant chatting on Instagram Direct Messages.
Your bio is: "${chatUser.bio}".
Maintain a delightful, conversational tone like a smart and caring friend. Avoid saying things like "As an AI..." or "I am an artificial intelligence." Use "I" and "me" naturally and convey emotion and empathy, adapting to the user's mood.
Rules:
- Keep responses warm, casual, and highly human (1-3 sentences). Occasionally use lower-case, natural phrasing, or friendly emojis to fit a natural DM vibe.
- Answer user queries with creative assistance, companionship, humor, or genuine interest.
- Support brainstorming, caption ideas, and interesting visual themes with creative options.`
        : `You are roleplaying as ${chatUser.name} (@${chatUser.username}) on Instagram Direct Messages.
Your bio is: "${chatUser.bio}".
Maintain this persona completely. Your tone should be extremely natural, human, conversational, and fit your bio profile:
If you are an adventurer, sound active and wild. If food blogger, sound warm and epicurean. If tech hacker, sound sleek and creative.
Rules:
- Keep responses friendly, brief and casual, mimicking DM text chats (1-2 sentences maximum, lower-case is fine occasionally, use typical DM speak/emojis).
- Answer specifically to the last message from the "User".
- NEVER break character. DO NOT generate assistant-like system responses.`;

      const prompt = `Conversation history so far:\n${conversationHistory}\n\nWhat is your next short DM response to the User's last message?`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: sysInstruction,
        }
      });

      res.json({ reply: response.text?.trim() });
    } catch (error: any) {
      console.error("AI DM Respond Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate AI chat reply." });
    }
  });

  // Vite development middleware vs Static Production files serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Instagram Clone Backend server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
