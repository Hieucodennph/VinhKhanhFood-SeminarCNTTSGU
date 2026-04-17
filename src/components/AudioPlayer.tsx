import React, { useState, useEffect, useRef } from 'react';
import { Howl } from 'howler';
import { Play, Pause, Square, SkipForward, Volume2, X, Headphones, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';

interface AudioPlayerProps {
  url: string;
  title: string;
  onClose: () => void;
  autoPlay?: boolean;
  fallbackText?: string;
  fallbackLang?: string;
}

// [SEARCH: AUDIO_PLAYER] - Component điều khiển trình phát nhạc và xử lý fallback SpeechSynthesis
const AudioPlayer: React.FC<AudioPlayerProps> = ({ url, title, onClose, autoPlay = false, fallbackText, fallbackLang }) => {
  const { i18n } = useTranslation();
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const soundRef = useRef<Howl | null>(null);
  const synthRef = useRef<SpeechSynthesisUtterance | null>(null);

  const currentLangName = i18n.language.split('-')[0].toUpperCase();

  useEffect(() => {
    if (!url) return;

    // Reset states for new URL
    setPlaying(false);
    setProgress(0);
    setDuration(0);
    setError(null);
    setIsSynthesizing(false);
    setIsLoading(true);
    if (soundRef.current) {
      soundRef.current.unload();
      soundRef.current = null;
    }
    window.speechSynthesis.cancel();

    if (url.startsWith('speech-synthesis:')) {
      console.log("[AudioPlayer] Using SpeechSynthesis fallback");
      const parts = url.split(':');
      const lang = parts[1];
      const text = parts.slice(2).join(':');
      
      setIsSynthesizing(true);
      setError(null);
      setDuration(text.length * 0.1); // Rough estimate for progress bar

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = playbackRate;
      
      utterance.onstart = () => {
        setPlaying(true);
        setProgress(0);
      };
      
      utterance.onend = () => {
        setPlaying(false);
        setProgress(text.length * 0.1);
      };

      utterance.onerror = (e) => {
        console.error('[AudioPlayer] SpeechSynthesis error:', e);
        setError('Browser voice failed');
        setPlaying(false);
      };

      synthRef.current = utterance;
      
      if (autoPlay) {
        window.speechSynthesis.speak(utterance);
      }
      setIsLoading(false);
      
      return () => {
        window.speechSynthesis.cancel();
      };
    }

    console.log("[AudioPlayer] Loading remote/blob URL:", url);
    let finalUrl = url;
    let createdBlobUrl = false;

    // Add a dummy extension to help Howler/Browsers identify the format if it's our proxy
    if (url.includes('/api/proxy') && !url.includes('&ext=.mp3')) {
      finalUrl = `${url}&ext=.mp3`;
    }

    if (url.startsWith('data:audio/wav;base64,')) {
      try {
        const base64 = url.split(',')[1];
        const bytes = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
        const blob = new Blob([bytes], { type: 'audio/wav' });
        finalUrl = URL.createObjectURL(blob);
        createdBlobUrl = true;
      } catch (e) {
        console.error('Failed to create blob from data URL:', e);
      }
    }

    const isProxy = url.includes('/api/proxy');

    soundRef.current = new Howl({
      src: [finalUrl],
      html5: true, // Always use HTML5 audio for better compatibility with MP3 streams and to avoid decoding errors
      format: ['mp3', 'wav', 'aac'], // Explicitly allow these formats
      rate: playbackRate,
      onload: () => {
        setIsLoading(false);
        setDuration(soundRef.current?.duration() || 0);
        setError(null);
        if (autoPlay) {
          soundRef.current?.play();
          setPlaying(true);
        }
      },
      onloaderror: (id, err) => {
        console.error('Audio load error:', err);
        
        // AUTOMATIC EMERGENCY FALLBACK
        // If it's a remote URL that failed, attempt SpeechSynthesis
        let fbText = fallbackText;
        let fbLang = fallbackLang;

        if (!fbText || !fbLang) {
          try {
            const parsedUrl = new URL(finalUrl, window.location.origin);
            fbText = fbText || parsedUrl.searchParams.get('fallback_text');
            fbLang = fbLang || parsedUrl.searchParams.get('fallback_lang');
          } catch (e) {}
        }

        if (fbText && fbLang) {
          console.warn("[AudioPlayer] Remote audio failed to load. Triggering emergency Browser Voice fallback...");
          setIsSynthesizing(true);
          setPlaying(true);
          setIsLoading(false);
          setError(null);

          const utterance = new SpeechSynthesisUtterance(fbText);
          utterance.lang = fbLang;
          utterance.rate = playbackRate;
          
          utterance.onstart = () => {
            setPlaying(true);
            setProgress(0);
          };
          utterance.onend = () => {
            setPlaying(false);
            setProgress(fbText.length * 0.1);
          };
          utterance.onerror = (e) => {
            console.error('[AudioPlayer] Emergency SpeechSynthesis failed:', e);
            setError('All voice engines failed');
            setPlaying(false);
          };

          synthRef.current = utterance;
          window.speechSynthesis.speak(utterance);
        } else {
          setIsLoading(false);
          setError('Failed to load audio source');
          setPlaying(false);
        }
      },
      onplay: () => setPlaying(true),
      onpause: () => setPlaying(false),
      onend: () => setPlaying(false),
      onplayerror: (id, err) => {
        console.error('Audio play error:', err);
        setError('Failed to play audio source');
        setPlaying(false);
      }
    });

    const interval = setInterval(() => {
      if (isSynthesizing && playing) {
        setProgress(prev => Math.min(prev + 1, duration));
      } else if (soundRef.current && soundRef.current.playing()) {
        setProgress(soundRef.current.seek() as number);
      }
    }, 1000);

    return () => {
      if (createdBlobUrl) {
        URL.revokeObjectURL(finalUrl);
      }
      soundRef.current?.unload();
      clearInterval(interval);
    };
  }, [url, autoPlay]);

  useEffect(() => {
    if (soundRef.current) {
      soundRef.current.rate(playbackRate);
    }
  }, [playbackRate]);

  const togglePlay = () => {
    if (isSynthesizing) {
      if (playing) {
        window.speechSynthesis.pause();
        setPlaying(false);
      } else {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        } else if (synthRef.current) {
          window.speechSynthesis.speak(synthRef.current);
        }
        setPlaying(true);
      }
      return;
    }

    if (playing) {
      soundRef.current?.pause();
    } else {
      soundRef.current?.play();
    }
  };

  const stopAudio = () => {
    if (isSynthesizing) {
      window.speechSynthesis.cancel();
      setPlaying(false);
      setProgress(0);
      return;
    }
    soundRef.current?.stop();
    setPlaying(false);
    setProgress(0);
  };

  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      exit={{ y: 100 }}
      className="fixed bottom-0 inset-x-0 bg-[#00c87b] text-white z-[100] px-6 py-4 flex items-center justify-between shadow-[0_-10px_40px_rgba(0,200,123,0.3)]"
    >
      {/* Left Info */}
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
          <Volume2 className="w-6 h-6" />
        </div>
        <div className="min-w-0">
          <h4 className="text-sm font-black tracking-tight truncate uppercase leading-tight">
            {error ? 'Audio Error' : (isLoading ? 'Loading Audio...' : (isSynthesizing ? 'Browser Voice Guide' : 'AI Audio Guide'))}
          </h4>
          <p className={`text-[10px] font-bold uppercase tracking-widest ${error ? 'text-red-200' : 'opacity-80'}`}>
            {error ? error.toUpperCase() : (isLoading ? 'PLEASE WAIT' : (playing ? 'PLAYING' : 'PAUSED'))} • {currentLangName} {isSynthesizing && '(FALLBACK)'}
          </p>
        </div>
        {error && (
          <button 
            onClick={() => {
              // Trigger a re-load by slightly modifying the URL or just re-running the effect
              // In this case, we can just call the setup logic again if we had it in a function
              // But for now, let's just provide a way to close and re-open
              onClose();
            }}
            className="ml-4 px-3 py-1 bg-white/20 hover:bg-white/30 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all"
          >
            Thử lại
          </button>
        )}
      </div>

      {/* Center Controls */}
      <div className="flex items-center gap-6">
        <button 
          onClick={stopAudio}
          className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
        >
          <Square className="w-5 h-5 fill-current" />
        </button>

        <button 
          onClick={togglePlay}
          className="w-14 h-14 bg-white text-[#00c87b] rounded-full flex items-center justify-center shadow-xl active:scale-95 transition-all"
        >
          {playing ? <Pause className="w-7 h-7 fill-current" /> : <Play className="w-7 h-7 fill-current ml-1" />}
        </button>

        <button 
          className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
        >
          <SkipForward className="w-6 h-6 fill-current" />
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center justify-end gap-4 flex-1">
        <button 
          onClick={() => {
            const rates = [1, 1.25, 1.5, 2];
            const nextRate = rates[(rates.indexOf(playbackRate) + 1) % rates.length];
            setPlaybackRate(nextRate);
          }}
          className="flex items-center gap-1 bg-white/20 px-4 py-2 rounded-2xl text-xs font-black tracking-widest hover:bg-white/30 transition-all"
        >
          <SkipForward className="w-3 h-3 rotate-45" />
          {playbackRate}x
        </button>
        
        <button 
          onClick={onClose}
          className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Progress Bar (Thin line at top) */}
      <div className="absolute top-0 left-0 w-full h-1 bg-black/10">
        <div 
          className="h-full bg-white transition-all duration-1000"
          style={{ width: `${(progress / (duration || 1)) * 100}%` }}
        />
      </div>

      {/* Visualizer Effect when playing */}
      {playing && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex items-end gap-1 h-6 pointer-events-none">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <motion.div
              key={i}
              animate={{ height: [4, 16, 8, 20, 6] }}
              transition={{ 
                repeat: Infinity, 
                duration: 0.5 + Math.random(),
                ease: "easeInOut" 
              }}
              className="w-1 bg-[#00c87b] rounded-full shadow-[0_0_10px_rgba(0,200,123,0.5)]"
            />
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default AudioPlayer;
