import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Increase payload size for base64 images
  app.use(express.json({ limit: "50mb" }));

  // API Route
  app.post("/api/analyze", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is missing" });
      }

      const { frames } = req.body;
      const ai = new GoogleGenAI({ apiKey });

      const parts: any[] = [];
      if (frames && frames.length > 0) {
        frames.forEach((frame: string) => {
          // Frame is something like data:image/jpeg;base64,...
          const dataMatch = frame.match(/^data:(image\/\w+);base64,(.+)$/);
          if (dataMatch && dataMatch.length === 3) {
            parts.push({
              inlineData: {
                mimeType: dataMatch[1],
                data: dataMatch[2],
              },
            });
          }
        });
      }

      parts.push({
        text: `You are an expert social media copywriter specializing in viral content (like Xiaohongshu/TikTok). Analyze these video frames (or general context if 0 frames) and generate a JSON response with:
1. "hooks": An array of 1 object { id: '01', title: 'Hook Name', content: 'Catchy 1-sentence hook', impact: 95 }
2. "caption": A catchy multi-paragraph post caption using lots of emojis, emotion, and engaging structure. Use <br/> for line breaks instead of \n explicitly. Make it around 3-4 paragraphs.
3. "tags": An array of 4-6 relevant trending hashtags.

Return ONLY valid JSON. No markdown syntax block wrapped around it.`
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-preview",
        contents: { parts },
        config: {
          responseMimeType: "application/json",
        }
      });

      const responseText = response.text || "{}";
      const data = JSON.parse(responseText);

      res.json(data);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
