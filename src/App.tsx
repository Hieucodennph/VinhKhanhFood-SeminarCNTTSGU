import React, { useState, useEffect, useCallback } from 'react';
import { POI, Tour, AuthState, Role, Review } from './types';
import { MOCK_POIS, MOCK_TOURS, SUGGESTED_ROUTES, LANGUAGES } from './constants';
import Sidebar from './components/Sidebar';
import Login from './components/Login';
import POIMap from './components/POIMap';
import POIForm from './components/POIForm';
import POICard from './components/POICard';
import TourCard from './components/TourCard';
import TourEditor from './components/TourEditor';
import UserMap from './components/UserMap';
import AudioPlayer from './components/AudioPlayer';
import ChatBot from './components/ChatBot';
import POIDetail from './components/POIDetail';
import Dashboard from './components/Dashboard';
import VoiceManager from './components/VoiceManager';
import RoutePlanner from './components/RoutePlanner';
import { useGPS, calculateDistance } from './hooks/useGPS';
import { generateAudio, speakWithBrowser } from './services/voiceService';
import { motion, AnimatePresence } from 'motion/react';
import { io, Socket } from 'socket.io-client';
import { Plus, Search, Map as MapIcon, Route, TrendingUp, MapPin, Sparkles, Settings, Navigation, Headphones, Globe, User, QrCode, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './i18n';

export default function App() {
  const { t, i18n } = useTranslation();
  const [viewMode, setViewMode] = useState<'user' | 'admin'>('user');
// [SEARCH: AUTH] - Logic đăng nhập và phân quyền (Admin/Owner/Guest)
  const [auth, setAuth] = useState<AuthState>(() => {
    const saved = localStorage.getItem('gps_auth');
    return saved ? JSON.parse(saved) : {
      isAuthenticated: false,
      username: null,
      role: 'GUEST',
    };
  });

  useEffect(() => {
    localStorage.setItem('gps_auth', JSON.stringify(auth));
  }, [auth]);

  // [SEARCH: UI_LAYOUT] - Quản lý trạng thái giao diện và các Tab
  const [activeTab, setActiveTab] = useState<'dashboard' | 'pois' | 'tours' | 'voice' | 'map' | 'routes' | 'chat'>('map');
  
  // [SEARCH: DATA_PERSISTENCE] - Quản lý dữ liệu POI và Tours lưu trong LocalStorage
  const [pois, setPois] = useState<POI[]>(() => {
    const saved = localStorage.getItem('gps_pois');
    let parsed = saved ? JSON.parse(saved) : [];
    
    // Force update if mock data has more POIs or if we want to reset to latest mock data
    if (parsed.length < MOCK_POIS.length) {
      localStorage.removeItem('gps_pois'); // Clear old data
      return MOCK_POIS;
    }

    // Clear old audio URLs to force regeneration with new Camb.ai service
    const lastService = localStorage.getItem('gps_audio_service');
    if (lastService !== 'cambai_v1') {
      parsed = parsed.map((p: any) => ({ ...p, audioUrls: {} }));
      localStorage.setItem('gps_audio_service', 'cambai_v1');
    }

    return parsed;
  });
  const [tours, setTours] = useState<Tour[]>(() => {
    const saved = localStorage.getItem('gps_tours');
    return saved ? JSON.parse(saved) : MOCK_TOURS;
  });

  useEffect(() => {
    localStorage.setItem('gps_pois', JSON.stringify(pois));
  }, [pois]);

  useEffect(() => {
    localStorage.setItem('gps_tours', JSON.stringify(tours));
  }, [tours]);
  
  // User State
  const [selectedPoi, setSelectedPoi] = useState<POI | null>(null);
  const [activeAudioPoi, setActiveAudioPoi] = useState<POI | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [showRoutes, setShowRoutes] = useState(false);
  const [showQRWelcome, setShowQRWelcome] = useState(true);
  const [proximityPoiId, setProximityPoiId] = useState<string | null>(null);
  const [lastAutoPlayedPoiId, setLastAutoPlayedPoiId] = useState<string | null>(null);

  // Admin State
  const [editingPoi, setEditingPoi] = useState<Partial<POI>>({});
  const [selectedPoiId, setSelectedPoiId] = useState<string | null>(null);
  const [poiSearch, setPoiSearch] = useState('');
  const [isEditingTour, setIsEditingTour] = useState(false);
  const [currentTour, setCurrentTour] = useState<Partial<Tour>>({
    name: '',
    description: '',
    duration: 60,
    poiIds: [],
    image: '',
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('gps_reviews');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', poiId: 'oc-dao', username: 'Minh Anh', rating: 5, comment: 'Sò lông nướng mỡ hành ở đây cực ngon, phục vụ nhanh!', createdAt: new Date().toISOString(), isAnonymous: false },
      { id: '2', poiId: 'oc-thao', username: 'Du khách', rating: 4, comment: 'Quán đông nhưng không gian thoáng, ốc tươi.', createdAt: new Date().toISOString(), isAnonymous: true },
      { id: '3', poiId: 'vinh-khanh-gate', username: 'Thanh Tung', rating: 5, comment: 'Cổng chào rất đẹp khi lên đèn, địa điểm check-in lý tưởng.', createdAt: new Date().toISOString(), isAnonymous: false },
    ];
  });

  const [liveUsers, setLiveUsers] = useState<any[]>([]);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const newSocket = io();
    setSocket(newSocket);

    newSocket.on('users:update', (users: any[]) => {
      setLiveUsers(users);
    });

    return () => {
      newSocket.close();
    };
  }, []);

  useEffect(() => {
    if (socket) {
      socket.emit('user:join', {
        username: auth.username || 'Du khách',
        role: auth.role
      });
    }
  }, [socket, auth.username, auth.role]);

  const handleAddReview = (review: Omit<Review, 'id' | 'createdAt'>) => {
    const newReview: Review = {
      ...review,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    setReviews(prev => [newReview, ...prev]);
  };

  useEffect(() => {
    localStorage.setItem('gps_reviews', JSON.stringify(reviews));
  }, [reviews]);

  const [autoPlayEnabled, setAutoPlayEnabled] = useState(true);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [notification, setNotification] = useState<{ message: string, type: 'error' | 'success' | 'info' } | null>(null);
  const lastGenerationTimeRef = React.useRef<number>(0);

  // Auto-hide notification
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 6000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // Background audio pre-generation (Pre-warm)
  useEffect(() => {
    const preWarmAudio = async () => {
      const currentLang = i18n.language.split('-')[0];
      const poisToPreWarm = pois.slice(0, 5); // Pre-warm first 5 POIs for better demo
      
      for (const poi of poisToPreWarm) {
        if (!poi.audioUrls?.[currentLang]) {
          const content = poi.content[currentLang] || poi.content['vi'];
          if (content?.transcript) {
            try {
              // Add a delay between background generations to avoid rate limits
              await new Promise(resolve => setTimeout(resolve, 5000));
              const result = await generateAudio(content.transcript, i18n.language) as any;
              const audioUrl = result.url;
              
              setPois(prev => prev.map(p => p.id === poi.id ? {
                ...p,
                audioUrls: {
                  ...(p.audioUrls || {}),
                  [currentLang]: audioUrl as string
                }
              } : p));
              console.log(`Pre-warmed audio for POI: ${poi.id} (${currentLang})`);
            } catch (err) {
              console.warn(`Failed to pre-warm audio for POI ${poi.id}:`, err);
              // If we hit a rate limit, stop pre-warming for this session
              if (err instanceof Error && (err.message.includes('429') || err.message.includes('RESOURCE_EXHAUSTED'))) {
                console.error('Rate limit hit during pre-warm. Stopping background generation.');
                break;
              }
            }
          }
        }
      }
    };

    // Delay pre-warming slightly to allow UI to settle
    const timer = setTimeout(preWarmAudio, 5000);
    return () => clearTimeout(timer);
  }, [i18n.language]); // Re-run if language changes

  // [SEARCH: AUDIO] - Logic tạo và phát âm thanh thuyết minh bằng AI (Gemini API)
  const handlePlayAudio = async (poi: POI, isAutoPlay: boolean = false) => {
    const currentLang = i18n.language.split('-')[0];
    
    // 1. Kiểm tra nếu đã có âm thanh trong bộ nhớ đệm
    if (poi.audioUrls?.[currentLang]) {
      setActiveAudioPoi(null);
      setTimeout(() => setActiveAudioPoi(poi), 50);
      return;
    }

    // 2. Kiểm tra trong danh sách POI tổng quát
    const existingPoi = pois.find(p => p.id === poi.id);
    if (existingPoi?.audioUrls?.[currentLang]) {
      setActiveAudioPoi(null);
      setTimeout(() => setActiveAudioPoi(existingPoi), 50);
      return;
    }

    if (isGeneratingAudio) return;
    setActiveAudioPoi(null);

    const content = poi.content[currentLang] || poi.content['vi'];
    
    // 3. Tiết kiệm hạn mức API: Không tự động tạo nếu chưa có sẵn
    if (isAutoPlay) {
      console.log(`Skipping auto-generation for POI ${poi.id} to save quota.`);
      return;
    }

    // 4. Chống spam API (Cooldown 2s)
    const now = Date.now();
    if (now - lastGenerationTimeRef.current < 2000) {
      return;
    }

    setIsGeneratingAudio(true);
    try {
      const result = await generateAudio(content.transcript, i18n.language) as any;
      const audioUrl = result.url;
      lastGenerationTimeRef.current = Date.now();
      
      const isFallback = typeof audioUrl === 'string' && audioUrl.startsWith('speech-synthesis:');
      const updatedPoi = { 
        ...poi, 
        audioUrls: { 
          ...(poi.audioUrls || {}), 
          [currentLang]: audioUrl as string
        } 
      } as POI;
      
      setPois(prev => prev.map(p => p.id === poi.id ? updatedPoi : p));
      setActiveAudioPoi(updatedPoi);

      if (isFallback) {
        console.warn('Using browser fallback voice due to API limits.');
      }
    } catch (error: any) {
      console.error('Failed to generate audio:', error);
      const isRateLimit = error.message?.includes('429') || error.message?.includes('RESOURCE_EXHAUSTED');
      const errorMessage = error.message || 'Unknown error';
      
      if (isRateLimit) {
        setNotification({
          message: 'Hệ thống đang bận (quá tải hạn mức). Vui lòng đợi 1 phút hoặc thử lại sau!',
          type: 'error'
        });
      } else {
        setNotification({
          message: `Lỗi âm thanh: ${errorMessage}. Đang sử dụng giọng nói trình duyệt...`,
          type: 'error'
        });
        // Force fallback to browser if AI fails
        const fallbackUrl = await speakWithBrowser(content.transcript, i18n.language);
        const updatedPoi = { 
          ...poi, 
          audioUrls: { 
            ...(poi.audioUrls || {}), 
            [currentLang]: fallbackUrl 
          } 
        };
        setPois(prev => prev.map(p => p.id === poi.id ? updatedPoi : p));
        setActiveAudioPoi(updatedPoi);
      }
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  // [SEARCH: GPS] - Logic theo dõi vị trí và tính khoảng cách để kích hoạt thuyết minh
  const checkProximity = useCallback(async (lat: number, lng: number) => {
    if (!autoPlayEnabled) return;
    
    let closestPoi: POI | null = null;
    let minDistance = Infinity;

    for (const poi of pois) {
      const dist = calculateDistance(lat, lng, poi.latitude, poi.longitude);
      const threshold = poi.type === 'FOOD' ? 15 : poi.radius;
      
      if (dist <= threshold && dist < minDistance) {
        minDistance = dist;
        closestPoi = poi;
      }
    }

    if (closestPoi) {
      setProximityPoiId(closestPoi.id);
      
      // Tự động phát cho các điểm ẩm thực (FOOD)
      if (closestPoi.type === 'FOOD' && lastAutoPlayedPoiId !== closestPoi.id) {
        setLastAutoPlayedPoiId(closestPoi.id);
        handlePlayAudio(closestPoi, true);
      }
    } else {
      setProximityPoiId(null);
      setLastAutoPlayedPoiId(null);
    }
  }, [pois, lastAutoPlayedPoiId, i18n.language, autoPlayEnabled]);

  // [SEARCH: GPS] - Hook theo dõi vị trí GPS thời gian thực
  const { location: userLocation } = useGPS(checkProximity);

  // Auth Handlers
  const handleLogin = (username: string, role: Role) => {
    setAuth({ isAuthenticated: true, username, role });
    setViewMode('admin');
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setAuth({ isAuthenticated: false, username: null, role: 'GUEST' });
    localStorage.removeItem('gps_auth');
    setViewMode('user');
    setActiveTab('map');
  };

  // POI Handlers
  const handleMapClick = (lat: number, lng: number) => {
    setEditingPoi(prev => ({ ...prev, latitude: lat, longitude: lng }));
    setSelectedPoiId(null);
  };

  const handlePoiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPoi: POI = {
      id: editingPoi.id || Math.random().toString(36).substr(2, 9),
      latitude: editingPoi.latitude!,
      longitude: editingPoi.longitude!,
      radius: editingPoi.radius || 30,
      type: editingPoi.type || 'FOOD',
      image: editingPoi.image || 'https://picsum.photos/seed/new/800/600',
      content: editingPoi.content || { vi: { name: '', description: '' } },
      ownerId: auth.role === 'OWNER' ? auth.username || '' : undefined,
    };

    if (editingPoi.id) {
      setPois(prev => prev.map(p => p.id === editingPoi.id ? newPoi : p));
    } else {
      setPois(prev => [...prev, newPoi]);
    }
    handlePoiReset();
  };

  const handlePoiReset = () => {
    setEditingPoi({});
    setSelectedPoiId(null);
  };

  const handleDeletePoi = (id: string) => {
    setPois(prev => prev.filter(p => p.id !== id));
    // Automatically remove POI from all related tours
    setTours(prev => prev.map(tour => ({
      ...tour,
      poiIds: tour.poiIds.filter(poiId => poiId !== id)
    })));
  };

  const filteredPois = auth.role === 'OWNER' 
    ? pois.filter(p => p.ownerId === auth.username)
    : pois;

  if (!auth.isAuthenticated && viewMode === 'admin') {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white font-sans selection:bg-emerald-500/30">
      {/* QR Welcome Modal */}
      <AnimatePresence>
        {showQRWelcome && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-[#0a0f1e]/95 backdrop-blur-xl"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="max-w-md w-full bg-[#121a2e] rounded-[3rem] border border-slate-800 p-10 shadow-2xl text-center space-y-8"
            >
              <div className="w-24 h-24 bg-emerald-500/10 rounded-3xl flex items-center justify-center mx-auto border border-emerald-500/20">
                <QrCode className="w-12 h-12 text-emerald-400" />
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20 w-fit">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">{liveUsers.length} khách đang tham quan lúc này</span>
                </div>
                <h2 className="text-3xl font-black italic tracking-tight text-white uppercase leading-none">VĨNH KHÁNH TOURISM</h2>
                <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest leading-relaxed">Chọn ngôn ngữ để AI hướng dẫn bạn khám phá phố ẩm thực</p>
              </div>

              <div className="grid grid-cols-2 gap-4 max-h-[400px] overflow-y-auto p-2 custom-scrollbar">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      i18n.changeLanguage(lang.code);
                      setShowQRWelcome(false);
                    }}
                    className="p-5 bg-[#0a0f1e] hover:bg-emerald-600/20 border border-slate-800 hover:border-emerald-500/50 rounded-[2rem] transition-all group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <p className="text-sm font-black text-white group-hover:scale-110 transition-transform relative z-10">{lang.name}</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1 group-hover:text-emerald-400 relative z-10">{lang.code.toUpperCase()}</p>
                  </button>
                ))}
              </div>

              <button 
                onClick={() => setShowQRWelcome(false)}
                className="w-full py-4 bg-slate-800/50 hover:bg-slate-800 text-slate-500 hover:text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all border border-slate-800"
              >
                Bỏ qua và tiếp tục
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {viewMode === 'admin' ? (
        <div className="flex flex-1">
          <Sidebar 
            activeTab={activeTab as any} 
            onTabChange={setActiveTab as any} 
            onLogout={handleLogout}
            username={auth.username || 'Admin'}
            role={auth.role as 'ADMIN' | 'OWNER'}
          />
          <main className="flex-1 lg:ml-72 p-8 overflow-y-auto h-screen custom-scrollbar">
            {activeTab === 'dashboard' && (
              <Dashboard pois={filteredPois} tours={tours} reviews={reviews} liveUsers={liveUsers} role={auth.role as 'ADMIN' | 'OWNER'} />
            )}
            {activeTab === 'pois' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-8 space-y-8">
  // [SEARCH: MAP] - Giao diện bản đồ Admin
                  <div className="h-[500px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                    <POIMap pois={filteredPois} onMapClick={handleMapClick} onMarkerClick={(p) => setEditingPoi(p)} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredPois.map(poi => (
                      <POICard 
                        key={poi.id} 
                        poi={poi} 
                        isSelected={editingPoi.id === poi.id} 
                        onEdit={setEditingPoi} 
                        onDelete={handleDeletePoi} 
                      />
                    ))}
                  </div>
                </div>
                <div className="col-span-4">
                  <POIForm 
                    poi={editingPoi} 
                    onChange={setEditingPoi} 
                    onSubmit={handlePoiSubmit} 
                    onReset={handlePoiReset} 
                    isEditing={!!editingPoi.id} 
                  />
                </div>
              </div>
            )}
            {activeTab === 'tours' && auth.role === 'ADMIN' && (
              <TourEditor 
                allPois={pois}
                tours={tours}
                onSaveTour={(tour) => {
                  if (tour.id) {
                    setTours(prev => prev.map(t => t.id === tour.id ? tour as Tour : t));
                  } else {
                    setTours(prev => [...prev, { ...tour, id: Math.random().toString(36).substr(2, 9), createdAt: new Date().toISOString() } as Tour]);
                  }
                }}
                onDeleteTour={(id) => setTours(prev => prev.filter(t => t.id !== id))}
              />
            )}
            {activeTab === 'voice' && (
              <VoiceManager 
                pois={filteredPois} 
                onUpdatePoi={(poi) => setPois(prev => prev.map(p => p.id === poi.id ? poi : p))} 
                setNotification={setNotification}
              />
            )}
          </main>
        </div>
      ) : (
        <div className="flex-1 flex flex-col bg-[#0a0f1e] text-white overflow-hidden p-6 gap-6">
          {/* Header */}
          <header className="flex items-center justify-between mb-2">
            <div className="flex flex-col">
              <h1 className="text-3xl font-black italic tracking-tighter text-[#00c87b] leading-none uppercase">
                Vĩnh Khánh
              </h1>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">
                Smart Tourism Experience • GPS Audio
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setAutoPlayEnabled(!autoPlayEnabled)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3 border ${
                  autoPlayEnabled 
                    ? 'bg-[#00c87b]/10 text-[#00c87b] border-[#00c87b]/30 shadow-lg shadow-emerald-900/10' 
                    : 'bg-[#121a2e] text-slate-500 border-slate-800 hover:bg-slate-800'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${autoPlayEnabled ? 'bg-[#00c87b] animate-pulse' : 'bg-slate-600'}`} />
                {autoPlayEnabled ? 'Auto-Play ON' : 'Auto-Play OFF'}
              </button>

              <button 
                onClick={() => setShowRoutes(!showRoutes)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 border ${
                  showRoutes ? 'bg-[#00c87b] text-white border-white/20 shadow-lg shadow-emerald-900/40' : 'bg-[#121a2e] text-slate-400 border-slate-800 hover:bg-slate-800'
                }`}
              >
                <Route className="w-4 h-4" />
                {showRoutes ? 'Đang xem lộ trình' : 'Lộ trình thông minh'}
              </button>
              
              <div className="relative group">
                <button className="bg-[#121a2e] border border-slate-800 px-4 py-2 rounded-xl flex items-center gap-2 text-xs font-bold hover:bg-slate-800 transition-all">
                  <Globe className="w-4 h-4 text-[#00c87b]" />
                  <span className="uppercase tracking-widest">{LANGUAGES.find(l => l.code === i18n.language.split('-')[0])?.name || 'Tiếng Việt'}</span>
                  <Plus className="w-3 h-3 rotate-45" />
                </button>
                <div className="absolute top-full right-0 mt-2 bg-[#121a2e] rounded-xl shadow-2xl border border-slate-800 hidden group-hover:block w-48 max-h-80 overflow-y-auto custom-scrollbar z-[100]">
                  {LANGUAGES.map(lang => (
                    <button 
                      key={lang.code}
                      onClick={() => i18n.changeLanguage(lang.code)}
                      className="w-full px-4 py-3 text-left text-xs font-bold hover:bg-[#00c87b]/10 hover:text-[#00c87b] transition-colors border-b border-slate-800 last:border-0"
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => setViewMode('admin')}
                className="w-10 h-10 bg-[#121a2e] border border-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:text-[#00c87b] transition-all"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* Main Content Grid */}
          <div className="flex-1 grid grid-cols-12 gap-6 overflow-hidden">
            {/* Left Column: Map & Detail */}
            <div className="col-span-8 flex flex-col gap-6 overflow-hidden">
              {/* [SEARCH: MAP] - Giao diện bản đồ cho Người dùng */}
              <div className="h-1/2 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative group">
                <UserMap 
                  pois={pois} 
                  userLocation={userLocation} 
                  onPoiClick={setSelectedPoi}
                  proximityPoiId={proximityPoiId}
                />
                <div className="absolute bottom-6 left-6 z-[1000] flex flex-col gap-4">
                  <button 
                    onClick={() => setShowChat(true)}
                    className="w-14 h-14 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-2xl shadow-emerald-900/40 hover:scale-110 active:scale-95 transition-all border border-emerald-400/20"
                  >
                    <Sparkles className="w-6 h-6" />
                  </button>
                </div>
                <div className="absolute top-4 left-4 z-[1000] flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-8 h-8 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center text-white border border-white/20 hover:bg-white/20">
                    <Plus className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center text-white border border-white/20 hover:bg-white/20">
                    <span className="font-bold text-lg leading-none">−</span>
                  </button>
                </div>
              </div>

              {/* Detail Section */}
              <div className="flex-1 bg-[#121a2e] rounded-3xl border border-slate-800 overflow-hidden flex flex-col shadow-2xl relative">
                {selectedPoi ? (
                  <POIDetail 
                    poi={selectedPoi} 
                    onClose={() => setSelectedPoi(null)}
                    onPlayAudio={handlePlayAudio}
                    isGenerating={isGeneratingAudio}
                    distance={userLocation ? calculateDistance(userLocation[0], userLocation[1], selectedPoi.latitude, selectedPoi.longitude) : undefined}
                    reviews={reviews}
                    onAddReview={handleAddReview}
                    isAuthenticated={auth.isAuthenticated}
                    username={auth.username}
                  />
                ) : (
                  <div className="flex-1 flex items-center justify-center text-slate-500 flex-col gap-4">
                    <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center">
                      <MapPin className="w-8 h-8 opacity-20" />
                    </div>
                    <p className="text-sm font-bold uppercase tracking-widest opacity-50">Chọn một địa điểm để khám phá</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Status & List */}
            <div className="col-span-4 flex flex-col gap-6 overflow-hidden">
              <AnimatePresence mode="wait">
                {showRoutes ? (
                  <motion.div
                    key="routes"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex-1 bg-[#121a2e] rounded-3xl border border-slate-800 overflow-hidden flex flex-col shadow-2xl"
                  >
                    <div className="flex-1 overflow-y-auto custom-scrollbar">
                      <RoutePlanner 
                        pois={pois} 
                        userLocation={userLocation} 
                        onSelectPoi={setSelectedPoi} 
                      />
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex-1 flex flex-col gap-6 overflow-hidden">
                    {/* GPS Status */}
                    <div className="bg-[#121a2e] rounded-3xl border border-slate-800 p-6 shadow-2xl">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">GPS STATUS</h3>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                          <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">ACTIVE</span>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-500">Latitude</span>
                          <span className="text-xs font-black text-emerald-400 font-mono">{userLocation?.[0].toFixed(6) || '10.830787'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-500">Longitude</span>
                          <span className="text-xs font-black text-emerald-400 font-mono">{userLocation?.[1].toFixed(6) || '106.569324'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-500">Accuracy</span>
                          <span className="text-xs font-black text-emerald-400 font-mono">±102.0m</span>
                        </div>
                      </div>
                    </div>

                    {/* Discovery List */}
                    <div className="flex-1 bg-[#121a2e] rounded-3xl border border-slate-800 p-6 flex flex-col shadow-2xl overflow-hidden">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">DISCOVERY LIST</h3>
                        <button 
                          onClick={() => setShowRoutes(true)}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all"
                        >
                          <Route className="w-3 h-3" /> Plan Route
                        </button>
                      </div>
                      
                      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3">
                        {pois.map(poi => (
                          <button 
                            key={poi.id}
                            onClick={() => setSelectedPoi(poi)}
                            className={`w-full p-4 rounded-2xl border transition-all flex items-center gap-4 group ${
                              selectedPoi?.id === poi.id 
                              ? 'bg-emerald-500 border-emerald-400 shadow-lg shadow-emerald-500/20' 
                              : 'bg-slate-800/30 border-slate-800 hover:border-slate-700'
                            }`}
                          >
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                              selectedPoi?.id === poi.id ? 'bg-white/20' : 'bg-slate-800 text-slate-500 group-hover:text-emerald-400'
                            }`}>
                              <MapPin className="w-5 h-5" />
                            </div>
                            <div className="text-left flex-1 overflow-hidden">
                              <p className={`font-black text-sm truncate ${selectedPoi?.id === poi.id ? 'text-white' : 'text-slate-200'}`}>
                                {poi.content[i18n.language.split('-')[0]]?.name || poi.content['vi'].name}
                              </p>
                              <p className={`text-[10px] font-bold uppercase tracking-widest ${selectedPoi?.id === poi.id ? 'text-white/60' : 'text-slate-500'}`}>
                                {poi.type === 'FOOD' ? 'HẢI SẢN' : 'THAM QUAN'}
                              </p>
                            </div>
                            {selectedPoi?.id === poi.id && (
                              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Overlays */}
          <AnimatePresence>
            {showChat && (
              <ChatBot 
                pois={pois} 
                userLocation={userLocation} 
                onClose={() => setShowChat(false)} 
              />
            )}
          </AnimatePresence>

          {/* Audio Player Overlay */}
          <AnimatePresence mode="wait">
            {activeAudioPoi && activeAudioPoi.audioUrls?.[i18n.language.split('-')[0]] && (
              <AudioPlayer 
                key={`${activeAudioPoi.id}-${i18n.language}`}
                url={activeAudioPoi.audioUrls[i18n.language.split('-')[0]]} 
                title={activeAudioPoi.content[i18n.language.split('-')[0]]?.name || activeAudioPoi.content['vi'].name}
                fallbackText={activeAudioPoi.content[i18n.language.split('-')[0]]?.transcript || activeAudioPoi.content['vi'].transcript}
                fallbackLang={i18n.language.split('-')[0]}
                onClose={() => setActiveAudioPoi(null)} 
                autoPlay={true}
              />
            )}
          </AnimatePresence>

          {/* Notification Toast */}
          <AnimatePresence>
            {notification && (
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                className={`fixed top-6 left-1/2 -translate-x-1/2 z-[300] px-6 py-4 rounded-2xl shadow-2xl border flex items-center gap-4 min-w-[320px] max-w-[90vw] backdrop-blur-xl ${
                  notification.type === 'error' 
                    ? 'bg-red-500/90 border-red-400 text-white' 
                    : notification.type === 'success'
                    ? 'bg-emerald-500/90 border-emerald-400 text-white'
                    : 'bg-blue-500/90 border-blue-400 text-white'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  {notification.type === 'error' ? <X className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
                </div>
                <div className="flex-1">
                  <p className="text-xs font-black uppercase tracking-widest opacity-60 mb-0.5">
                    {notification.type === 'error' ? 'Hệ thống thông báo' : 'Thông báo'}
                  </p>
                  <p className="text-sm font-bold leading-tight">{notification.message}</p>
                </div>
                <button 
                  onClick={() => setNotification(null)}
                  className="w-8 h-8 hover:bg-white/10 rounded-lg flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
