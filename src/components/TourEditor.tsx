import React, { useState } from 'react';
import { POI, Tour } from '../types';
import { GripVertical, X, Plus, Search, Filter, MapPin, Edit2, Trash2, Route } from 'lucide-react';
import { motion, Reorder, AnimatePresence } from 'motion/react';
import { POI_TYPE_LABELS, POI_TYPE_COLORS } from '../constants';

interface TourEditorProps {
  allPois: POI[];
  tours: Tour[];
  onSaveTour: (tour: Partial<Tour>) => void;
  onDeleteTour: (id: string) => void;
}

const TourEditor: React.FC<TourEditorProps> = ({
  allPois,
  tours,
  onSaveTour,
  onDeleteTour
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentTour, setCurrentTour] = useState<Partial<Tour>>({
    name: '',
    description: '',
    duration: 60,
    poiIds: [],
    image: '',
  });
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredPois = allPois.filter(poi => 
    (poi.content?.['vi']?.name || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedPoisInOrder = (currentTour.poiIds || [])
    .map(id => allPois.find(p => p.id === id))
    .filter((p): p is POI => !!p);

  const handleTogglePoi = (id: string) => {
    const newIds = currentTour.poiIds?.includes(id)
      ? currentTour.poiIds.filter(i => i !== id)
      : [...(currentTour.poiIds || []), id];
    setCurrentTour(prev => ({ ...prev, poiIds: newIds }));
  };

  const handleSave = () => {
    onSaveTour(currentTour);
    setIsEditing(false);
    setCurrentTour({ name: '', description: '', duration: 60, poiIds: [], image: '' });
  };

  if (!isEditing) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-black text-white tracking-tight italic uppercase">TOUR MANAGEMENT</h2>
            <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Design and manage guided routes</p>
          </div>
          <button 
            onClick={() => setIsEditing(true)}
            className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black flex items-center gap-3 shadow-lg shadow-emerald-900/20 hover:bg-emerald-500 transition-all uppercase tracking-widest text-xs"
          >
            <Plus className="w-5 h-5" />
            Tạo Tour Mới
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map(tour => (
            <motion.div 
              key={tour.id}
              layout
              className="bg-[#121a2e] rounded-[2.5rem] border border-slate-800 overflow-hidden shadow-xl hover:shadow-2xl transition-all group hover:border-emerald-500/30"
            >
              <div className="aspect-video relative overflow-hidden">
                <img src={tour.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-1">Guided Tour</p>
                  <h3 className="text-xl font-black italic tracking-tight">{tour.name}</h3>
                </div>
              </div>
              <div className="p-8">
                <p className="text-xs text-slate-400 line-clamp-2 mb-6 font-medium leading-relaxed">{tour.description}</p>
                <div className="flex items-center justify-between border-t border-slate-800 pt-6">
                  <div className="flex items-center gap-6">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Stops</span>
                      <span className="text-sm font-black text-white">{tour.poiIds.length}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Duration</span>
                      <span className="text-sm font-black text-white">{tour.duration}m</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => {
                        setCurrentTour(tour);
                        setIsEditing(true);
                      }}
                      className="p-3 text-slate-500 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-2xl transition-all"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => onDeleteTour(tour.id)}
                      className="p-3 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-2xl transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
      {/* Left Panel: POI Selection */}
      <div className="lg:col-span-4 flex flex-col gap-6 h-full overflow-hidden">
        <div className="bg-[#121a2e] p-8 rounded-[2.5rem] shadow-xl border border-slate-800 flex flex-col gap-6">
          <h3 className="font-black text-white flex items-center gap-3 uppercase tracking-[0.2em] text-xs italic">
            <Plus className="w-5 h-5 text-emerald-400" />
            Chọn Địa Điểm
          </h3>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Tìm kiếm địa điểm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#0a0f1e] border border-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-white"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
          {filteredPois.map(poi => {
            const isSelected = currentTour.poiIds?.includes(poi.id);
            return (
              <button
                key={poi.id}
                onClick={() => handleTogglePoi(poi.id)}
                className={`w-full p-4 rounded-[2rem] border-2 text-left transition-all flex items-center gap-4 group ${
                  isSelected 
                    ? 'bg-emerald-500/10 border-emerald-500 shadow-emerald-500/20' 
                    : 'bg-[#121a2e] border-slate-800 hover:border-emerald-500/30 shadow-xl'
                }`}
              >
                <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0 bg-slate-800 border border-slate-700">
                  <img src={poi.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-black text-white text-sm truncate italic tracking-tight">{poi.content?.['vi']?.name || 'Unnamed'}</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] mt-1" style={{ color: POI_TYPE_COLORS[poi.type] }}>
                    {POI_TYPE_LABELS[poi.type]}
                  </p>
                </div>
                <div className={`w-8 h-8 rounded-2xl border-2 flex items-center justify-center transition-all ${
                  isSelected ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/40' : 'border-slate-700 group-hover:border-emerald-500/50'
                }`}>
                  {isSelected ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4 text-slate-600" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Panel: Tour Info & Sequence */}
      <div className="lg:col-span-8 flex flex-col gap-8 h-full overflow-hidden">
        <div className="bg-[#121a2e] p-10 rounded-[2.5rem] shadow-xl border border-slate-800 space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-white uppercase tracking-[0.2em] italic">Thông Tin Tour</h3>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsEditing(false)}
                className="px-6 py-3 text-[10px] font-black text-slate-500 hover:text-white uppercase tracking-widest transition-all"
              >
                Hủy bỏ
              </button>
              <button
                onClick={handleSave}
                disabled={!currentTour.name || (currentTour.poiIds?.length || 0) === 0}
                className="px-10 py-4 bg-emerald-600 text-white rounded-2xl font-black hover:bg-emerald-500 disabled:opacity-20 disabled:cursor-not-allowed shadow-xl shadow-emerald-900/20 transition-all uppercase tracking-widest text-xs"
              >
                Lưu Tour
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Tên Tour</label>
                <input
                  type="text"
                  value={currentTour.name}
                  onChange={(e) => setCurrentTour(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-4 bg-[#0a0f1e] rounded-2xl border border-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-white text-sm"
                  placeholder="Ví dụ: Hành trình di sản"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Thời lượng (phút)</label>
                <input
                  type="number"
                  value={currentTour.duration}
                  onChange={(e) => setCurrentTour(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                  className="w-full px-4 py-4 bg-[#0a0f1e] rounded-2xl border border-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-white text-sm"
                />
              </div>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Ảnh bìa (URL)</label>
                <input
                  type="url"
                  value={currentTour.image}
                  onChange={(e) => setCurrentTour(prev => ({ ...prev, image: e.target.value }))}
                  className="w-full px-4 py-4 bg-[#0a0f1e] rounded-2xl border border-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-white text-sm"
                  placeholder="https://..."
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Mô tả</label>
                <textarea
                  value={currentTour.description}
                  onChange={(e) => setCurrentTour(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-4 py-4 bg-[#0a0f1e] rounded-2xl border border-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-white text-sm min-h-[100px] resize-none"
                  placeholder="Mô tả ngắn gọn về tour..."
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 bg-[#0a0f1e] rounded-[2.5rem] border-2 border-dashed border-slate-800 p-10 flex flex-col gap-8 overflow-hidden">
          <div className="flex items-center justify-between">
            <h4 className="font-black text-white flex items-center gap-3 uppercase tracking-[0.2em] text-xs italic">
              <GripVertical className="w-5 h-5 text-slate-600" />
              Thứ Tự Hành Trình ({(currentTour.poiIds || []).length})
            </h4>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic opacity-60">Kéo thả để sắp xếp lại lộ trình</p>
          </div>

          {selectedPoisInOrder.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-700 gap-6">
              <Route className="w-24 h-24 opacity-10" />
              <p className="font-black uppercase tracking-widest text-sm opacity-30">Chưa có địa điểm nào được chọn</p>
            </div>
          ) : (
            <Reorder.Group 
              axis="y" 
              values={currentTour.poiIds || []} 
              onReorder={(newIds) => setCurrentTour(prev => ({ ...prev, poiIds: newIds }))}
              className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar"
            >
              {selectedPoisInOrder.map((poi, index) => (
                <Reorder.Item
                  key={poi.id}
                  value={poi.id}
                  className="bg-[#121a2e] p-5 rounded-[2rem] shadow-xl border border-slate-800 flex items-center gap-5 cursor-grab active:cursor-grabbing hover:border-emerald-500/50 transition-all group"
                >
                  <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-xs font-black shrink-0 shadow-lg shadow-emerald-900/40">
                    {index + 1}
                  </div>
                  <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0 border border-slate-700">
                    <img src={poi.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1">
                    <p className="font-black text-white text-sm italic tracking-tight">{poi.content?.['vi']?.name || 'Unnamed'}</p>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">{poi.latitude.toFixed(4)}, {poi.longitude.toFixed(4)}</p>
                  </div>
                  <button
                    onClick={() => handleTogglePoi(poi.id)}
                    className="p-3 text-slate-600 hover:text-red-400 hover:bg-red-400/10 rounded-2xl transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          )}
        </div>
      </div>
    </div>
  );
};

export default TourEditor;
