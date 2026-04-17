import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { Server } from "socket.io";
import http from "http";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

let activeUsers: Record<string, { id: string, username: string, role: string, joinedAt: string }> = {};

io.on("connection", (socket) => {
  socket.on("user:join", (userData) => {
    activeUsers[socket.id] = {
      id: socket.id,
      username: userData.username || "Du khách",
      role: userData.role || "GUEST",
      joinedAt: new Date().toISOString()
    };
    io.emit("users:update", Object.values(activeUsers));
    console.log(`[REALTIME] ${activeUsers[socket.id].username} joined. Total: ${Object.keys(activeUsers).length}`);
  });

  socket.on("disconnect", () => {
    if (activeUsers[socket.id]) {
      const username = activeUsers[socket.id].username;
      delete activeUsers[socket.id];
      io.emit("users:update", Object.values(activeUsers));
      console.log(`[REALTIME] ${username} left. Total: ${Object.keys(activeUsers).length}`);
    }
  });

  socket.on("users:get", () => {
    socket.emit("users:update", Object.values(activeUsers));
  });
});

async function startServer() {
  const PORT = 3000;

  app.use(express.json());

  // Camb.ai Proxy Endpoints
  const CAMBAI_API_KEY = process.env.CAMBAI_API_KEY || "310f7b7f-aec3-460b-a9d7-7b1dae78fece";

  app.post("/api/tts/create", async (req, res) => {
    try {
      const response = await fetch("https://api.camb.ai/v1/tts", {
        method: "POST",
        headers: {
          "x-api-key": CAMBAI_API_KEY || "",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(req.body),
      });

      const data = await response.json();
      if (!response.ok) {
        return res.status(response.status).json(data);
      }
      res.json(data);
    } catch (error) {
      console.error("Proxy TTS Create Error:", error);
      res.status(500).json({ error: "Failed to proxy TTS request" });
    }
  });

  app.get("/api/tts/status/:taskId", async (req, res) => {
    try {
      const { taskId } = req.params;
      const response = await fetch(`https://api.camb.ai/v1/tts/${taskId}`, {
        headers: {
          "x-api-key": CAMBAI_API_KEY || "",
        },
      });

      const data = await response.json();
      if (!response.ok) {
        return res.status(response.status).json(data);
      }
      res.json(data);
    } catch (error) {
      console.error("Proxy TTS Status Error:", error);
      res.status(500).json({ error: "Failed to proxy status request" });
    }
  });

  // Proxy audio file to avoid CORS and codec issues
  app.get("/api/proxy-audio", async (req, res) => {
    const { url } = req.query;
    if (!url || typeof url !== "string") {
      return res.status(400).send("URL is required");
    }

    try {
      const audioResponse = await fetch(url);
      if (!audioResponse.ok) {
        return res.status(audioResponse.status).send("Failed to fetch audio");
      }

      const contentType = audioResponse.headers.get("content-type") || "audio/mpeg";
      const arrayBuffer = await audioResponse.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      res.setHeader("Content-Type", contentType);
      res.setHeader("Content-Length", buffer.length);
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.send(buffer);
    } catch (error) {
      console.error("Audio Proxy Error:", error);
      res.status(500).send("Internal Server Error");
    }
  });

  // ElevenLabs TTS Proxy
  app.post("/api/tts/elevenlabs", async (req, res) => {
    const ELEVENLABS_KEY = process.env.ELEVENLABS_API_KEY;
    if (!ELEVENLABS_KEY || ELEVENLABS_KEY.includes("TODO") || ELEVENLABS_KEY.includes("MY_")) {
      return res.status(401).json({ error: "ElevenLabs API Key is not configured" });
    }

    const { text, voice_id = "21m00Tcm4TlvDq8ikWAM" } = req.body; // Rachel is default multilingual voice
    
    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice_id}`, {
        method: "POST",
        headers: {
          "xi-api-key": ELEVENLABS_KEY,
          "Content-Type": "application/json",
          "accept": "audio/mpeg"
        },
        body: JSON.stringify({
          text,
          model_id: "eleven_multilingual_v2",
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75
          }
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        if (response.status === 402) {
          console.warn("[ElevenLabs] Quota exhausted (10k chars reached). Falling back to Google TTS.");
        } else {
          console.error(`ElevenLabs API Error (${response.status}):`, JSON.stringify(errData, null, 2));
        }
        return res.status(response.status).json(errData);
      }

      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      res.setHeader("Content-Type", "audio/mpeg");
      res.setHeader("Content-Length", buffer.length);
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.send(buffer);
    } catch (error) {
      console.error("ElevenLabs Proxy Error:", error);
      res.status(500).send("Failed to proxy ElevenLabs TTS");
    }
  });

  // Google Translate TTS Proxy (Free Fallback)
  app.get("/api/proxy-google-tts", async (req, res) => {
    const { text, lang } = req.query;
    if (!text || !lang) return res.status(400).send("Missing text or lang");
    
    const textStr = text as string;
    const langStr = lang as string;

    // Split text into chunks of 150 characters (safer limit)
    const chunks: string[] = [];
    let currentText = textStr;
    while (currentText.length > 0) {
      if (currentText.length <= 150) {
        chunks.push(currentText);
        break;
      }
      let chunk = currentText.substring(0, 150);
      const lastSpace = chunk.lastIndexOf(' ');
      const lastPunctuation = Math.max(chunk.lastIndexOf('.'), chunk.lastIndexOf(','), chunk.lastIndexOf('?'), chunk.lastIndexOf('!'));
      
      let splitIndex = 150;
      if (lastPunctuation > 100) {
        splitIndex = lastPunctuation + 1;
      } else if (lastSpace > 100) {
        splitIndex = lastSpace + 1;
      }
      
      chunk = currentText.substring(0, splitIndex).trim();
      if (chunk) chunks.push(chunk);
      currentText = currentText.substring(splitIndex).trim();
    }
    
    try {
      const buffers: Buffer[] = [];
      for (let i = 0; i < chunks.length; i++) {
        const chunk = chunks[i];
        if (!chunk) continue;
        
        // Build URL with parameters that make it look more like a standard browser request
        const url = new URL("https://translate.google.com/translate_tts");
        url.searchParams.append("ie", "UTF-8");
        url.searchParams.append("q", chunk);
        url.searchParams.append("tl", langStr);
        url.searchParams.append("total", chunks.length.toString());
        url.searchParams.append("idx", i.toString());
        url.searchParams.append("textlen", chunk.length.toString());
        url.searchParams.append("client", "tw-ob");
        url.searchParams.append("prev", "input");

        const response = await fetch(url.toString(), {
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            "Referer": "https://translate.google.com/",
            "Accept": "audio/mpeg,audio/*;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.5"
          }
        });
        
        if (!response.ok) {
          console.error(`Google TTS chunk failed: ${response.status} for chunk: ${chunk}`);
          // If 400, try a slightly different client OR skip this chunk
          continue; 
        }
        
        const contentType = response.headers.get("content-type");
        if (contentType && !contentType.includes("audio") && !contentType.includes("octet-stream")) {
          console.warn(`Google TTS returned non-audio content: ${contentType}. Likely a captcha or block.`);
          continue;
        }
        
        const arrayBuffer = await response.arrayBuffer();
        buffers.push(Buffer.from(arrayBuffer));
      }
      
      if (buffers.length === 0) throw new Error("All Google TTS chunks failed");
      
      const finalBuffer = Buffer.concat(buffers);
      
      res.setHeader("Content-Type", "audio/mpeg");
      res.setHeader("Content-Length", finalBuffer.length);
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.send(finalBuffer);
    } catch (error) {
      console.error("Google TTS Proxy Error:", error);
      res.status(500).send("Failed to proxy Google TTS");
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

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

// In production (Cloud Run), we need to call startServer to keep the process alive.
// In Vercel, startServer will still be called when imported, but the listen() might be redundant.
startServer().catch(err => {
  console.error("Server failed to start:", err);
});

export default app;
