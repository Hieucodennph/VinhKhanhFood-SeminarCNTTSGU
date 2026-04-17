import React from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Info, Headphones, X, ChevronRight, Star, Clock, Navigation, Lightbulb, Tag, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { POI } from '../types';
import { POI_TYPE_LABELS, POI_TYPE_COLORS } from '../constants';

import { Review } from '../types';
import ReviewSystem from './ReviewSystem';

interface POIDetailProps {
  poi: POI;
  onClose: () => void;
  onPlayAudio: (poi: POI) => void;
  distance?: number;
  isGenerating?: boolean;
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'createdAt'>) => void;
  isAuthenticated: boolean;
  username: string | null;
}

const POIDetail: React.FC<POIDetailProps> = ({ 
  poi, 
  onClose, 
  onPlayAudio, 
  distance, 
  isGenerating = false,
  reviews,
  onAddReview,
  isAuthenticated,
  username
}) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language.split('-')[0];
  const content = poi.content[currentLang] || poi.content['vi'];

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-x-0 bottom-0 bg-[#121a2e] rounded-t-[3rem] shadow-[0_-20px_60px_rgba(0,0,0,0.8)] z-[60] max-h-[90vh] flex flex-col border-t border-slate-800"
    >
      <div className="w-16 h-1.5 bg-slate-800 rounded-full mx-auto my-5 shrink-0" />
      
      <div className="overflow-y-auto custom-scrollbar flex-1 px-8 pb-32">
        <div className="relative aspect-[4/3] w-full rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-800">
          <img 
            src={poi.image} 
            alt={content.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 w-12 h-12 bg-black/40 backdrop-blur-xl text-white rounded-2xl flex items-center justify-center border border-white/10 hover:bg-black/60 transition-all"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="absolute bottom-6 left-6 flex gap-3">
            {distance !== undefined && (
              <span className="px-4 py-2 bg-[#00c87b] text-white rounded-xl text-[10px] font-black shadow-2xl uppercase tracking-widest">
                {distance < 1000 ? `${Math.round(distance)}m` : `${(distance/1000).toFixed(1)}km`}
              </span>
            )}
          </div>
        </div>

        <div className="mt-8 space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-[#00c87b] uppercase tracking-[0.3em]">
              {POI_TYPE_LABELS[poi.type]}
            </span>
            <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-xl border border-white/10">
              <Star className="w-3.5 h-3.5 text-[#00c87b] fill-current" />
              <span className="text-xs font-black text-white">4.5</span>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-4xl font-black text-white leading-tight tracking-tight uppercase italic">
              {content.name}
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed font-medium italic border-l-2 border-[#00c87b] pl-4">
              {content.description}
            </p>
          </div>

          {content.history && (
            <div className="space-y-3 bg-white/5 p-6 rounded-[2rem] border border-white/10">
              <div className="flex items-center gap-3 text-[#00c87b]">
                <Clock className="w-4 h-4" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em]">Lịch sử hình thành</h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed font-medium">
                {content.history}
              </p>
            </div>
          )}

          {content.culture && (
            <div className="space-y-3 bg-white/5 p-6 rounded-[2rem] border border-white/10">
              <div className="flex items-center gap-3 text-[#00c87b]">
                <Globe className="w-4 h-4" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em]">Nét đẹp văn hóa</h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed font-medium">
                {content.culture}
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-6 py-6 border-y border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-[#00c87b]">
                <Clock className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Giờ mở cửa</p>
                <p className="text-xs font-black text-white truncate">{content.openingHours}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-[#00c87b]">
                <Tag className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Giá cả</p>
                <p className="text-xs font-black text-white truncate">{content.priceRange}</p>
              </div>
            </div>
          </div>

          {content.tips && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[#00c87b]">
                <Lightbulb className="w-5 h-5" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em]">Tips from locals</h3>
              </div>
              <ul className="space-y-3">
                {content.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-3 group">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-[#00c87b] rounded-full shrink-0 group-hover:scale-150 transition-transform" />
                    <p className="text-sm text-slate-300 font-medium leading-relaxed">{tip}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-8 mt-8 border-t border-slate-800">
            <ReviewSystem 
              poiId={poi.id}
              reviews={reviews}
              onAddReview={onAddReview}
              isAuthenticated={isAuthenticated}
              username={username}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 pb-12">
            <button className="flex items-center justify-center gap-3 py-5 bg-[#00c87b] text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-xl shadow-emerald-900/20 active:scale-95 transition-all">
              <Navigation className="w-4 h-4" />
              Chỉ đường
            </button>
            <button 
              onClick={() => onPlayAudio(poi)}
              disabled={isGenerating}
              className={`flex items-center justify-center gap-3 py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest active:scale-95 transition-all ${
                isGenerating ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-white text-black'
              }`}
            >
              {isGenerating ? (
                <div className="w-4 h-4 border-2 border-slate-500 border-t-transparent rounded-full animate-spin" />
              ) : (
                <Headphones className="w-4 h-4" />
              )}
              {isGenerating ? 'Đang tạo âm thanh...' : 'Nghe thuyết minh'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default POIDetail;
