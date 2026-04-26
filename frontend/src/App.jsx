import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';
import { Zap, Activity, DollarSign, Server } from 'lucide-react';

const GlassCard = ({ children, className = "" }) => (
  <div className={`bg-glass-bg backdrop-blur-xl border border-glass-border shadow-[0_0_20px_rgba(0,240,255,0.05)] rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] hover:border-neon-blue/50 ${className}`}>
    {children}
  </div>
);

const StatCard = ({ title, value, unit, icon: Icon, color = "neon-blue" }) => (
  <GlassCard className="flex items-center space-x-4 group cursor-pointer">
    <div className={`p-4 rounded-xl bg-${color}/10 border border-${color}/20 text-${color} group-hover:bg-${color}/20 transition-colors duration-300`}>
      <Icon size={28} className={`drop-shadow-[0_0_8px_rgba(0,240,255,0.8)] text-neon-blue`} />
    </div>
    <div>
      <p className="text-slate-400 text-sm font-medium tracking-wider uppercase mb-1">{title}</p>
      <div className="flex items-baseline space-x-1">
        <h3 className="text-3xl font-bold text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">{value}</h3>
        {unit && <span className="text-neon-blue font-semibold">{unit}</span>}
      </div>
    </div>
  </GlassCard>
);

function App() {
  const [stats, setStats] = useState({
    currentUsage: 0,
    activeDevices: 0,
    monthlyCost: 0,
    trendData: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    try {
      const response = await axios.get('https://smart-energy-app-wj67.onrender.com/api/stats');
      setStats(response.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching stats:", err);
      setError("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen p-6 md:p-12 font-sans selection:bg-neon-blue selection:text-slate-900">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-glass-border pb-6 mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-neon-blue drop-shadow-[0_0_15px_rgba(0,240,255,0.3)]">
              Nexus Energy
            </h1>
            <p className="text-slate-400 mt-2 flex items-center space-x-2">
              <span className="relative flex h-3 w-3">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${error ? 'bg-red-400' : 'bg-neon-blue'} opacity-75`}></span>
                <span className={`relative inline-flex rounded-full h-3 w-3 ${error ? 'bg-red-500' : 'bg-neon-blue'}`}></span>
              </span>
              <span>{error ? 'System Offline' : 'System Online & Monitoring'}</span>
            </p>
          </div>
          
          <div className="mt-4 md:mt-0 flex space-x-4">
            <div className="px-4 py-2 rounded-full border border-glass-border bg-glass-bg backdrop-blur-md text-sm font-medium text-slate-300 shadow-[0_0_10px_rgba(0,240,255,0.05)]">
              {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard 
            title="Current Usage" 
            value={loading ? '--' : stats.currentUsage} 
            unit="kWh" 
            icon={Zap} 
          />
          <StatCard 
            title="Active Devices" 
            value={loading ? '--' : stats.activeDevices} 
            icon={Server} 
          />
          <StatCard 
            title="Est. Monthly Cost" 
            value={loading ? '--' : stats.monthlyCost} 
            unit="$" 
            icon={DollarSign} 
          />
        </div>

        {/* Chart Section */}
        <GlassCard className="mt-8 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Activity size={20} className="text-neon-blue" />
                24-Hour Energy Trend
              </h2>
              <p className="text-sm text-slate-400 mt-1">Real-time electricity consumption</p>
            </div>
            <div className="flex items-center space-x-2 text-xs font-semibold px-3 py-1 bg-neon-blue/10 border border-neon-blue/30 rounded-full text-neon-blue">
              <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></span>
              <span>LIVE</span>
            </div>
          </div>
          
          <div className="h-[400px] w-full">
            {loading && stats.trendData.length === 0 ? (
              <div className="w-full h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neon-blue"></div>
              </div>
            ) : error ? (
              <div className="w-full h-full flex items-center justify-center text-red-400 border border-red-500/20 rounded-xl bg-red-500/5">
                {error}
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis 
                    dataKey="time" 
                    stroke="#475569" 
                    tick={{fill: '#94a3b8', fontSize: 12}} 
                    tickMargin={10}
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="#475569" 
                    tick={{fill: '#94a3b8', fontSize: 12}}
                    tickMargin={10}
                    axisLine={false}
                    tickFormatter={(value) => `${value} kWh`}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(15, 23, 42, 0.8)', 
                      backdropFilter: 'blur(12px)',
                      borderColor: 'rgba(0, 240, 255, 0.3)',
                      borderRadius: '12px',
                      color: '#fff',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
                    }}
                    itemStyle={{ color: '#00f0ff', fontWeight: 'bold' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="usage" 
                    stroke="#00f0ff" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorUsage)" 
                    animationDuration={500}
                    activeDot={{ r: 6, fill: '#00f0ff', stroke: '#fff', strokeWidth: 2, shadow: '0 0 10px #00f0ff' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

export default App;
