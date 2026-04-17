import React, { useState, useEffect } from 'react';
import { Route as RouteType, POI } from '../types';
import { Navigation, MapPin, Clock, Route as RouteIcon, TrendingUp, Sparkles, ChevronRight, Play, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SUGGESTED_ROUTES } from '../constants';

interface RoutePlannerProps {
  pois: POI[];
  userLocation: [number, number] | null;
  onSelectPoi: (poi: POI) => void;
}

const RoutePlanner: React.FC<RoutePlannerProps> = ({ pois, userLocation, onSelectPoi }) => {
  const [selectedRoute, setSelectedRoute] = useState<RouteType | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371e3; // metres
    const φ1 = lat1 * Math.PI/180;
    const φ2 = lat2 * Math.PI/180;
    const Δφ = (lat2-lat1) * Math.PI/180;
    const Δλ = (lon2-lon1) * Math.PI/180;
    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  return (
    <div className="p-8 space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight italic uppercase">SMART ROUTES</h2>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Optimized paths for your discovery</p>
        </div>
        <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-emerald-900/40 border border-emerald-400/20">
          <RouteIcon className="w-7 h-7" />
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center gap-3 text-emerald-400 mb-2">
          <Sparkles className="w-5 h-5" />
          <span className="font-black uppercase tracking-[0.2em] text-[10px]">Suggested for you</span>
        </div>
        
        <div className="grid grid-cols-1 gap-6">
          {SUGGESTED_ROUTES.map((route) => (
            <motion.button
              key={route.id}
              onClick={() => setSelectedRoute(route)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-5 rounded-[2.5rem] border-2 transition-all text-left flex items-center gap-5 shadow-xl ${
                selectedRoute?.id === route.id ? 'border-emerald-500 bg-emerald-500/5 shadow-emerald-500/20' : 'border-slate-800 bg-[#121a2e] hover:border-emerald-500/30'
              }`}
            >
              <div className="w-24 h-24 rounded-3xl overflow-hidden bg-slate-800 shrink-0 border border-slate-700">
                <img src={route.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`px-3 py-1 rounded-xl text-[8px] font-black uppercase tracking-widest ${
                    route.difficulty === 'easy' ? 'bg-emerald-500/20 text-emerald-400' : 
                    route.difficulty === 'medium' ? 'bg-amber-500/20 text-amber-400' : 'bg-red-500/20 text-red-400'
                  }`}>
                    {route.difficulty}
                  </span>
                  <span className="text-[10px] font-black text-slate-500 flex items-center gap-1.5 uppercase tracking-widest">
                    <Clock className="w-3.5 h-3.5" />
                    {route.duration} min
                  </span>
                </div>
                <h3 className="font-black text-white truncate italic tracking-tight uppercase">{route.name['vi']}</h3>
                <p className="text-xs text-slate-400 line-clamp-1 font-medium mt-1">{route.description['vi']}</p>
              </div>
              <ChevronRight className={`w-6 h-6 transition-transform ${selectedRoute?.id === route.id ? 'text-emerald-400 rotate-90' : 'text-slate-700'}`} />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedRoute && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="bg-[#121a2e] rounded-[2.5rem] shadow-2xl border border-slate-800 overflow-hidden"
          >
            <div className="p-8 bg-[#0a0f1e] text-white border-b border-slate-800">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-black italic tracking-tight uppercase">{selectedRoute.name['vi']}</h3>
                <button 
                  onClick={() => setSelectedRoute(null)}
                  className="w-10 h-10 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl transition-all flex items-center justify-center border border-slate-700"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex items-center gap-10">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Stops</span>
                  <span className="text-2xl font-black italic">{selectedRoute.poiIds.length}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Distance</span>
                  <span className="text-2xl font-black italic">1.2 km</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Progress</span>
                  <span className="text-2xl font-black italic text-emerald-400">{Math.round((activeStep / selectedRoute.poiIds.length) * 100)}%</span>
                </div>
              </div>
            </div>

            <div className="p-8 space-y-8">
              <div className="relative">
                <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-800" />
                <div className="space-y-10">
                  {selectedRoute.poiIds.map((poiId, index) => {
                    const poi = pois.find(p => p.id === poiId);
                    if (!poi) return null;
                    const isActive = index === activeStep;
                    const isCompleted = index < activeStep;

                    return (
                      <div key={poiId} className="relative flex items-start gap-8 pl-12">
                        <div className={`absolute left-2.5 top-1.5 w-4 h-4 rounded-full border-2 z-10 transition-all shadow-2xl ${
                          isCompleted ? 'bg-emerald-500 border-emerald-500' : 
                          isActive ? 'bg-white border-emerald-500 scale-125 shadow-emerald-500/40' : 'bg-[#0a0f1e] border-slate-700'
                        }`} />
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className={`font-black text-sm italic tracking-tight uppercase ${isActive ? 'text-emerald-400' : 'text-white'}`}>
                              {poi.content['vi']?.name}
                            </h4>
                            {isCompleted && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                          </div>
                          <p className="text-xs text-slate-500 mt-2 line-clamp-1 font-medium">{poi.content['vi']?.description}</p>
                          
                          {isActive && (
                            <motion.div 
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="mt-6 flex gap-3"
                            >
                              <button 
                                onClick={() => onSelectPoi(poi)}
                                className="px-6 py-3 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-emerald-900/40 hover:bg-emerald-500 transition-all"
                              >
                                <Play className="w-3 h-3" /> Start Discovery
                              </button>
                              <button 
                                onClick={() => setActiveStep(index + 1)}
                                className="px-6 py-3 bg-slate-800 text-white rounded-xl text-[10px] font-black uppercase tracking-widest border border-slate-700 hover:bg-slate-700 transition-all"
                              >
                                Next Stop
                              </button>
                            </motion.div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RoutePlanner;
