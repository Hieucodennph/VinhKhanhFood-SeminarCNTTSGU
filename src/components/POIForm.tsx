import React from 'react';
import { POI, POIType } from '../types';
import { POI_TYPE_LABELS } from '../constants';
import { MapPin, Info, Type, Image as ImageIcon, Target, Save, RotateCcw, Plus } from 'lucide-react';

interface POIFormProps {
  poi: Partial<POI>;
  onChange: (updates: Partial<POI>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onReset: () => void;
  isEditing: boolean;
}

const POIForm: React.FC<POIFormProps> = ({ poi, onChange, onSubmit, onReset, isEditing }) => {
  const types: POIType[] = ["MAIN", "WC", "TICKET", "PARKING", "BOAT", "FOOD"];

  return (
    <form onSubmit={onSubmit} className="space-y-6 bg-[#121a2e] p-8 rounded-[2.5rem] border border-slate-800 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <h2 className="text-xl font-black text-white flex items-center gap-3 italic tracking-tight">
          {isEditing ? <RotateCcw className="w-6 h-6 text-emerald-400" /> : <Plus className="w-6 h-6 text-emerald-400" />}
          {isEditing ? 'CẬP NHẬT ĐIỂM' : 'TẠO ĐIỂM MỚI'}
        </h2>
        <button 
          type="button" 
          onClick={onReset}
          className="text-[10px] font-black text-slate-500 hover:text-emerald-400 uppercase tracking-widest transition-colors"
        >
          Đặt lại
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
            Vĩ độ (Lat)
          </label>
          <input
            type="number"
            step="any"
            value={poi.latitude || ''}
            onChange={(e) => onChange({ latitude: parseFloat(e.target.value) })}
            className="w-full px-4 py-3 bg-[#0a0f1e] border border-slate-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-white font-bold text-sm"
            placeholder="10.7615"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
            Kinh độ (Lng)
          </label>
          <input
            type="number"
            step="any"
            value={poi.longitude || ''}
            onChange={(e) => onChange({ longitude: parseFloat(e.target.value) })}
            className="w-full px-4 py-3 bg-[#0a0f1e] border border-slate-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-white font-bold text-sm"
            placeholder="106.7050"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
          Bán kính (Radius - m)
        </label>
        <input
          type="number"
          value={poi.radius || ''}
          onChange={(e) => onChange({ radius: parseInt(e.target.value) })}
          className="w-full px-4 py-3 bg-[#0a0f1e] border border-slate-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-white font-bold text-sm"
          placeholder="15"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
          Tên điểm (VI)
        </label>
        <input
          type="text"
          value={poi.content?.['vi']?.name || ''}
          onChange={(e) => onChange({ 
            content: { 
              ...poi.content, 
              vi: { ...(poi.content?.['vi'] || { name: '', description: '' }), name: e.target.value } 
            } 
          })}
          className="w-full px-4 py-3 bg-[#0a0f1e] border border-slate-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-white font-bold text-sm"
          placeholder="Nhập tên điểm tham quan"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
          Loại điểm
        </label>
        <select
          value={poi.type || 'FOOD'}
          onChange={(e) => onChange({ type: e.target.value as POIType })}
          className="w-full px-4 py-3 bg-[#0a0f1e] border border-slate-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-white font-bold text-sm appearance-none"
        >
          {types.map((t) => (
            <option key={t} value={t}>
              {POI_TYPE_LABELS[t]}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
          Ảnh (URL)
        </label>
        <input
          type="url"
          value={poi.image || ''}
          onChange={(e) => onChange({ image: e.target.value })}
          className="w-full px-4 py-3 bg-[#0a0f1e] border border-slate-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-white font-bold text-sm"
          placeholder="https://picsum.photos/..."
        />
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
          Mô tả (VI)
        </label>
        <textarea
          value={poi.content?.['vi']?.description || ''}
          onChange={(e) => onChange({ 
            content: { 
              ...poi.content, 
              vi: { ...(poi.content?.['vi'] || { name: '', description: '' }), description: e.target.value } 
            } 
          })}
          className="w-full px-4 py-3 bg-[#0a0f1e] border border-slate-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-white font-bold text-sm min-h-[120px] resize-none"
          placeholder="Mô tả chi tiết về điểm tham quan..."
        />
      </div>

      <button
        type="submit"
        className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-2xl shadow-lg shadow-emerald-900/20 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
      >
        <Save className="w-5 h-5" />
        {isEditing ? 'Cập Nhật Điểm' : 'Tạo Điểm Mới'}
      </button>
    </form>
  );
};

export default POIForm;
