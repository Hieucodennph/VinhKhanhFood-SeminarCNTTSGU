import React from 'react';
import { Tour } from '../types';
import { Calendar, Clock, MapPin, Trash2, Edit2, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface TourCardProps {
  tour: Tour;
  poiCount: number;
  onEdit: (tour: Tour) => void;
  onDelete: (id: string) => void;
}

const TourCard: React.FC<TourCardProps> = ({ tour, poiCount, onEdit, onDelete }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
    >
      <div className="aspect-[16/9] w-full overflow-hidden relative">
        <img
          src={tour.image || 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=600'}
          alt={tour.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-lg font-bold text-white line-clamp-1 drop-shadow-md">{tour.name}</h3>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-4 text-xs font-medium text-slate-500 mb-4">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-emerald-500" />
            <span>{tour.duration} phút</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-emerald-500" />
            <span>{poiCount} địa điểm</span>
          </div>
        </div>

        <p className="text-sm text-slate-600 line-clamp-2 mb-6 leading-relaxed flex-1">
          {tour.description || 'Chưa có mô tả cho tour này.'}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex items-center gap-1 text-[10px] text-slate-400">
            <Calendar className="w-3 h-3" />
            <span>{new Date(tour.createdAt).toLocaleDateString('vi-VN')}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onEdit(tour)}
              className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
              title="Sửa Tour"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(tour.id)}
              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
              title="Xóa Tour"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              className="ml-2 p-2 bg-slate-900 text-white rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-slate-200"
              title="Xem chi tiết"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TourCard;
