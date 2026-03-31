'use client';

import { useState, useEffect, useCallback } from 'react';
import { 
  BarChart2, TrendingUp, MousePointer2, 
  Calendar, ArrowUpRight, Loader2, Globe, 
  ChevronLeft, Award, Zap, Settings as SettingsIcon, 
  LayoutDashboard, X, ExternalLink
} from 'lucide-react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';

export default function Analytics() {
  const [links, setLinks] = useState([]);
  const [stats, setStats] = useState({ total_links: 0, total_clicks: 0 });
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAnalytics = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      window.location.href = '/login';
      return;
    }

    try {
      const [linksRes, historyRes] = await Promise.all([
        fetch('/api/links', { headers: { 'Authorization': `Bearer ${session.access_token}` } }),
        fetch('/api/analytics', { headers: { 'Authorization': `Bearer ${session.access_token}` } })
      ]);

      const linksData = await linksRes.json();
      const historyData = await historyRes.json();

      if (linksRes.ok) {
        setLinks(linksData.links || []);
        setStats(linksData.stats || { total_links: 0, total_clicks: 0 });
      }
      if (historyRes.ok) {
        setHistory(historyData.history || []);
      }
    } catch (err) {
      console.error('Erro ao carregar analytics:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  const topLinks = [...links].sort((a, b) => b.clicks - a.clicks).slice(0, 5);

  if (isLoading) {
    return (
      <div className="loader-full">
        <Loader2 className="animate-spin" size={48} />
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <Link href="/" className="nav-logo sidebar-logo">encurtaJá</Link>
        <nav className="sidebar-nav">
          <Link href="/dashboard" className="sidebar-link"><LayoutDashboard size={20} /> Dashboard</Link>
          <Link href="/dashboard/analytics" className="sidebar-link active"><BarChart2 size={20} /> Analytics</Link>
          <Link href="/dashboard/settings" className="sidebar-link"><SettingsIcon size={20} /> Configurações</Link>
        </nav>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-top-bar">
          <div className="header-title-area">
            <Link href="/dashboard" className="btn-back"><ChevronLeft size={18} /> Voltar</Link>
            <h1>Análise de Performance</h1>
          </div>
          <div className="date-badge">
            <Calendar size={16} /> Últimos 30 dias
          </div>
        </header>

        {/* Real Chart Section */}
        <div className="analytics-chart-container glass-effect mb-12">
          <div className="chart-header mb-8">
            <div className="flex items-center gap-3">
              <TrendingUp className="text-blue-500" />
              <div>
                <h3 className="text-xl font-bold">Fluxo de Cliques</h3>
                <p className="text-sm text-gray-500">Visualização temporal de cliques em todos os seus links</p>
              </div>
            </div>
          </div>
          
          <div className="h-[350px] w-full">
            {history.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={history}>
                  <defs>
                    <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#666" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(str) => new Date(str).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })}
                  />
                  <YAxis 
                    stroke="#666" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0d1117', border: '1px solid #30363d', borderRadius: '12px' }}
                    itemStyle={{ color: '#3b82f6' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="clicks" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorClicks)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-600 gap-4">
                <BarChart2 size={48} opacity={0.2} />
                <p>Ainda não há dados históricos de cliques para mostrar.</p>
              </div>
            )}
          </div>
        </div>

        {/* Analytics Grid */}
        <div className="analytics-grid">
          <div className="stat-card-main glass-effect">
            <div className="stat-main-header">
              <BarChart2 size={18} className="text-blue-500" />
              <span>Engajamento Total</span>
            </div>
            <div className="stat-main-value">
              <h2>{stats.total_clicks || 0}</h2>
              <span className="trend positive">+12.4% este mês</span>
            </div>
          </div>

          <div className="stat-card-main glass-effect">
            <div className="stat-main-header">
              <MousePointer2 size={18} className="text-purple-500" />
              <span>Média por Link</span>
            </div>
            <div className="stat-main-value">
              <h2>{(stats.total_clicks / stats.total_links || 0).toFixed(1)}</h2>
              <span className="trend positive">Cliques/Link</span>
            </div>
          </div>
        </div>

        {/* Top Performing Links */}
        <section className="top-links-section mt-12">
          <div className="section-header flex items-center gap-3 mb-8">
            <Award size={24} className="text-yellow-500" />
            <h2 className="text-2xl font-bold">Links de Maior Impacto</h2>
          </div>
          
          <div className="top-links-list space-y-4">
            {topLinks.length === 0 ? (
              <div className="empty-analytics p-12 text-center text-gray-500">
                Nenhum dado de link disponível.
              </div>
            ) : (
              topLinks.map((link, index) => (
                <div key={link.id} className="top-link-card">
                  <div className="rank-number">#{index + 1}</div>
                  <div className="link-details">
                    <h3>{link.title || link.short_code}</h3>
                    <p>{link.original_url}</p>
                  </div>
                  <div className="link-metrics">
                    <div className="metric-box">
                      <span className="m-label">Cliques</span>
                      <span className="m-value">{link.clicks}</span>
                    </div>
                    <div className="metric-box">
                      <span className="m-label">Impacto</span>
                      <span className="m-value">{((link.clicks / stats.total_clicks) * 100 || 0).toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
