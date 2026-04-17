import React, { useState } from 'react';
import { Review, AuthState } from '../types';
import { Star, MessageSquare, User, Send, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ReviewSystemProps {
  poiId: string;
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'createdAt'>) => void;
  isAuthenticated: boolean;
  username: string | null;
}

const ReviewSystem: React.FC<ReviewSystemProps> = ({ poiId, reviews, onAddReview, isAuthenticated, username }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(!isAuthenticated);
  const [showAll, setShowAll] = useState(false);

  const poiReviews = reviews.filter(r => r.poiId === poiId).sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    onAddReview({
      poiId,
      username: isAuthenticated && !isAnonymous ? username || 'Anonymous' : 'Du khách',
      rating,
      comment,
      isAnonymous
    });
    setComment('');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-emerald-400" />
          Đánh giá & Nhận xét ({poiReviews.length})
        </h3>
      </div>

      {/* Review Form */}
      <form onSubmit={handleSubmit} className="bg-[#0a0f1e]/50 rounded-2xl p-6 border border-slate-800 space-y-4">
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setRating(s)}
              className="focus:outline-none transition-transform hover:scale-110"
            >
              <Star 
                className={`w-6 h-6 ${s <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`} 
              />
            </button>
          ))}
          <span className="ml-2 text-xs font-black text-amber-400 uppercase tracking-widest">{rating}/5 Sao</span>
        </div>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Chia sẻ cảm nhận của bạn về món ăn và dịch vụ tại đây..."
          className="w-full bg-[#121a2e] border border-slate-800 rounded-xl p-4 text-sm focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all placeholder:text-slate-600 min-h-[100px]"
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input 
              type="checkbox" 
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
              className="hidden"
            />
            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${isAnonymous ? 'bg-emerald-500 border-emerald-400' : 'border-slate-700'}`}>
              {isAnonymous && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
            </div>
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-slate-400 transition-colors">Đăng ẩn danh</span>
          </label>

          <button
            type="submit"
            disabled={!comment.trim()}
            className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:hover:bg-emerald-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/20"
          >
            Gửi đánh giá <Send className="w-3 h-3" />
          </button>
        </div>
      </form>

      {/* Review List */}
      <div className="space-y-4">
        {poiReviews.length === 0 ? (
          <div className="py-12 text-center space-y-3 opacity-30">
            <MessageSquare className="w-8 h-8 mx-auto" />
            <p className="text-[10px] font-black uppercase tracking-widest">Chưa có đánh giá nào cho địa điểm này</p>
          </div>
        ) : (
          <>
            {(showAll ? poiReviews : poiReviews.slice(0, 3)).map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-[#121a2e]/30 rounded-2xl p-4 border border-slate-800/50"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700">
                      <User className="w-3.5 h-3.5 text-slate-500" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-white uppercase tracking-widest">{review.username}</p>
                      <p className="text-[8px] font-bold text-slate-600 uppercase tracking-widest">{new Date(review.createdAt).toLocaleDateString('vi-VN')}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} className={`w-2.5 h-2.5 ${s <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-800'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-bold">{review.comment}</p>
              </motion.div>
            ))}

            {poiReviews.length > 3 && (
              <button
                onClick={() => setShowAll(!showAll)}
                className="w-full py-2 text-[10px] font-black text-slate-500 hover:text-white uppercase tracking-widest flex items-center justify-center gap-2 transition-colors border border-dashed border-slate-800 rounded-xl"
              >
                {showAll ? 'Thu gọn' : `Xem thêm ${poiReviews.length - 3} đánh giá`} <ChevronDown className={`w-3 h-3 transition-transform ${showAll ? 'rotate-180' : ''}`} />
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ReviewSystem;
