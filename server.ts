import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialize Gemini client to prevent crashes if key is initially empty
let aiClient: GoogleGenAI | null = null;

function getAiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY environment variable is not configured in the Secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Routes

// 1. Evaluate user's IELTS Speaking response
app.post("/api/evaluate", async (req, res) => {
  try {
    const { topic, question, answer, vocabularyList, idiomsList } = req.body;

    if (!question || !answer) {
      return res.status(400).json({ error: "Question and answer are required." });
    }

    const ai = getAiClient();

    const systemInstruction = `You are an expert, highly encouraging IELTS Speaking Examiner and Language Coach.
Your task is to evaluate a candidate's speaking response for a specific topic, grade it based on the official IELTS criteria, and rewrite it at a perfect Band 9 level.
Be constructive, realistic, and positive. Avoid overly harsh criticism, but be honest about the band score.
Ensure that the Band 9 rewritten version sounds natural, elegant, and uses 1-2 words from the provided vocabulary list or idioms list if relevant, but do not force them if they don't fit.`;

    const prompt = `
Topic: ${topic || "General"}
IELTS Speaking Question: "${question}"
Candidate's Response: "${answer}"

Available Vocabulary Words (for references): ${JSON.stringify(vocabularyList || [])}
Available Idioms (for references): ${JSON.stringify(idiomsList || [])}

Please analyze the candidate's response and provide feedback under the following structure:
1. Estimated Band Score (between 1.0 and 9.0 in increments of 0.5, e.g., '6.5', '7.0').
2. Fluency and Coherence feedback: Assess flow, pauses, connectors, and relevance.
3. Lexical Resource feedback: Assess vocabulary usage, and note if they used any vocabulary or idioms from the list.
4. Grammatical Range & Accuracy feedback: Correct any grammatical errors gently and explain.
5. List of words from the vocabulary/idioms list they successfully used (or if they didn't, leave it empty).
6. A perfect Band 9 version: Rewrite their answer to sound like a native speaker who would get a Band 9, keeping it conversational, authentic, and memorable. It should incorporate the available topic vocabulary where natural.
7. Top 3 actionable tips for this candidate to improve.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            estimatedBand: {
              type: Type.STRING,
              description: "The estimated IELTS Band score (e.g., '6.5' or '7.0').",
            },
            fluencyFeedback: {
              type: Type.STRING,
              description: "Feedback on their fluency, speed, and organization of ideas.",
            },
            lexicalFeedback: {
              type: Type.STRING,
              description: "Feedback on their vocabulary variety, and whether they used appropriate collocations.",
            },
            grammarFeedback: {
              type: Type.STRING,
              description: "Specific feedback on their grammar, noting any errors and correcting them.",
            },
            usedVocab: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of words or idioms from the provided lists that they successfully used in their response.",
            },
            band9Version: {
              type: Type.STRING,
              description: "A beautifully rewritten version of their response at a perfect Band 9 level. It must be natural, speakable, and rich with cohesive devices.",
            },
            tips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 highly actionable, concrete speaking tips for this user.",
            },
          },
          required: [
            "estimatedBand",
            "fluencyFeedback",
            "lexicalFeedback",
            "grammarFeedback",
            "usedVocab",
            "band9Version",
            "tips",
          ],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response content from Gemini.");
    }

    res.json(JSON.parse(resultText.trim()));
  } catch (error: any) {
    console.error("Evaluation error:", error);
    res.status(500).json({ error: error.message || "An unexpected error occurred during evaluation." });
  }
});

// 2. Generate a Band 9 sample answer for a given question
app.post("/api/generate-sample", async (req, res) => {
  try {
    const { topic, question, vocabularyList, idiomsList } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question is required." });
    }

    const ai = getAiClient();

    const systemInstruction = `You are an elite IELTS Speaking Coach. 
Your goal is to provide a flawless, realistic Band 9 model answer to an IELTS speaking question.
The answer should sound completely spoken (not like written essays), engaging, and memorable. It must weave in 2-3 high-level vocabulary words or idioms naturally.`;

    const prompt = `
Topic: ${topic || "General"}
Question: "${question}"

Please generate a Band 9 sample speaking response.
Try to naturally utilize these words if possible: ${JSON.stringify(vocabularyList || [])}
Try to naturally utilize these idioms if possible: ${JSON.stringify(idiomsList || [])}

Provide the response in the following structured JSON format:
{
  "sampleAnswer": "The Band 9 spoken response...",
  "explanation": "Brief explanation of why this answer is Band 9 (e.g., specific lexical choices, structural flow, or conversational fillers used)."
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sampleAnswer: {
              type: Type.STRING,
              description: "The complete spoken model answer at a Band 9 level.",
            },
            explanation: {
              type: Type.STRING,
              description: "A concise breakdown of the high-level vocabulary, idioms, or structures used and why they scored so well.",
            },
          },
          required: ["sampleAnswer", "explanation"],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response content from Gemini.");
    }

    res.json(JSON.parse(resultText.trim()));
  } catch (error: any) {
    console.error("Sample generation error:", error);
    res.status(500).json({ error: error.message || "An unexpected error occurred." });
  }
});

// Vite Middleware for Development vs Production Static Serving
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

initServer().catch((err) => {
  console.error("Failed to start full-stack server:", err);
});
