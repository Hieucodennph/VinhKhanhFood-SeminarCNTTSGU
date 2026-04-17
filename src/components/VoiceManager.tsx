import React, { useState } from 'react';
import { Headphones, Globe, Languages, Play, Save, Trash2, Loader2, CheckCircle2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { translateAndGenerateAudio, generateAudio, TARGET_LANGUAGES } from '../services/voiceService';
import { POI } from '../types';

interface VoiceManagerProps {
  pois: POI[];
  onUpdatePoi: (poi: POI) => void;
  setNotification?: (notif: { message: string, type: 'error' | 'success' | 'info' } | null) => void;
}

// [SEARCH: VOICE_ADMIN] - Quản lý tạo âm thanh hàng loạt cho Admin
const VoiceManager: React.FC<VoiceManagerProps> = ({ pois, onUpdatePoi, setNotification }) => {
  const [selectedPoiId, setSelectedPoiId] = useState<string>('');
  const [textToTranslate, setTextToTranslate] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [batchProgress, setBatchProgress] = useState({ current: 0, total: 0 });
  const [results, setResults] = useState<{ lang: string, text: string, audio: string, provider?: string, code?: string }[]>([]);

  const handleBatchPreGenerate = async () => {
    if (isProcessing) return;
    const currentLang = localStorage.getItem('i18nextLng')?.split('-')[0] || 'vi';
    const confirm = window.confirm(`Bạn có muốn tạo trước thuyết minh cho TẤT CẢ các quán ăn (Ngôn ngữ: ${currentLang.toUpperCase()}) không? Việc này sẽ giúp buổi demo mượt mà hơn nhưng có thể tốn vài phút.`);
    if (!confirm) return;
 
    setIsProcessing(true);
    setBatchProgress({ current: 0, total: pois.length });
 
    for (let i = 0; i < pois.length; i++) {
      const poi = pois[i];
      setBatchProgress({ current: i + 1, total: pois.length });
      
      const content = poi.content[currentLang] || poi.content['vi'];
      
      if (content?.transcript && !poi.audioUrls?.[currentLang]) {
        try {
          const result = await generateAudio(content.transcript, currentLang);
          onUpdatePoi({ 
            ...poi, 
            audioUrls: { 
              ...(poi.audioUrls || {}), 
              [currentLang]: result.url 
            } 
          });
          // Wait 8s between each to respect free quota (slightly faster for demo)
          await new Promise(resolve => setTimeout(resolve, 8000));
        } catch (error) {
          console.error(`Failed pre-gen for ${poi.id}:`, error);
          // If rate limited, wait longer
          await new Promise(resolve => setTimeout(resolve, 15000));
        }
      }
    }
    setIsProcessing(false);
    if (setNotification) {
      setNotification({ message: `Đã hoàn tất tạo trước thuyết minh (${currentLang.toUpperCase()})!`, type: 'success' });
    } else {
      alert(`Đã hoàn tất tạo trước thuyết minh (${currentLang.toUpperCase()}) cho các quán ăn!`);
    }
  };

  const handleProcess = async () => {
    if (!textToTranslate) return;
    setIsProcessing(true);
    setResults([]);

    try {
      // For demo, we'll translate to the first 3 languages to save time/tokens
      const langsToProcess = TARGET_LANGUAGES.slice(0, 4); // Include zh, ja, ko if possible
      
      for (const langObj of langsToProcess) {
        const result = await translateAndGenerateAudio(textToTranslate, langObj.code) as any;
        const { translatedText, audioUrl, provider } = result;
        setResults(prev => [...prev, { 
          lang: langObj.name, 
          text: translatedText, 
          audio: audioUrl, 
          provider: provider as string,
          code: langObj.code 
        }]);
        // Add a small delay between languages to avoid hitting rate limits too fast
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    } catch (error: any) {
      console.error('Processing error:', error);
      const isRateLimit = error.message?.includes('429') || error.message?.includes('RESOURCE_EXHAUSTED');
      const message = isRateLimit 
        ? 'Hệ thống đang bận do quá tải hạn mức. Vui lòng thử lại sau 1-2 phút!' 
        : 'Có lỗi xảy ra trong quá trình xử lý. Vui lòng thử lại!';
      
      if (setNotification) {
        setNotification({ message, type: 'error' });
      } else {
        alert(message);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const saveToPoi = (lang: string, text: string, audio: string) => {
    if (!selectedPoiId) return;
    const poi = pois.find(p => p.id === selectedPoiId);
    if (!poi) return;

    const updatedPoi: POI = {
      ...poi,
      audioUrls: {
        ...(poi.audioUrls || {}),
        [lang]: audio
      },
      content: {
        ...poi.content,
        [lang]: {
          ...(poi.content[lang] || {}),
          name: poi.content[lang]?.name || poi.content['vi']?.name || '',
          description: poi.content[lang]?.description || poi.content['vi']?.description || '',
          transcript: text
        }
      }
    };
    onUpdatePoi(updatedPoi);
  };

  const [qrTestText, setQrTestText] = useState('Chào mừng bạn đến với phố ẩm thực Vĩnh Khánh. Chúc bạn có một trải nghiệm tuyệt vời!');
  const [qrTestLang, setQrTestLang] = useState('en');
  const [qrTestResult, setQrTestResult] = useState<{ text: string, audio: string, provider?: string } | null>(null);
  const [isQrProcessing, setIsQrProcessing] = useState(false);

  const handleQrTest = async () => {
    setIsQrProcessing(true);
    try {
      const result = await translateAndGenerateAudio(qrTestText, qrTestLang) as any;
      const { translatedText, audioUrl, provider } = result;
      setQrTestResult({ text: translatedText, audio: audioUrl, provider });
    } catch (error: any) {
      console.error('QR Test error:', error);
      const isRateLimit = error.message?.includes('429') || error.message?.includes('RESOURCE_EXHAUSTED');
      const message = isRateLimit 
        ? 'Hệ thống đang bận do quá tải hạn mức. Vui lòng thử lại sau 1-2 phút!' 
        : 'Có lỗi xảy ra khi chạy thử nghiệm QR. Vui lòng thử lại!';
      
      if (setNotification) {
        setNotification({ message, type: 'error' });
      } else {
        alert(message);
      }
    } finally {
      setIsQrProcessing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight italic">VOICE MANAGEMENT</h2>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Translate and generate multilingual audio guides</p>
        </div>
        <button
          onClick={handleBatchPreGenerate}
          disabled={isProcessing}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 text-white font-black rounded-2xl shadow-lg transition-all flex items-center gap-3 uppercase tracking-widest text-[10px]"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing {batchProgress.current}/{batchProgress.total}
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Pre-generate All Audio
            </>
          )}
        </button>
      </div>

      {/* QR Simulation Test Section */}
      <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-[2.5rem] p-8 space-y-6">
        <div className="flex items-center gap-3 text-emerald-400">
          <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-black uppercase tracking-widest text-sm">QR Scan Simulation Test</h3>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Test the flow: Vietnamese {"->"} Target Language {"->"} MP3 Voice</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Vietnamese Input</label>
              <textarea 
                value={qrTestText}
                onChange={(e) => setQrTestText(e.target.value)}
                className="w-full px-4 py-4 bg-[#0a0f1e] rounded-2xl border border-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-white min-h-[100px] resize-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Target Language</label>
              <select 
                value={qrTestLang}
                onChange={(e) => setQrTestLang(e.target.value)}
                className="w-full px-4 py-3 bg-[#0a0f1e] rounded-2xl border border-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-white text-sm appearance-none"
              >
                {TARGET_LANGUAGES.map(lang => (
                  <option key={lang.code} value={lang.code}>{lang.name}</option>
                ))}
              </select>
            </div>
            <button
              onClick={handleQrTest}
              disabled={isQrProcessing}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 text-white font-black rounded-2xl shadow-lg shadow-emerald-900/20 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
            >
              {isQrProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5" />}
              Run QR Translation Flow
            </button>
          </div>

          <div className="bg-[#0a0f1e] rounded-2xl border border-slate-800 p-6 flex flex-col justify-center items-center text-center space-y-4">
            {qrTestResult ? (
              <>
                <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400 mb-2">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    Translated Text ({qrTestLang})
                    {qrTestResult.provider && (
                      <span className={`px-1.5 py-0.5 rounded-md text-[8px] border ${
                        qrTestResult.provider === 'elevenlabs' 
                          ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' 
                          : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                      }`}>
                        {qrTestResult.provider.toUpperCase()}
                      </span>
                    )}
                  </p>
                  <p className="text-sm font-bold text-white italic">"{qrTestResult.text}"</p>
                </div>
                <button 
                  onClick={async () => {
                    if (qrTestResult.audio.startsWith('speech-synthesis:')) {
                      const parts = qrTestResult.audio.split(':');
                      const utterance = new SpeechSynthesisUtterance(parts.slice(2).join(':'));
                      utterance.lang = parts[1];
                      window.speechSynthesis.speak(utterance);
                    } else {
                      const audio = new Audio(qrTestResult.audio);
                      try {
                        await audio.play();
                      } catch (e) {
                        console.error("Playback failed:", e);
                        // Fallback to speech synthesis if audio file fails
                        console.log("Attempting fallback to SpeechSynthesis...");
                        const utterance = new SpeechSynthesisUtterance(qrTestResult.text);
                        utterance.lang = qrTestLang;
                        window.speechSynthesis.speak(utterance);
                      }
                    }
                  }}
                  className="px-6 py-3 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-xl font-black text-[10px] uppercase tracking-widest border border-emerald-500/20 transition-all flex items-center gap-2"
                >
                  <Play className="w-4 h-4" /> Play Generated Audio
                </button>
              </>
            ) : (
              <div className="opacity-20 flex flex-col items-center">
                <Loader2 className={`w-12 h-12 mb-4 ${isQrProcessing ? 'animate-spin' : ''}`} />
                <p className="text-[10px] font-black uppercase tracking-widest">Awaiting Test Execution</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#121a2e] p-8 rounded-[2.5rem] shadow-xl border border-slate-800 space-y-6">
            <div className="flex items-center gap-2 text-emerald-400 mb-2">
              <Languages className="w-6 h-6" />
              <span className="font-black uppercase tracking-[0.2em] text-xs">Source Content</span>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Select POI</label>
              <select 
                value={selectedPoiId}
                onChange={(e) => setSelectedPoiId(e.target.value)}
                className="w-full px-4 py-3 bg-[#0a0f1e] rounded-2xl border border-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-white text-sm appearance-none"
              >
                <option value="">Select a point of interest...</option>
                {pois.map(poi => (
                  <option key={poi.id} value={poi.id}>{poi.content['vi']?.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Vietnamese Text</label>
              <textarea 
                value={textToTranslate}
                onChange={(e) => setTextToTranslate(e.target.value)}
                placeholder="Nhập nội dung thuyết minh bằng tiếng Việt..."
                className="w-full px-4 py-4 bg-[#0a0f1e] rounded-2xl border border-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-white min-h-[180px] resize-none"
              />
            </div>

            <button
              onClick={handleProcess}
              disabled={isProcessing || !textToTranslate}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 text-white font-black rounded-2xl shadow-lg shadow-emerald-900/20 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Đang xử lý...
                </>
              ) : (
                <>
                  <Globe className="w-5 h-5" />
                  Dịch & Tạo Audio
                </>
              )}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="bg-[#121a2e] p-8 rounded-[2.5rem] shadow-xl border border-slate-800 min-h-[500px]">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2 text-blue-400">
                <Headphones className="w-6 h-6" />
                <span className="font-black uppercase tracking-[0.2em] text-xs">Generated Results</span>
              </div>
              {results.length > 0 && (
                <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-xl text-[10px] font-black uppercase tracking-widest">
                  {results.length} Languages Ready
                </span>
              )}
            </div>

            {results.length === 0 && !isProcessing && (
              <div className="flex flex-col items-center justify-center h-[350px] text-slate-700">
                <Languages className="w-20 h-20 mb-6 opacity-20" />
                <p className="font-black uppercase tracking-widest text-sm opacity-30">No results yet. Start by entering text.</p>
              </div>
            )}

            <div className="space-y-4">
              <AnimatePresence>
                {results.map((result, i) => (
                  <motion.div
                    key={result.lang}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-5 bg-[#0a0f1e] rounded-[2rem] border border-slate-800 flex items-center gap-5 group hover:border-emerald-500/50 transition-all"
                  >
                    <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center shadow-xl font-black text-emerald-400 text-[10px] border border-slate-700">
                      {(result as any).code?.toUpperCase() || result.lang.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-2">
                        {result.lang}
                        {result.provider && (
                          <span className={`px-1.5 py-0.5 rounded-md text-[8px] border ${
                            result.provider === 'elevenlabs' 
                              ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' 
                              : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                          }`}>
                            {result.provider.toUpperCase()}
                          </span>
                        )}
                      </p>
                      <p className="text-sm font-bold text-white truncate">{result.text}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={async () => {
                          if (result.audio.startsWith('speech-synthesis:')) {
                            const parts = result.audio.split(':');
                            const utterance = new SpeechSynthesisUtterance(parts.slice(2).join(':'));
                            utterance.lang = parts[1];
                            window.speechSynthesis.speak(utterance);
                          } else {
                            const audio = new Audio(result.audio);
                            try {
                              await audio.play();
                            } catch (e) {
                              console.error("Playback failed:", e);
                              // Fallback
                              console.log("Attempting fallback to SpeechSynthesis...");
                              const utterance = new SpeechSynthesisUtterance(result.text);
                              utterance.lang = result.lang;
                              window.speechSynthesis.speak(utterance);
                            }
                          }
                        }}
                        className="w-12 h-12 bg-slate-800 hover:bg-emerald-500 hover:text-white text-slate-400 rounded-2xl shadow-xl transition-all flex items-center justify-center border border-slate-700"
                      >
                        <Play className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => saveToPoi((result as any).code || result.lang, result.text, result.audio)}
                        className="w-12 h-12 bg-slate-800 hover:bg-blue-500 hover:text-white text-slate-400 rounded-2xl shadow-xl transition-all flex items-center justify-center border border-slate-700"
                      >
                        <Save className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {isProcessing && (
                <div className="flex items-center gap-5 p-5 bg-emerald-500/5 rounded-[2rem] border border-emerald-500/20 animate-pulse">
                  <div className="w-12 h-12 bg-slate-800 rounded-2xl" />
                  <div className="flex-1 space-y-3">
                    <div className="h-2 w-24 bg-emerald-500/20 rounded" />
                    <div className="h-3 w-full bg-emerald-500/20 rounded" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceManager;
