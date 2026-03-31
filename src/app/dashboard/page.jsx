'use client';

import { useState, useEffect, useCallback } from 'react';
import { 
  Plus, Copy, Trash2, ExternalLink, BarChart2, 
  Calendar, Link as LinkIcon, LogOut, Search, 
  Filter, MoreVertical, X, Check, Loader2, Globe, Clock,
  Settings as SettingsIcon, LayoutDashboard
} from 'lucide-react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [stats, setStats] = useState({ total_links: 0, total_clicks: 0 });
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Form State
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [expiresAt, setExpiresAt] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [formError, setFormError] = useState('');

  const fetchDashboardData = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      window.location.href = '/login';
      return;
    }
    setUser(session.user);

    try {
      const response = await fetch('/api/links', {
        headers: { 'Authorization': `Bearer ${session.access_token}` }
      });
      const data = await response.json();
      if (response.ok) {
        setLinks(data.links || []);
        setStats(data.stats || { total_links: 0, total_clicks: 0 });
      }
    } catch (err) {
      console.error('Erro ao carregar dados:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleShorten = async (e) => {
    e.preventDefault();
    setIsCreating(true);
    setFormError('');

    const { data: { session } } = await supabase.auth.getSession();
    
    try {
      const response = await fetch('/api/shorten', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`
        },
        body: JSON.stringify({ 
          url, 
          title: title || undefined, 
          customCode: customCode || undefined,
          expiresAt: expiresAt ? new Date(expiresAt).toISOString() : undefined
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setIsModalOpen(false);
        resetForm();
        fetchDashboardData();
      } else {
        setFormError(result.error || result.details || 'Erro ao criar link');
      }
    } catch (err) {
      setFormError('Erro inesperado ao criar o link.');
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Tem certeza que deseja excluir este link? Toda a métrica será perdida.')) return;

    const { data: { session } } = await supabase.auth.getSession();
    try {
      const response = await fetch(`/api/links/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${session.access_token}` }
      });
      if (response.ok) {
        fetchDashboardData();
      }
    } catch (err) {
      alert('Erro ao excluir o link.');
    }
  };

  const resetForm = () => {
    setUrl('');
    setTitle('');
    setCustomCode('');
    setExpiresAt('');
    setFormError('');
  };

  const filteredLinks = links.filter(link => 
    (link.title?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (link.original_url.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (link.short_code.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  if (isLoading) {
    return (
      <div className="loader-full">
        <Loader2 className="animate-spin" size={48} />
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      {/* Sidebar - Desktop Only for now */}
      <aside className="sidebar">
        <Link href="/" className="nav-logo sidebar-logo">encurtaJá</Link>
        <nav className="sidebar-nav">
          <Link href="/dashboard" className="sidebar-link active"><LayoutDashboard size={20} /> Dashboard</Link>
          <Link href="/dashboard/analytics" className="sidebar-link"><BarChart2 size={20} /> Analytics</Link>
          <Link href="/dashboard/settings" className="sidebar-link"><SettingsIcon size={20} /> Configurações</Link>
        </nav>
        <div className="sidebar-user">
          <div className="user-info">
            <span className="user-email">{user?.email}</span>
          </div>
          <button onClick={handleLogout} className="btn-logout-minimal"><LogOut size={16} /> Sair</button>
        </div>
      </aside>

      <main className="dashboard-main">
        {/* Top Header */}
        <header className="dashboard-top-bar">
          <div className="search-box">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar links..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <button 
              onClick={async () => {
                const { data: { session } } = await supabase.auth.getSession();
                const response = await fetch('/api/links/export', {
                  headers: { 'Authorization': `Bearer ${session.access_token}` }
                });
                if (response.ok) {
                  const blob = await response.blob();
                  const url = window.URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `relatorio_encurtaja_${new Date().toISOString().split('T')[0]}.csv`;
                  a.click();
                }
              }} 
              className="btn-export"
            >
              <ExternalLink size={18} /> Exportar CSV
            </button>
            <button onClick={() => setIsModalOpen(true)} className="btn-create">
              <Plus size={20} /> Criar Link
            </button>
          </div>
        </header>

        {/* Hero Stats */}
        <div className="dashboard-stats-row">
          <div className="stat-card-glass">
            <div className="stat-icon-box blue"><LinkIcon size={24} /></div>
            <div className="stat-info">
              <span className="stat-label">Total de Links</span>
              <h3 className="stat-value">{stats.total_links}</h3>
            </div>
          </div>
          <div className="stat-card-glass">
            <div className="stat-icon-box purple"><BarChart2 size={24} /></div>
            <div className="stat-info">
              <span className="stat-label">Total de Cliques</span>
              <h3 className="stat-value">{stats.total_clicks || 0}</h3>
            </div>
          </div>
          <div className="stat-card-glass">
            <div className="stat-icon-box green"><Clock size={24} /></div>
            <div className="stat-info">
              <span className="stat-label">Taxa Média CTR</span>
              <h3 className="stat-value">{(stats.total_clicks / stats.total_links || 0).toFixed(1)}%</h3>
            </div>
          </div>
        </div>

        {/* Links Table */}
        <section className="links-table-container">
          <div className="table-header">
            <h2>Meus Links</h2>
            <div className="table-filters">
              <button className="btn-filter"><Filter size={16} /> Filtros</button>
            </div>
          </div>

          <div className="links-table-wrapper">
            <table className="links-table">
              <thead>
                <tr>
                  <th>Link & Destino</th>
                  <th>QR Code</th>
                  <th>Visualizações</th>
                  <th>Status & Expiração</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredLinks.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-table-row">
                      Nenhum link encontrado. Comece criando um agora!
                    </td>
                  </tr>
                ) : (
                  filteredLinks.map((link) => (
                    <tr key={link.id}>
                      <td>
                        <div className="link-info-cell">
                          <span className="link-title">{link.title || 'Sem título'}</span>
                          <span className="link-short-url">encurtaja.me/{link.short_code}</span>
                          <span className="link-original-url">{link.original_url}</span>
                        </div>
                      </td>
                      <td>
                        <div className="qr-cell">
                          <img 
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=60x60&color=3b82f6&bgcolor=ffffff00&data=${encodeURIComponent(window.location.origin + '/' + link.short_code)}`} 
                            alt="QR Code" 
                            className="qr-img-table"
                          />
                        </div>
                      </td>
                      <td>
                        <div className="clicks-badge">
                          <BarChart2 size={12} /> {link.clicks} cliques
                        </div>
                      </td>
                      <td>
                        <div className="status-cell">
                          <button 
                            onClick={async () => {
                              const { data: { session } } = await supabase.auth.getSession();
                              const newStatus = !link.is_active;
                              const response = await fetch(`/api/links/${link.id}`, {
                                method: 'PATCH',
                                headers: { 
                                  'Content-Type': 'application/json',
                                  'Authorization': `Bearer ${session.access_token}` 
                                },
                                body: JSON.stringify({ isActive: newStatus })
                              });
                              if (response.ok) fetchDashboardData();
                            }}
                            className={`toggle-status ${link.is_active ? 'active' : 'inactive'}`}
                            title={link.is_active ? 'Pausar link' : 'Ativar link'}
                          >
                            <span className="toggle-dot"></span>
                            {link.is_active ? 'Ativo' : 'Pausado'}
                          </button>
                          {link.expires_at && (
                            <span className="expiry-date">
                              <Calendar size={12} /> {new Date(link.expires_at).toLocaleDateString('pt-BR')}
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="actions-cell">
                          <button onClick={() => {
                            navigator.clipboard.writeText(`${window.location.origin}/${link.short_code}`);
                            alert('Link copiado!');
                          }} className="link-action-btn" title="Copiar"><Copy size={16} /></button>
                          <button onClick={() => handleDelete(link.id)} className="link-action-btn delete" title="Excluir"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Create Link Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Criar Novo Link Premium</h3>
              <button onClick={() => setIsModalOpen(false)} className="close-btn"><X size={20} /></button>
            </div>
            <form onSubmit={handleShorten} className="modal-form">
              <div className="modal-input-group">
                <label>Título amigável (opcional)</label>
                <input 
                  type="text" 
                  placeholder="Ex: Minha Campanha de Verão" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="modal-input-group">
                <label>URL Original*</label>
                <input 
                  type="url" 
                  placeholder="https://sua-url-gigante.com/..." 
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  required
                />
              </div>
              <div className="modal-row">
                <div className="modal-input-group">
                  <label>Alias customizado</label>
                  <input 
                    type="text" 
                    placeholder="meu-link" 
                    value={customCode}
                    onChange={(e) => setCustomCode(e.target.value)}
                  />
                </div>
                <div className="modal-input-group">
                  <label>Data de Expiração</label>
                  <input 
                    type="date" 
                    value={expiresAt}
                    onChange={(e) => setExpiresAt(e.target.value)}
                  />
                </div>
              </div>

              {formError && <p className="form-error-text">{formError}</p>}

              <div className="modal-footer">
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-cancel">Cancelar</button>
                <button type="submit" className="btn-submit" disabled={isCreating}>
                  {isCreating ? <Loader2 className="animate-spin" /> : <Check size={20} />} 
                  {isCreating ? 'Criando...' : 'Gerar Link Premium'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
