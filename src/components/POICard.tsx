import React from 'react';
import { POI } from '../types';
import { POI_TYPE_LABELS, POI_TYPE_COLORS } from '../constants';
import { Trash2, Edit2, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface POICardProps {
  poi: POI;
  isSelected: boolean;
  onEdit: (poi: POI) => void;
  onDelete: (id: string) => void;
}

const POICard: React.FC<POICardProps> = ({ poi, isSelected, onEdit, onDelete }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`group relative bg-[#121a2e] rounded-3xl border-2 overflow-hidden transition-all duration-300 hover:shadow-2xl ${
        isSelected ? 'border-emerald-500 shadow-emerald-500/20' : 'border-slate-800'
      }`}
    >
      <div className="aspect-video w-full overflow-hidden bg-slate-800 relative">
        <img
          src={poi.image || 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=400'}
          alt={poi.content['vi']?.name || 'POI'}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div 
          className="absolute top-4 right-4 px-3 py-1.5 rounded-xl text-[10px] font-black text-white uppercase shadow-xl backdrop-blur-md"
          style={{ backgroundColor: `${POI_TYPE_COLORS[poi.type]}CC` }}
        >
          {POI_TYPE_LABELS[poi.type]}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-black text-white line-clamp-1 italic tracking-tight">{poi.content['vi']?.name || 'Unnamed'}</h3>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onEdit(poi)}
              className="p-2 text-slate-500 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-xl transition-all"
              title="Sửa"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(poi.id)}
              className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
              title="Xóa"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="mt-3 flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
          <MapPin className="w-3.5 h-3.5 text-emerald-500" />
          <span>{poi.latitude.toFixed(4)}, {poi.longitude.toFixed(4)}</span>
          <span className="mx-1 opacity-30">•</span>
          <span>R: {poi.radius}m</span>
        </div>
        
        {poi.content['vi']?.description && (
          <p className="mt-4 text-xs text-slate-400 line-clamp-2 leading-relaxed font-medium">
            {poi.content['vi'].description}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default POICard;
