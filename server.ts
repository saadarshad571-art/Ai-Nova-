import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI server-side client lazily / safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in secrets.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "AI Nova", time: new Date().toISOString() });
});

// AI Nova Smart AI Assistant Route
app.post("/api/ai/assistant", async (req, res) => {
  try {
    const { prompt, context } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const ai = getGeminiClient();
    const systemInstruction = `You are AI Nova Assistant, the friendly and highly knowledgeable AI expert for the "AI Nova" platform (Tagline: Learn • Apply • Grow).
Your mission is to make Artificial Intelligence, AI tools, prompt engineering, and digital marketing practical, easy to understand, and actionable for beginners, students, freelancers, creators, and entrepreneurs.
Keep responses engaging, nicely formatted with Markdown, clear, bulleted where applicable, and encouraging. Never suggest fake products. Offer practical advice.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: context ? `Context: ${context}\n\nUser Question: ${prompt}` : prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return res.json({ result: response.text });
  } catch (error: any) {
    console.error("AI Assistant Error:", error);
    return res.status(500).json({
      error: error?.message || "Failed to generate AI response. Please check API key setup.",
    });
  }
});

// Prompt Engineering Optimizer Route
app.post("/api/ai/prompt-optimizer", async (req, res) => {
  try {
    const { rawPrompt, targetTool } = req.body;
    if (!rawPrompt) {
      return res.status(400).json({ error: "rawPrompt is required" });
    }

    const ai = getGeminiClient();
    const systemInstruction = `You are the AI Nova Prompt Engineering Master.
Analyze the user's raw prompt idea for ${targetTool || "Generative AI"} and return an optimized, professional-grade prompt structure including:
1. Role / Persona
2. Clear Context & Task
3. Input Constraints & Output Format
4. Exemplar / Structural Guidance
5. Ready-to-copy Optimized Prompt
Structure your output using clean Markdown headings.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: `Transform this raw idea into a high-performing prompt: "${rawPrompt}"`,
      config: {
        systemInstruction,
        temperature: 0.4,
      },
    });

    return res.json({ result: response.text });
  } catch (error: any) {
    console.error("Prompt Optimizer Error:", error);
    return res.status(500).json({
      error: error?.message || "Failed to optimize prompt.",
    });
  }
});

// Course Pathfinder / Recommendation Route
app.post("/api/ai/course-recommend", async (req, res) => {
  try {
    const { goal, skillLevel, background } = req.body;
    const ai = getGeminiClient();

    const prompt = `User Profile:
- Goal: ${goal || "Learn AI and Digital Marketing"}
- Skill Level: ${skillLevel || "Beginner"}
- Background: ${background || "Student / Freelancer"}

As AI Nova's Chief Learning Strategist, provide a 3-step learning roadmap and recommend which AI Nova course module to start with (e.g. "AI Fundamentals for Beginners", "Prompt Engineering Masterclass", "AI for Freelancers", or "AI + Digital Marketing"). Provide specific actionable tips.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        temperature: 0.6,
      },
    });

    return res.json({ result: response.text });
  } catch (error: any) {
    console.error("Course Recommendation Error:", error);
    return res.status(500).json({
      error: error?.message || "Failed to generate course recommendations.",
    });
  }
});

async function startServer() {
  // Vite middleware setup for dev / fallback for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[AI Nova Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
