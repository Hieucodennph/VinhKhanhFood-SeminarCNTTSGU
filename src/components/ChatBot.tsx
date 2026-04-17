import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';
import { Send, Bot, User, X, Sparkles, MapPin, Info, Mic, MicOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { POI } from '../types';
import { useTranslation } from 'react-i18next';
import { transcribeAudio } from '../services/voiceService';

interface ChatBotProps {
  pois: POI[];
  userLocation: [number, number] | null;
  onClose: () => void;
}

// [SEARCH: AI_CHAT] - Logic ChatBot AI sử dụng Gemini API và RAG context để hỗ trợ du khách
const ChatBot: React.FC<ChatBotProps> = ({ pois, userLocation, onClose }) => {
  const { t, i18n } = useTranslation();
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: t('welcome') + "! I am your Vinh Khanh AI assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const startRecording = async () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      alert("Your browser does not support speech recognition. Please use Chrome or Edge.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = i18n.language === 'vi' ? 'vi-VN' : 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsRecording(true);
      };

      recognition.onresult = (event: any) => {
        const text = event.results[0][0].transcript;
        setInput(text);
        if (text.trim()) {
          handleSend(text);
        }
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsRecording(false);
        if (event.error === 'not-allowed') {
          alert("Microphone access denied. Please:\n1. Click the microphone icon in your browser address bar and allow access.\n2. If you are in the preview, try opening the app in a new tab using the button at the top right.");
        } else if (event.error === 'network') {
          alert("Network error occurred. Please check your internet connection.");
        } else {
          alert(`Speech recognition error: ${event.error}`);
        }
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognition.start();
    } catch (error) {
      console.error("Microphone access error:", error);
      alert("Please allow microphone access to use voice input.");
    }
  };

  const stopRecording = () => {
    // Web Speech API usually stops automatically after result, 
    // but we can force stop if needed by storing recognition in a ref
    setIsRecording(false);
  };

  const handleSend = async (overrideInput?: string) => {
    const messageToSend = overrideInput || input;
    if (!messageToSend.trim() || loading) return;

    const userMsg = messageToSend;
    if (!overrideInput) setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      
      // RAG Context
      const currentLang = i18n.language.split('-')[0];
      const poiContext = pois.map(p => {
        const c = p.content[currentLang] || p.content['vi'];
        return `POI: ${c.name}, Type: ${p.type}, Info: ${c.description}, History: ${c.history}, Specialties: ${c.specialties?.join(', ')}, Hours: ${c.openingHours}, Price: ${c.priceRange}`;
      }).join('\n');

      const systemInstruction = `You are a helpful local guide for Vinh Khanh Food Street in Saigon. 
      User Location: ${userLocation ? userLocation.join(', ') : 'Unknown'}.
      Knowledge Base:
      ${poiContext}
      
      Rules:
      1. Answer in the user's language.
      2. Be concise and friendly.
      3. If asked about food, suggest specific POIs from the knowledge base.
      4. If asked for directions, mention the POIs nearby.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: { systemInstruction }
      });

      setMessages(prev => [...prev, { role: 'bot', text: response.text || "I'm sorry, I couldn't process that." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'bot', text: "Connection error. Please try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      className="fixed inset-0 sm:inset-auto sm:bottom-24 sm:right-6 sm:w-96 sm:h-[600px] bg-[#121a2e] sm:rounded-[2.5rem] shadow-2xl flex flex-col z-[100] overflow-hidden border border-slate-800"
    >
      <div className="bg-[#0a0f1e] p-6 flex items-center justify-between text-white border-b border-slate-800">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-900/40 border border-emerald-400/20">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-black italic tracking-tight uppercase">Vinh Khanh AI</p>
            <p className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.2em] mt-0.5">Online Assistant</p>
          </div>
        </div>
        <button onClick={onClose} className="p-3 hover:bg-white/5 rounded-2xl transition-all border border-transparent hover:border-slate-800">
          <X className="w-6 h-6 text-slate-500" />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#0a0f1e] custom-scrollbar">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-[1.5rem] text-sm font-medium leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-emerald-600 text-white rounded-tr-none shadow-lg shadow-emerald-900/20' 
                : 'bg-[#121a2e] text-slate-300 shadow-xl border border-slate-800 rounded-tl-none'
            }`}>
              <div className="prose prose-sm prose-invert max-w-none">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-[#121a2e] p-4 rounded-[1.5rem] rounded-tl-none shadow-xl border border-slate-800 flex gap-1.5">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" />
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.2s]" />
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-[#0a0f1e] border-t border-slate-800">
        <div className="flex gap-3">
          <button
            onClick={isRecording ? stopRecording : startRecording}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all shadow-xl ${
              isRecording 
                ? 'bg-red-500 text-white animate-pulse' 
                : 'bg-[#121a2e] text-slate-400 hover:text-emerald-400 border border-slate-800'
            }`}
          >
            {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={isRecording ? "Listening..." : t('search_placeholder')}
            className="flex-1 px-5 py-4 bg-[#121a2e] border border-slate-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm transition-all text-white font-bold"
          />
          <button 
            onClick={() => handleSend()}
            disabled={!input.trim() || loading || isRecording}
            className="w-14 h-14 bg-white text-black rounded-2xl flex items-center justify-center hover:bg-slate-200 disabled:opacity-20 transition-all shadow-xl"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ChatBot;
