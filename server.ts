import "dotenv/config";
import crypto from "crypto";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in environment variables.");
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

interface SandboxKeyRecord {
  id: string;
  key: string;
  label: string;
  scope: string;
  createdAt: string;
}

const sandboxKeys = new Map<string, SandboxKeyRecord>();

// Pre-seed one active demo project key so generated apps work immediately
const defaultDemoKey: SandboxKeyRecord = {
  id: "default-studio-key",
  key: "wk_live_studio_9f4a2c8e1b7d",
  label: "W.Code Studio Primary Project Key",
  scope: "read:data,write:project,ai:proxy",
  createdAt: new Date().toISOString(),
};
sandboxKeys.set(defaultDemoKey.key, defaultDemoKey);

const LANG_INSTRUCTIONS: Record<string, string> = {
  uz: "Respond in clear, natural, professional Uzbek (Latin script). Any code comments, UI copy, README, and explanations must be in Uzbek, while keeping programming keywords valid.",
  ru: "Respond in clear, natural, professional Russian. Any code comments, UI copy, README, and explanations must be in Russian, while keeping programming keywords valid.",
  en: "Respond in clear, natural, professional English. Any code comments, UI copy, README, and explanations must be in English.",
};

function getLangInstruction(lang?: string): string {
  return LANG_INSTRUCTIONS[lang || "uz"] || LANG_INSTRUCTIONS.uz;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  // Health endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "wcode-ai-terminal-studio" });
  });

  // Generate sandboxed project API key for the user's w.code project
  app.post("/api/sandbox/create-key", (req, res) => {
    const label = String(req.body?.label || "W.Code Web Project").slice(0, 60);
    const scope = String(req.body?.scope || "read:data,write:project,ai:proxy");
    const prefix = req.body?.mode === "test" ? "wk_test_" : "wk_live_";
    const token = prefix + crypto.randomBytes(12).toString("hex");
    const record: SandboxKeyRecord = {
      id: crypto.randomUUID(),
      key: token,
      label,
      scope,
      createdAt: new Date().toISOString(),
    };
    sandboxKeys.set(token, record);
    res.json({ keyRecord: record });
  });

  app.get("/api/sandbox/keys", (_req, res) => {
    res.json({ keys: Array.from(sandboxKeys.values()) });
  });

  // Live sandbox data API for user's w.code websites to fetch in preview
  app.get("/api/sandbox/demo-data", (req, res) => {
    const providedKey = String(req.headers["x-wcode-key"] || req.query.key || "");
    const valid = !providedKey || sandboxKeys.has(providedKey);
    if (!valid) {
      res.status(401).json({
        error: "Invalid w.code project key. Generate or connect a key in API Keys panel.",
      });
      return;
    }
    res.json({
      status: "connected",
      project: providedKey ? sandboxKeys.get(providedKey)?.label : "Open Sandbox",
      timestamp: new Date().toISOString(),
      telemetry: {
        activeNodes: 12,
        renderProfile: "3D-PBR-Ultra",
        languages: ["uz", "ru", "en"],
        uptimePercent: 99.98,
      },
      items: [
        { id: 1, name: "3D Spatial Web Engine", stack: "Three.js + WebGL2", status: "active" },
        { id: 2, name: "FastAPI Python Backend", stack: "Python 3.12 + Uvicorn", status: "active" },
        { id: 3, name: "Termux Kali Bridge", stack: "POSIX Shell + Node", status: "ready" },
      ],
    });
  });

  // AI Proxy for user's generated w.code websites
  app.post("/api/sandbox/ai-proxy", async (req, res) => {
    const providedKey = String(req.headers["x-wcode-key"] || req.body?.key || "");
    if (!providedKey || !sandboxKeys.has(providedKey)) {
      res.status(401).json({ error: "Missing or invalid x-wcode-key header." });
      return;
    }
    const prompt = String(req.body?.prompt || "").trim();
    if (!prompt) {
      res.status(400).json({ error: "Prompt is required." });
      return;
    }
    try {
      const response = await getAiClient().models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction: getLangInstruction(req.body?.lang),
        },
      });
      res.json({ text: response.text ?? "" });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "AI proxy error";
      res.status(500).json({ error: message });
    }
  });

  // AI Architect: Generates full multi-file websites + 3D graphics + backend Python/Node code
  app.post("/api/ai/generate-project", async (req, res) => {
    const prompt = String(req.body?.prompt || "").trim();
    const lang = String(req.body?.lang || "uz");
    const include3D = Boolean(req.body?.include3D ?? true);
    const activeProjectKey = String(req.body?.projectKey || defaultDemoKey.key);

    if (!prompt) {
      res.status(400).json({ error: "Prompt is required." });
      return;
    }

    try {
      const systemPrompt = [
        "You are W.Code Studio AI Architect, an elite full-stack web & 3D WebGL engineer.",
        getLangInstruction(lang),
        "Generate a complete, cohesive multi-file project for the W.Code IDE.",
        "Always include clean, working code in: index.html, style.css, index.js, my.py, README.md, and server.js.",
        include3D
          ? "For index.html and index.js, build a modern, high-definition interactive 3D website using Three.js via ESM CDN (https://esm.sh/three@0.175.0) or rich HTML5 3D/Canvas perspective visuals with crisp dark/light typography, responsive layout, and zero broken image URLs."
          : "Build a clean, modern responsive website with crisp typography and interactive JavaScript.",
        `Wire live API connectivity into index.js and my.py using endpoint '/api/sandbox/demo-data' with header 'x-wcode-key': '${activeProjectKey}' so the preview immediately connects to real backend data.`,
        "Write comments and user-facing strings inside the code files in the requested language (Uzbek, Russian, or English).",
      ].join(" ");

      const response = await getAiClient().models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Create a complete project for: ${prompt}`,
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              explanation: {
                type: Type.STRING,
                description: "Clear explanation of the built architecture, 3D scene, and API wiring in the target language.",
              },
              scene3D: {
                type: Type.OBJECT,
                properties: {
                  preset: {
                    type: Type.STRING,
                    description: "One of: quantum-core, cyber-city, orbital-prism, neural-lattice",
                  },
                  accentHex: {
                    type: Type.STRING,
                    description: "Hex color like #06B6D4 or #F59E0B",
                  },
                  wireframe: { type: Type.BOOLEAN },
                },
              },
              files: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    language: { type: Type.STRING },
                    content: { type: Type.STRING },
                  },
                },
              },
              terminalCommands: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "2-4 helpful terminal commands to run or inspect the project.",
              },
            },
          },
        },
      });

      const raw = (response.text ?? "{}").trim();
      const parsed = JSON.parse(raw);
      res.json(parsed);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to generate project";
      res.status(500).json({ error: message });
    }
  });

  // AI Tutor & Terminal Mentor
  app.post("/api/ai/chat", async (req, res) => {
    const message = String(req.body?.message || "").trim();
    const lang = String(req.body?.lang || "uz");
    const mode = String(req.body?.mode || "architect");
    const activeFile = String(req.body?.activeFile || "");
    const activeCode = String(req.body?.activeCode || "").slice(0, 4000);
    const terminalHistory = Array.isArray(req.body?.terminalHistory)
      ? req.body.terminalHistory.slice(-8).join("\n")
      : "";

    if (!message) {
      res.status(400).json({ error: "Message is required." });
      return;
    }

    const modeInstructions: Record<string, string> = {
      "tutor-wcode":
        "You are an expert coding mentor teaching the W.Code IDE step by step. Explain HTML, CSS, JS, Python, and backend files clearly with practical examples.",
      "tutor-terminal":
        "You are an expert Linux, Termux, and Kali Linux instructor. Teach terminal commands safely, explain flags clearly, and show Uzbek/Russian/English equivalents.",
      "explain-code":
        "Explain the user's currently open file line by line, highlight strengths, bugs, and security/performance improvements.",
      "api-helper":
        "Explain how API keys work safely on backends (.env, headers, REST/JSON) and give copy-ready fetch() and Python requests examples wired to /api/sandbox/demo-data.",
      architect:
        "You are W.Code Studio AI Assistant. Help the user build 3D websites, debug code, master the terminal, and connect APIs cleanly.",
    };

    try {
      const contextBlock = [
        activeFile ? `Current active file in w.code: ${activeFile}\n\`\`\`\n${activeCode}\n\`\`\`` : "",
        terminalHistory ? `Recent terminal commands:\n${terminalHistory}` : "",
      ]
        .filter(Boolean)
        .join("\n\n");

      const response = await getAiClient().models.generateContent({
        model: "gemini-4-hydrogen",
        contents: contextBlock ? `${contextBlock}\n\nUser question: ${message}` : message,
        config: {
          systemInstruction: `${getLangInstruction(lang)} ${modeInstructions[mode] || modeInstructions.architect} Keep answers practical, structured, and crisp. Include runnable terminal commands or code blocks when helpful.`,
        },
      });

      res.json({ reply: response.text ?? "" });
    } catch (err: unknown) {
      const messageErr = err instanceof Error ? err.message : "AI chat request failed";
      res.status(500).json({ error: messageErr });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`W.Code AI Terminal Studio running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
