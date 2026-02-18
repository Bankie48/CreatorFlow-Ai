
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  AreaChart, Area, CartesianGrid
} from 'recharts';

type Tab = 'overview' | 'revenue' | 'users' | 'security' | 'control';

interface UserData {
    id: number;
    name: string;
    email: string;
    plan: 'Pro' | 'Free';
    status: 'Active' | 'Banned' | 'Pending';
    role: 'User' | 'Admin';
    joined: string;
    avatar: string;
}

const AdminDashboard: React.FC = () => {
  const { t } = useLanguage();
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [maintenance, setMaintenance] = useState(false);

  // --- MOCK DATA ---
  const [users, setUsers] = useState<UserData[]>([
      { id: 1, name: 'Juma Kaseja', email: 'juma@email.com', plan: 'Pro', status: 'Active', role: 'User', joined: '2023-10-01', avatar: 'https://i.pravatar.cc/150?u=1' },
      { id: 2, name: 'Sarah M.', email: 'sarah@design.co', plan: 'Free', status: 'Active', role: 'User', joined: '2023-10-05', avatar: 'https://i.pravatar.cc/150?u=2' },
      { id: 3, name: 'Baraka Tech', email: 'b_tech@yt.com', plan: 'Pro', status: 'Pending', role: 'User', joined: '2023-10-10', avatar: 'https://i.pravatar.cc/150?u=3' },
      { id: 4, name: 'Spam Bot 3000', email: 'spam@bot.net', plan: 'Free', status: 'Banned', role: 'User', joined: '2023-09-20', avatar: 'https://i.pravatar.cc/150?u=4' },
      { id: 5, name: 'Alex Creator', email: 'alex@example.com', plan: 'Free', status: 'Active', role: 'User', joined: '2023-10-15', avatar: 'https://i.pravatar.cc/150?u=5' },
      { id: 6, name: 'Jane Admin', email: 'jane@creatorflow.ai', plan: 'Pro', status: 'Active', role: 'Admin', joined: '2023-01-01', avatar: 'https://i.pravatar.cc/150?u=6' },
  ]);

  const stats = [
    { day: 'Mon', mobile: 450, bank: 150, card: 300, users: 120 },
    { day: 'Tue', mobile: 320, bank: 200, card: 250, users: 145 },
    { day: 'Wed', mobile: 600, bank: 100, card: 400, users: 190 },
    { day: 'Thu', mobile: 210, bank: 500, card: 150, users: 130 },
    { day: 'Fri', mobile: 800, bank: 300, card: 600, users: 210 },
    { day: 'Sat', mobile: 1200, bank: 50, card: 900, users: 350 },
    { day: 'Sun', mobile: 950, bank: 100, card: 700, users: 280 },
  ];

  const filteredUsers = useMemo(() => {
    return users.filter(u => 
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        u.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [users, searchQuery]);

  const handleBanUser = (id: number) => {
      setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'Banned' ? 'Active' : 'Banned' } : u));
  };

  const KpiCard = ({ title, value, icon, color, trend }: any) => (
      <div className="bg-surface p-10 rounded-[3rem] border border-border relative overflow-hidden group hover:border-primary/40 transition-all duration-700 shadow-2xl">
          <div className={`absolute -right-8 -bottom-8 size-48 bg-${color}-500/5 rounded-full blur-[80px] group-hover:scale-150 transition-transform duration-1000`}></div>
          <div className="flex justify-between items-start mb-8 relative z-10">
              <div className={`size-16 rounded-2xl flex items-center justify-center border border-white/5 bg-[#0a0a0a] shadow-inner`}>
                  <span className={`material-symbols-outlined text-4xl font-black ${color === 'primary' ? 'text-primary' : 'text-blue-500'}`}>{icon}</span>
              </div>
              <div className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-tight ${trend.startsWith('+') ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                  <span className="material-symbols-outlined text-lg font-black">{trend.startsWith('+') ? 'trending_up' : 'trending_down'}</span>
                  {trend}
              </div>
          </div>
          <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-2 relative z-10">{title}</p>
          <h3 className="text-5xl font-black text-white tracking-tighter uppercase relative z-10">{value}</h3>
      </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-12 max-w-7xl mx-auto pb-48 selection:bg-primary selection:text-black">
      {/* Command Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-10">
        <div className="flex items-center gap-6">
            <button onClick={() => navigate('/dashboard')} className="size-20 bg-primary rounded-[2.5rem] flex items-center justify-center text-black shadow-[0_0_50px_rgba(244,157,37,0.2)] border border-primary/20 hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-5xl font-black rotate-12">shield_person</span>
            </button>
            <div>
                <h1 className="text-5xl font-black tracking-tighter uppercase leading-none">COMMAND</h1>
                <p className="text-primary text-[10px] uppercase font-black tracking-[0.4em] mt-3 animate-pulse">Root Access • Full System Control</p>
            </div>
        </div>
        
        <div className="flex items-center gap-5 w-full md:w-auto">
            <div className="hidden lg:flex items-center gap-3 bg-surface px-6 py-3 rounded-2xl border border-border shadow-inner">
                <span className={`size-2.5 rounded-full animate-pulse shadow-[0_0_10px] ${maintenance ? 'bg-red-500 shadow-red-500' : 'bg-green-500 shadow-green-500'}`}></span>
                <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">
                    {maintenance ? 'System Lockdown' : 'Platform Healthy'}
                </span>
            </div>
            <button 
                onClick={() => { logout(); navigate('/login'); }}
                className="flex-1 md:flex-none bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] transition-all shadow-xl shadow-red-500/5 active:scale-95"
            >
                Terminate Session
            </button>
        </div>
      </header>

      {/* Industrial Nav Switcher */}
      <div className="bg-surface p-1.5 rounded-[2rem] border border-border flex flex-wrap relative mb-16 shadow-2xl">
          {[
              { id: 'overview', icon: 'dashboard', label: 'Dashboard' },
              { id: 'revenue', icon: 'payments', label: 'Finance' },
              { id: 'users', icon: 'group', label: 'User Base' },
              { id: 'security', icon: 'security', label: 'Safety' },
              { id: 'control', icon: 'settings_input_component', label: 'Control' }
          ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`flex-1 min-w-[140px] flex items-center justify-center gap-3 py-4 rounded-2xl transition-all duration-500 font-black text-[10px] uppercase tracking-[0.2em] relative z-10 ${
                    activeTab === tab.id 
                    ? 'bg-primary text-black shadow-2xl shadow-primary/20' 
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                  <span className="material-symbols-outlined text-2xl font-black">{tab.icon}</span>
                  {tab.label}
              </button>
          ))}
      </div>

      <div className="animate-fade-in">
        {activeTab === 'overview' && (
            <div className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <KpiCard title="TOTAL REVENUE" value="TZS 12.4M" icon="account_balance_wallet" trend="+15.2%" color="primary" />
                    <KpiCard title="ACTIVE PRO USERS" value="248" icon="workspace_premium" trend="+8.4%" color="blue" />
                    <KpiCard title="DAILY SIGNUPS" value="1,842" icon="person_add" trend="+22.1%" color="primary" />
                    <KpiCard title="API LATENCY" value="142ms" icon="speed" trend="-5.0%" color="blue" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2 bg-surface p-12 rounded-[3.5rem] border border-border shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 left-0 h-1.5 w-full bg-primary/20"></div>
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
                            <div>
                                <h3 className="font-black text-[11px] uppercase tracking-[0.4em] text-gray-600 mb-3">PLATFORM VELOCITY</h3>
                                <p className="text-3xl font-black tracking-tighter text-white uppercase">Growth & Engagement</p>
                            </div>
                        </div>
                        <div className="h-[350px] -ml-6">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={stats}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontSize: 10, fontWeight: 900}} dy={15} />
                                    <YAxis hide />
                                    <Tooltip 
                                        contentStyle={{backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', padding: '20px'}}
                                    />
                                    <Area type="monotone" dataKey="users" stroke="#f49d25" strokeWidth={6} fillOpacity={1} fill="rgba(244,157,37,0.1)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="bg-surface p-12 rounded-[3.5rem] border border-border shadow-2xl">
                        <h3 className="font-black text-[11px] uppercase tracking-[0.4em] mb-10 text-gray-600">LIVE FEED</h3>
                        <div className="space-y-8">
                            {[
                                { user: 'Juma K.', action: 'Subscribed to Pro', time: '2m ago', icon: 'payments', color: 'text-primary' },
                                { user: 'System', action: 'API Key Rotated', time: '15m ago', icon: 'security', color: 'text-green-500' },
                                { user: 'Sarah M.', action: 'Generated 4K Video', time: '1h ago', icon: 'movie_filter', color: 'text-blue-400' },
                                { user: 'Staff', action: 'Banned User #402', time: '3h ago', icon: 'gavel', color: 'text-red-500' },
                            ].map((act, i) => (
                                <div key={i} className="flex items-center gap-6 group cursor-pointer hover:translate-x-2 transition-all">
                                    <div className={`size-14 rounded-2xl bg-[#0a0a0a] flex items-center justify-center border border-white/5 shadow-inner ${act.color}`}>
                                        <span className="material-symbols-outlined text-2xl font-black">{act.icon}</span>
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-black text-white uppercase tracking-tight">{act.user}</p>
                                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">{act.action}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )}

        {activeTab === 'users' && (
            <div className="bg-surface rounded-[3.5rem] border border-border shadow-2xl overflow-hidden animate-fade-in">
                <div className="p-12 border-b border-border flex flex-col md:flex-row justify-between items-center gap-10">
                    <div>
                        <h3 className="font-black text-3xl tracking-tighter uppercase">USER DIRECTORY</h3>
                        <p className="text-gray-500 text-[10px] uppercase font-black tracking-[0.4em] mt-3">Global Accounts Control</p>
                    </div>
                    <div className="relative w-full md:w-[400px]">
                         <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 text-2xl">search</span>
                         <input 
                            type="text" 
                            placeholder="SEARCH BY IDENTITY..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-[#0a0a0a] border border-border rounded-2xl py-5 pl-16 pr-8 text-sm focus:border-primary outline-none transition-all font-black tracking-widest placeholder:text-gray-800"
                         />
                    </div>
                </div>
                <div className="overflow-x-auto no-scrollbar">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/2 text-[10px] font-black uppercase tracking-[0.4em] text-gray-600">
                                <th className="px-12 py-8">Identity</th>
                                <th className="px-12 py-8">Access Level</th>
                                <th className="px-12 py-8 text-center">Protocol Status</th>
                                <th className="px-12 py-8 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredUsers.map(user => (
                                <tr key={user.id} className="hover:bg-white/2 transition-all group">
                                    <td className="px-12 py-8">
                                        <div className="flex items-center gap-6">
                                            <div className="size-16 rounded-[1.5rem] border-2 border-border group-hover:border-primary/50 transition-all overflow-hidden shadow-xl">
                                                <img src={user.avatar} alt="" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                                            </div>
                                            <div>
                                                <p className="text-lg font-black text-white uppercase tracking-tighter">{user.name}</p>
                                                <p className="text-[10px] text-gray-500 font-bold tracking-widest">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-12 py-8">
                                        <span className={`text-[10px] font-black px-5 py-2 rounded-xl border-2 transition-all ${user.plan === 'Pro' ? 'bg-primary text-black border-primary shadow-lg shadow-primary/20' : 'bg-transparent text-gray-500 border-border'}`}>
                                            {user.plan.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-12 py-8">
                                        <div className="flex items-center justify-center gap-3 bg-[#0a0a0a] py-2 px-4 rounded-full border border-white/5 w-fit mx-auto">
                                            <span className={`size-3 rounded-full ${user.status === 'Active' ? 'bg-green-500 shadow-[0_0_12px_#22c55e]' : user.status === 'Banned' ? 'bg-red-500' : 'bg-orange-500'}`}></span>
                                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{user.status}</span>
                                        </div>
                                    </td>
                                    <td className="px-12 py-8 text-right">
                                        <div className="flex justify-end gap-3">
                                            <button 
                                                onClick={() => handleBanUser(user.id)}
                                                className={`size-12 rounded-xl border-2 transition-all active:scale-90 flex items-center justify-center ${
                                                    user.status === 'Banned' ? 'border-green-500/30 text-green-500 bg-green-500/10' : 'border-red-500/30 text-red-500 bg-red-500/10'
                                                }`}
                                            >
                                                <span className="material-symbols-outlined font-black">{user.status === 'Banned' ? 'verified_user' : 'block'}</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        )}

        {activeTab === 'control' && (
            <div className="space-y-10 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Global System Lockdown */}
                    <div className="bg-surface p-12 rounded-[3.5rem] border border-border shadow-2xl flex flex-col items-center text-center">
                        <div className={`size-24 rounded-[2rem] flex items-center justify-center mb-8 border-2 transition-all ${maintenance ? 'bg-red-500 text-white border-red-400 shadow-[0_0_30px_rgba(239,68,68,0.3)]' : 'bg-primary/10 text-primary border-primary/20'}`}>
                            <span className="material-symbols-outlined text-5xl font-black">{maintenance ? 'lock' : 'lock_open'}</span>
                        </div>
                        <h3 className="text-2xl font-black tracking-tighter uppercase mb-2">Platform Lock</h3>
                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em] mb-10 leading-relaxed">
                            Immediately toggle maintenance mode for all users globally.
                        </p>
                        <button 
                            onClick={() => setMaintenance(!maintenance)}
                            className={`w-full py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] transition-all active:scale-95 ${
                                maintenance ? 'bg-green-500 text-black shadow-lg shadow-green-500/20' : 'bg-red-500 text-white shadow-lg shadow-red-500/20'
                            }`}
                        >
                            {maintenance ? 'DEACTIVATE LOCK' : 'INITIATE LOCKDOWN'}
                        </button>
                    </div>

                    {/* Credit Control */}
                    <div className="bg-surface p-12 rounded-[3.5rem] border border-border shadow-2xl flex flex-col items-center text-center">
                        <div className="size-24 rounded-[2rem] bg-blue-500/10 flex items-center justify-center text-blue-500 mb-8 border-2 border-blue-500/20 shadow-inner">
                            <span className="material-symbols-outlined text-5xl font-black">token</span>
                        </div>
                        <h3 className="text-2xl font-black tracking-tighter uppercase mb-2">Bulk Credits</h3>
                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em] mb-10 leading-relaxed">
                            Reset or add credits to all active accounts globally.
                        </p>
                        <div className="flex gap-4 w-full">
                            <button onClick={() => alert('Credits Reset to 10 for all')} className="flex-1 py-5 bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all">RESET ALL</button>
                            <button onClick={() => alert('Added 50 Credits to all')} className="flex-1 py-5 bg-blue-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all">GIFT +50</button>
                        </div>
                    </div>

                    {/* Notification Broadcast */}
                    <div className="bg-surface p-12 rounded-[3.5rem] border border-border shadow-2xl flex flex-col items-center text-center md:col-span-2">
                        <div className="size-20 rounded-[1.5rem] bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-8 border-2 border-emerald-500/20">
                            <span className="material-symbols-outlined text-4xl font-black">broadcast_on_home</span>
                        </div>
                        <h3 className="text-2xl font-black tracking-tighter uppercase mb-2">Global Broadcast</h3>
                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em] mb-10 leading-relaxed">
                            Send an urgent system notification to all logged-in creators.
                        </p>
                        <div className="flex gap-4 w-full max-w-xl">
                            <input placeholder="ENTER BROADCAST MESSAGE..." className="flex-1 bg-background border border-border rounded-2xl px-6 font-black text-xs outline-none focus:border-primary transition-all" />
                            <button className="bg-primary text-black px-10 py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] active:scale-95 transition-all">SEND</button>
                        </div>
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
