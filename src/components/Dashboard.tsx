import React from 'react';
import { POI, Tour, Review, AppStats } from '../types';
import { TrendingUp, Users, MapPin, Route, Eye, Clock, Star, MessageSquare, Trash2, Reply } from 'lucide-react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  pois: POI[];
  tours: Tour[];
  reviews: Review[];
  liveUsers: any[];
  role: 'ADMIN' | 'OWNER';
}

const Dashboard: React.FC<DashboardProps> = ({ pois, tours, reviews, liveUsers, role }) => {
  const [stats, setStats] = React.useState<Partial<AppStats>>({
    totalGuests: 842,
    totalCheckins: 1250,
    peakHour: '19:00 - 21:00'
  });

  const loggedInCount = liveUsers.filter(u => u.role !== 'GUEST').length;
  const guestCount = liveUsers.length - loggedInCount;

  const summaryStats = [
    { label: 'Total POIs', value: pois.length, icon: MapPin, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { label: 'Active Users', value: liveUsers.length, icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: 'New Reviews', value: reviews.length, icon: MessageSquare, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { label: 'Avg. Rating', value: (reviews.length ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : '5.0'), icon: Star, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  ];

  const chartData = [
    { name: 'Mon', visitors: 400 },
    { name: 'Tue', visitors: 300 },
    { name: 'Wed', visitors: 600 },
    { name: 'Thu', visitors: 800 },
    { name: 'Fri', visitors: 1200 },
    { name: 'Sat', visitors: 1500 },
    { name: 'Sun', visitors: 1100 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight italic">
            {role === 'ADMIN' ? 'GLOBAL DASHBOARD' : 'SHOP MANAGEMENT'}
          </h2>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Real-time insights for Vinh Khanh Street</p>
        </div>
        <div className="flex items-center gap-2 bg-[#121a2e] px-4 py-2 rounded-xl border border-slate-800">
          <Clock className="w-4 h-4 text-slate-500" />
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Last updated: Just now</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#121a2e] p-6 rounded-[2rem] border border-slate-800 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-1 text-emerald-400 text-xs font-black">
                <TrendingUp className="w-3 h-3" />
                +12%
              </div>
            </div>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</p>
            <p className="text-3xl font-black text-white mt-1 tracking-tighter">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Visitor Traffic */}
        <div className="lg:col-span-2 bg-[#121a2e] p-8 rounded-[2.5rem] border border-slate-800 shadow-xl">
          <h3 className="text-lg font-black text-white mb-6 flex items-center gap-2 italic tracking-tight">
            <Users className="w-5 h-5 text-emerald-400" />
            LƯỢT TRUY CẬP TRONG TUẦN
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10, fontWeight: 800 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10, fontWeight: 800 }} />
                <Tooltip 
                  cursor={{ fill: '#1e293b' }}
                  contentStyle={{ backgroundColor: '#0a0f1e', borderRadius: '16px', border: '1px solid #334155', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="visitors" fill="#10b981" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* User Breakdown */}
        <div className="bg-[#121a2e] p-8 rounded-[2.5rem] border border-slate-800 shadow-xl overflow-hidden flex flex-col">
          <h3 className="text-lg font-black text-white mb-6 flex items-center gap-2 italic tracking-tight">
            <Eye className="w-5 h-5 text-blue-400" />
            LIVE ACTIVITY
          </h3>
          <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 pr-2">
            {liveUsers.length === 0 ? (
              <p className="text-[10px] font-black text-slate-600 uppercase text-center py-12">Chưa có kết nối nào</p>
            ) : (
              liveUsers.map((user, i) => (
                <motion.div 
                  key={user.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-3 bg-slate-800/20 rounded-xl border border-slate-800 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${user.role === 'ADMIN' ? 'bg-red-500' : user.role === 'OWNER' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                    <span className="text-[10px] font-black text-white uppercase truncate max-w-[100px]">{user.username}</span>
                  </div>
                  <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase ${
                    user.role === 'ADMIN' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                    user.role === 'OWNER' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  }`}>
                    {user.role}
                  </span>
                </motion.div>
              ))
            )}
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 space-y-4">
               <div className="grid grid-cols-2 gap-4">
                 <div className="p-3 bg-slate-800/10 rounded-xl">
                   <p className="text-[8px] font-black text-slate-500 uppercase">Logged In</p>
                   <p className="text-sm font-black text-white">{loggedInCount}</p>
                 </div>
                 <div className="p-3 bg-slate-800/10 rounded-xl">
                   <p className="text-[8px] font-black text-slate-500 uppercase">Guests</p>
                   <p className="text-sm font-black text-white">{guestCount}</p>
                 </div>
               </div>
               <div className="flex items-center justify-between">
                 <span className="text-[10px] font-black text-slate-500 uppercase">Giờ cao điểm</span>
                 <span className="text-[10px] font-black text-white">{stats.peakHour}</span>
               </div>
            </div>
        </div>
      </div>

      {/* Review Management */}
      <div className="bg-[#121a2e] p-8 rounded-[2.5rem] border border-slate-800 shadow-xl">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-lg font-black text-white flex items-center gap-2 italic tracking-tight uppercase">
            <MessageSquare className="w-5 h-5 text-purple-400" />
            QUẢN LÝ ĐÁNH GIÁ MỚI
          </h3>
          <button className="text-[10px] font-black text-slate-500 hover:text-white uppercase tracking-widest transition-colors">
            Xem tất cả
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.length === 0 ? (
            <div className="col-span-full py-12 text-center text-slate-600">
               <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-20" />
               <p className="text-xs font-black uppercase tracking-widest">Chưa có đánh giá nào cần quản lý</p>
            </div>
          ) : (
            reviews.slice(0, 6).map((review) => {
              const poi = pois.find(p => p.id === review.poiId);
              return (
                <div key={review.id} className="bg-[#0a0f1e] p-6 rounded-2xl border border-slate-800 group relative">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-slate-800 rounded-xl overflow-hidden border border-slate-700">
                      <img src={poi?.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-black text-white truncate uppercase tracking-tight">{poi?.content['vi']?.name}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {[1, 2, 3, 4, 5].map(s => (
                          <Star key={s} className={`w-2 h-2 ${s <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-800'}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">{review.username}</span>
                      <span className="text-[8px] font-bold text-slate-600">{new Date(review.createdAt).toLocaleDateString('vi-VN')}</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-bold line-clamp-2">"{review.comment}"</p>
                  </div>

                  <div className="flex items-center gap-2 pt-4 border-t border-slate-800/50 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-2 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all">
                      <Reply className="w-3 h-3" /> Phản hồi
                    </button>
                    <button className="w-10 h-9 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg flex items-center justify-center transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
