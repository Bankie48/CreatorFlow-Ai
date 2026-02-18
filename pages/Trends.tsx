
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyzeTrends } from '../services/geminiService';
import { useLanguage } from '../context/LanguageContext';
import { Trend } from '../types';

const Trends: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [trends, setTrends] = useState<Trend[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTrends = async () => {
    setLoading(true);
    const data = await analyzeTrends();
    setTrends(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTrends();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6 pb-24 max-w-lg mx-auto selection:bg-primary">
      <header className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-5">
             <button onClick={() => navigate(-1)} className="size-12 rounded-2xl bg-surface border border-border flex items-center justify-center active:scale-90">
                <span className="material-symbols-outlined font-black">arrow_back</span>
             </button>
             <div>
                <h1 className="font-black text-3xl uppercase tracking-tighter">TRENDS</h1>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mt-1">Viral Signals</p>
             </div>
        </div>
        <button 
            onClick={fetchTrends} 
            disabled={loading}
            className="size-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary active:scale-90 disabled:opacity-50"
        >
            <span className={`material-symbols-outlined font-black ${loading ? 'animate-spin' : ''}`}>refresh</span>
        </button>
      </header>

      {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
              <span className="material-symbols-outlined text-6xl text-primary animate-bounce mb-6">graphic_eq</span>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em] animate-pulse">Syncing Global Data...</p>
          </div>
      ) : (
          <div className="space-y-6">
              {trends.map((trend) => (
                  <div key={trend.id} className="bg-surface border border-border rounded-[2.5rem] p-8 hover:border-primary/50 transition-all group relative overflow-hidden">
                      <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center gap-3">
                              <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                                  trend.type === 'Audio' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                              }`}>
                                  {trend.type.toUpperCase()}
                              </span>
                              <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{trend.category}</span>
                          </div>
                          <div className="flex items-center gap-2 text-green-500">
                               <span className="material-symbols-outlined text-lg font-black">trending_up</span>
                               <span className="text-xs font-black">{trend.growth}</span>
                          </div>
                      </div>
                      
                      <h3 className="font-black text-xl uppercase tracking-tighter mb-8 leading-tight">{trend.title}</h3>
                      
                      <div className="flex items-center justify-between pt-6 border-t border-white/5">
                          <div className="flex items-center gap-2 text-gray-500">
                              <span className="material-symbols-outlined text-xl">visibility</span>
                              <span className="text-[10px] font-black">{trend.views}</span>
                          </div>
                          <button 
                            onClick={() => navigate('/script-engine', { state: { topic: trend.title } })}
                            className="bg-white text-black px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary transition-all active:scale-95"
                          >
                              {t('trends.use').toUpperCase()}
                          </button>
                      </div>
                  </div>
              ))}
          </div>
      )}
    </div>
  );
};

export default Trends;
