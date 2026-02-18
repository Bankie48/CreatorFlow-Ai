
import React, { useState } from 'react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, YAxis, CartesianGrid } from 'recharts';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Analytics: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [timeRange, setTimeRange] = useState('7D');
  
  const growthData = [
    { day: 'Mon', views: 1200, engagement: 400 },
    { day: 'Tue', views: 1900, engagement: 600 },
    { day: 'Wed', views: 3200, engagement: 1100 },
    { day: 'Thu', views: 2800, engagement: 900 },
    { day: 'Fri', views: 4500, engagement: 1500 },
    { day: 'Sat', views: 5200, engagement: 1800 },
    { day: 'Sun', views: 4800, engagement: 1600 },
  ];

  const audienceRegions = [
    { name: 'Dar es Salaam', percentage: 45, color: '#f49d25' },
    { name: 'Nairobi', percentage: 28, color: '#3b82f6' },
    { name: 'Arusha', percentage: 15, color: '#10b981' },
    { name: 'Mwanza', percentage: 12, color: '#6366f1' },
  ];

  const StatCard = ({ label, value, growth, icon, color, trend }: any) => (
    <div className="bg-surface border border-border p-8 rounded-[2.5rem] min-w-[200px] relative overflow-hidden group hover:border-primary transition-all duration-500 shadow-2xl">
        <div className={`absolute -right-4 -bottom-4 size-32 bg-${color}-500/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700`}></div>
        <div className="flex items-center justify-between mb-8">
            <div className={`size-14 rounded-2xl flex items-center justify-center ${color === 'primary' ? 'bg-primary/10 text-primary border border-primary/20' : 'bg-green-500/10 text-green-400 border border-green-500/20'}`}>
                <span className="material-symbols-outlined text-3xl font-black">{icon}</span>
            </div>
            <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tight ${trend === 'up' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                <span className="material-symbols-outlined text-lg font-black">{trend === 'up' ? 'trending_up' : 'trending_down'}</span>
                {growth}
            </div>
        </div>
        <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-2">{label.toUpperCase()}</p>
        <h3 className="text-4xl font-black text-white tracking-tighter uppercase">{value}</h3>
    </div>
  );

  return (
    <div className="min-h-screen pb-40 p-6 max-w-lg mx-auto bg-[#0a0a0a] selection:bg-primary selection:text-black">
      <header className="flex flex-col gap-10 mb-14 pt-2">
        <div className="flex items-center justify-between">
            <button onClick={() => navigate(-1)} className="size-12 rounded-2xl bg-surface border border-border flex items-center justify-center text-gray-400 hover:text-white transition-all active:scale-90">
                <span className="material-symbols-outlined font-black">arrow_back</span>
            </button>
            <div className="flex items-center gap-2 bg-primary/10 px-5 py-2 rounded-full border border-primary/20 shadow-lg shadow-primary/5">
                <span className="size-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_#f49d25]"></span>
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">{t('analytics.live')}</span>
            </div>
        </div>

        <div>
            <h1 className="text-5xl font-black tracking-tighter leading-tight text-white uppercase">
                {t('analytics.title')}
            </h1>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em] mt-2">{t('analytics.subtitle')}</p>
        </div>

        <div className="bg-surface p-1.5 rounded-2xl border border-border flex relative overflow-hidden">
            {['24H', '7D', '30D', '1Y'].map((range) => (
                <button 
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`flex-1 py-3 text-[10px] font-black rounded-xl transition-all relative z-10 uppercase tracking-widest ${
                        timeRange === range ? 'bg-primary text-black shadow-2xl shadow-primary/20' : 'text-gray-500 hover:text-gray-300'
                    }`}
                >
                    {range}
                </button>
            ))}
        </div>
      </header>

      <div className="flex gap-5 overflow-x-auto no-scrollbar mb-12 pb-6">
          <StatCard label={t('analytics.views')} value="24.8K" growth="+12%" icon="visibility" color="primary" trend="up" />
          <StatCard label={t('analytics.engagement')} value="8.2%" growth="+2%" icon="favorite" color="green" trend="up" />
          <StatCard label={t('analytics.growth')} value="1,402" growth="-1%" icon="person_add" color="primary" trend="down" />
      </div>

      <div className="bg-surface p-10 rounded-[3rem] border border-border mb-14 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 h-1.5 w-full bg-primary/20"></div>
        <div className="flex items-center justify-between mb-12">
            <div>
                <h2 className="font-black text-[10px] text-gray-600 uppercase tracking-[0.4em] mb-2">{t('analytics.velocity')}</h2>
                <p className="text-2xl font-black tracking-tighter text-white uppercase">{t('analytics.week_trend')}</p>
            </div>
            <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-inner">
                <span className="material-symbols-outlined text-3xl font-black">query_stats</span>
            </div>
        </div>
        
        <div className="h-72 w-full -ml-6">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={growthData}>
                    <defs>
                        <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f49d25" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#f49d25" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                    <XAxis 
                        dataKey="day" 
                        tick={{fill: '#4b5563', fontSize: 10, fontWeight: 900}} 
                        axisLine={false} 
                        tickLine={false} 
                        dy={15}
                    />
                    <YAxis hide />
                    <Tooltip 
                        contentStyle={{backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', padding: '20px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'}}
                        itemStyle={{color: '#f49d25', fontWeight: '900', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em'}}
                        cursor={{stroke: '#f49d25', strokeWidth: 1, strokeDasharray: '5 5'}}
                    />
                    <Area 
                        type="monotone" 
                        dataKey="views" 
                        stroke="#f49d25" 
                        strokeWidth={6}
                        fillOpacity={1} 
                        fill="url(#colorViews)" 
                        animationDuration={2000}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
      </div>

      <section className="mb-14">
          <h3 className="text-[11px] font-black text-gray-600 uppercase tracking-[0.4em] mb-8 ml-4">{t('analytics.regions')}</h3>
          <div className="bg-surface p-10 rounded-[3rem] border border-border space-y-10 shadow-2xl">
              {audienceRegions.map((region) => (
                  <div key={region.name} className="space-y-4">
                      <div className="flex justify-between items-center">
                          <span className="text-sm font-black uppercase tracking-[0.1em] text-gray-300">{region.name.toUpperCase()}</span>
                          <span className="text-primary font-black text-lg tracking-tighter">{region.percentage}%</span>
                      </div>
                      <div className="w-full bg-background h-3 rounded-full overflow-hidden border border-white/5 p-0.5">
                          <div 
                            className="h-full rounded-full transition-all duration-1000 shadow-[0_0_20px_rgba(244,157,37,0.4)]"
                            style={{ width: `${region.percentage}%`, backgroundColor: region.color }}
                          ></div>
                      </div>
                  </div>
              ))}
          </div>
      </section>

      <section className="bg-primary/10 border-2 border-primary/20 p-10 rounded-[3rem] relative overflow-hidden group mb-12 shadow-2xl shadow-primary/5">
          <span className="material-symbols-outlined absolute -right-8 -bottom-8 text-[12rem] text-primary/5 group-hover:scale-110 transition-transform duration-1000 font-black rotate-12">lightbulb</span>
          <h4 className="text-[11px] font-black text-primary uppercase tracking-[0.4em] mb-6">{t('analytics.strategy')}</h4>
          <p className="text-base text-gray-200 font-bold leading-relaxed relative z-10 pr-12 uppercase">
              {t('analytics.tip_desc')}
          </p>
      </section>

      <button className="w-full py-5 bg-surface border border-border rounded-2xl flex items-center justify-center gap-4 text-[11px] font-black text-gray-500 uppercase tracking-[0.3em] hover:text-white hover:border-white/20 transition-all active:scale-95 mb-14">
          <span className="material-symbols-outlined text-2xl">download</span>
          {t('analytics.export')}
      </button>
    </div>
  );
};

export default Analytics;
