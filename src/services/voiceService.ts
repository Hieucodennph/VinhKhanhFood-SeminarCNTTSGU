import { GoogleGenAI, Modality } from "@google/genai";
import OpenAI from "openai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY, dangerouslyAllowBrowser: true }) : null;

const CAMBAI_LANG_MAP: Record<string, number> = {
  'vi': 106,
  'en': 1,
  'zh': 3,
  'ja': 11,
  'ko': 12,
  'es': 6,
  'fr': 7,
  'de': 8,
  'it': 10,
  'pt': 13,
  'ru': 14,
  'ar': 15,
  'th': 105,
  'id': 107,
  'ms': 108,
  'hi': 110,
  'nl': 111,
  'tr': 112
};

const GOOGLE_TTS_LANG_MAP: Record<string, string> = {
  'vi': 'vi',
  'en': 'en',
  'zh': 'zh-CN',
  'ja': 'ja',
  'ko': 'ko',
  'es': 'es',
  'fr': 'fr',
  'de': 'de',
  'it': 'it',
  'pt': 'pt',
  'ru': 'ru',
  'ar': 'ar',
  'th': 'th',
  'id': 'id',
  'ms': 'ms',
  'hi': 'hi',
  'nl': 'nl',
  'tr': 'tr'
};

async function generateCambAiAudio(text: string, lang: string): Promise<string> {
  console.log(`[Camb.ai] Starting TTS via Proxy for lang: ${lang}, text: ${text.slice(0, 30)}...`);
  try {
    const baseLang = lang.split('-')[0].toLowerCase();
    const langId = CAMBAI_LANG_MAP[baseLang] || 106;
    
    const createResponse = await fetch("/api/tts/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        text,
        voice_id: 1,
        language: langId
      })
    });

    if (!createResponse.ok) {
      const errorData = await createResponse.json().catch(() => ({}));
      throw new Error(`Camb.ai proxy create failed (${createResponse.status}): ${JSON.stringify(errorData)}`);
    }
    
    const { task_id } = await createResponse.json();
    console.log(`[Camb.ai] Task created: ${task_id}`);

    // 2. Poll for result
    for (let i = 0; i < 30; i++) {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const statusResponse = await fetch(`/api/tts/status/${task_id}`);
      
      if (!statusResponse.ok) {
        console.warn(`[Camb.ai] Proxy poll failed (${statusResponse.status}), retrying...`);
        continue;
      }
      
      const statusData = await statusResponse.json();
      console.log(`[Camb.ai] Poll status: ${statusData.status}`);
      
      if (statusData.status === "SUCCESS") {
        if (statusData.audio_url) {
          const rawUrl = statusData.audio_url.startsWith('http') 
            ? statusData.audio_url 
            : `https://api.camb.ai${statusData.audio_url}`;
          
          // Wrap in proxy to avoid CORS/Codec issues
          const finalUrl = `/api/proxy-audio?url=${encodeURIComponent(rawUrl)}`;
          console.log(`[Camb.ai] Success! Proxied Audio URL: ${finalUrl}`);
          return finalUrl;
        }
        throw new Error("Camb.ai success but no audio_url");
      } else if (statusData.status === "FAILED") {
        throw new Error(`Camb.ai task failed: ${JSON.stringify(statusData)}`);
      }
    }

    throw new Error("Camb.ai polling timeout after 45 seconds");
  } catch (error) {
    console.error("[Camb.ai] Error:", error);
    throw error;
  }
}

function pcmToWav(pcmBase64: string, sampleRate: number = 24000): Blob {
  if (!pcmBase64) return new Blob();
  
  try {
    // Clean base64 string
    const cleanedBase64 = pcmBase64.replace(/\s/g, '');
    const binaryString = atob(cleanedBase64);
    let len = binaryString.length;
    
    // Ensure even length for 16-bit PCM
    if (len % 2 !== 0) {
      len--;
    }
    
    if (len <= 0) return new Blob();

    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    const wavHeader = new ArrayBuffer(44);
    const view = new DataView(wavHeader);

    // RIFF identifier
    view.setUint32(0, 0x52494646, false); // "RIFF"
    // file length
    view.setUint32(4, 36 + len, true);
    // RIFF type
    view.setUint32(8, 0x57415645, false); // "WAVE"
    // format chunk identifier
    view.setUint32(12, 0x666d7420, false); // "fmt "
    // format chunk length
    view.setUint32(16, 16, true);
    // sample format (1 = PCM)
    view.setUint16(20, 1, true);
    // channel count (1 = Mono)
    view.setUint16(22, 1, true);
    // sample rate
    view.setUint32(24, sampleRate, true);
    // byte rate (sample rate * block align)
    view.setUint32(28, sampleRate * 2, true);
    // block align (channel count * bytes per sample)
    view.setUint16(32, 2, true);
    // bits per sample
    view.setUint16(34, 16, true);
    // data chunk identifier
    view.setUint32(36, 0x64617461, false); // "data"
    // data chunk length
    view.setUint32(40, len, true);

    const wavBytes = new Uint8Array(44 + len);
    wavBytes.set(new Uint8Array(wavHeader), 0);
    wavBytes.set(bytes, 44);

    return new Blob([wavBytes], { type: 'audio/wav' });
  } catch (e) {
    console.error('pcmToWav conversion failed:', e);
    return new Blob();
  }
}

// [SEARCH: TTS_SERVICE] - Logic chuyển đổi văn bản thành giọng nói sử dụng Camb.ai (Ưu tiên), Gemini hoặc OpenAI
export async function translateAndGenerateAudio(text: string, targetLang: string, retries: number = 3): Promise<{ translatedText: string, audioUrl: string, provider: string }> {
  let lastError: any;

  for (let i = 0; i < retries; i++) {
    try {
      // 1. Translate (Gemini - Free)
      const translationResponse = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Translate the following Vietnamese text to ${targetLang}. Only return the translated text: "${text}"`,
      });
      
      const translatedText = translationResponse.text || text;

      // 2. Generate TTS
      const { url, provider } = await generateAudio(translatedText, targetLang);
      
      return { translatedText, audioUrl: url, provider };
    } catch (error: any) {
      lastError = error;
      const isRateLimit = error.message?.includes('429') || error.message?.includes('RESOURCE_EXHAUSTED');
      
      if (isRateLimit && i < retries - 1) {
        const delay = Math.pow(2, i + 2) * 1000;
        console.warn(`Rate limit hit in translation/TTS, retrying in ${delay}ms... (Attempt ${i + 1}/${retries})`);
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      throw error;
    }
  }
  throw lastError;
}

export const TARGET_LANGUAGES = [
  { code: 'vi', name: 'Tiếng Việt (Vietnamese)', native: 'Tiếng Việt' },
  { code: 'en', name: 'Tiếng Anh (US, UK, AU, CA)', native: 'English' },
  { code: 'ja', name: 'Tiếng Nhật (Japanese)', native: '日本語' },
  { code: 'zh', name: 'Tiếng Trung (Mandarin Chinese)', native: '中文' },
  { code: 'de', name: 'Tiếng Đức (German)', native: 'Deutsch' },
  { code: 'fr', name: 'Tiếng Pháp (French)', native: 'Français' },
  { code: 'es', name: 'Tiếng Tây Ban Nha (Spanish)', native: 'Español' },
  { code: 'hi', name: 'Tiếng Hindi', native: 'हिन्दी' },
  { code: 'ar', name: 'Tiếng Ả Rập (Arabic)', native: 'العربية' },
  { code: 'pt', name: 'Tiếng Bồ Đào Nha (Portuguese)', native: 'Português' },
  { code: 'it', name: 'Tiếng Ý (Italian)', native: 'Italiano' },
  { code: 'ko', name: 'Tiếng Hàn (Korean)', native: '한국어' },
  { code: 'nl', name: 'Tiếng Hà Lan (Dutch)', native: 'Nederlands' },
  { code: 'tr', name: 'Tiếng Thổ Nhĩ Kỳ (Turkish)', native: 'Türkçe' }
];

async function generateElevenLabsAudio(text: string, lang: string): Promise<string> {
  console.log("[ElevenLabs] Requesting high-quality TTS...");
  try {
    const response = await fetch("/api/tts/elevenlabs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });

    if (!response.ok) {
      if (response.status === 401) throw new Error("ELEVENLABS_NOT_CONFIGURED");
      // Don't throw a scary error name for quota issues
      if (response.status === 402) throw new Error("ELEVENLABS_QUOTA_EXCEEDED");
      throw new Error(`ElevenLabs proxy failed: ${response.status}`);
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    
    // Add fallback metadata to the blob URL (even though it's a blob, searchParams work in some contexts or we can wrap it)
    // Actually, we can't easily add searchParams to a blob URL in a way that URL searchParams will catch it.
    // Instead, let's return an object or handle it in generateAudio.
    return url;
  } catch (error: any) {
    if (error.message !== "ELEVENLABS_QUOTA_EXCEEDED" && error.message !== "ELEVENLABS_NOT_CONFIGURED") {
      console.error("[ElevenLabs] Error:", error);
    }
    throw error;
  }
}

// [SEARCH: TTS_SERVICE] - Hàm chính tạo âm thanh từ văn bản
export async function generateAudio(text: string, lang: string, retries: number = 2): Promise<{ url: string, provider: 'elevenlabs' | 'google' | 'browser' }> {
  const baseLang = lang.split('-')[0].toLowerCase();
  
  // 1. ƯU TIÊN SỐ 1: ElevenLabs (Nếu được cấu hình - Giọng AI cao cấp nhất)
  try {
    const audioUrl = await generateElevenLabsAudio(text, lang);
    console.log("[TTS] Using high-quality ElevenLabs voice");
    return {
      url: `${audioUrl}${audioUrl.includes('?') ? '&' : '?'}fallback_text=${encodeURIComponent(text)}&fallback_lang=${baseLang}`,
      provider: 'elevenlabs'
    };
  } catch (e: any) {
    if (e.message === "ELEVENLABS_NOT_CONFIGURED") {
      console.log("[TTS] ElevenLabs not configured, using fallback.");
    } else if (e.message === "ELEVENLABS_QUOTA_EXCEEDED" || e.message?.includes("402")) {
      console.warn("[TTS] ElevenLabs quota exhausted. Switching to Google Voice...");
    } else {
      console.warn("[TTS] ElevenLabs issue:", e.message || e);
    }
  }

  // 2. ƯU TIÊN SỐ 2: Google Translate TTS Proxy
  const googleLang = GOOGLE_TTS_LANG_MAP[baseLang] || baseLang;
  const proxyUrl = `/api/proxy-google-tts?text=${encodeURIComponent(text)}&lang=${googleLang}&fallback_text=${encodeURIComponent(text)}&fallback_lang=${baseLang}`;
  
  return {
    url: proxyUrl,
    provider: 'google'
  };
}

// [SEARCH: WHISPER] - Hàm chuyển đổi giọng nói thành văn bản sử dụng OpenAI Whisper
export async function transcribeAudio(audioBlob: Blob): Promise<string> {
  if (!openai) {
    throw new Error("OpenAI API key is missing. Cannot use Whisper.");
  }

  try {
    const file = new File([audioBlob], "recording.webm", { type: audioBlob.type });
    const transcription = await openai.audio.transcriptions.create({
      file: file,
      model: "whisper-1",
    });
    return transcription.text;
  } catch (error) {
    console.error("Whisper transcription failed:", error);
    throw error;
  }
}

export function speakWithBrowser(text: string, lang: string): Promise<string> {
  return new Promise((resolve) => {
    resolve(`speech-synthesis:${lang}:${text}`);
  });
}
