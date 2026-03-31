'use client';

import { useState, useEffect } from 'react';
import { 
  Settings as SettingsIcon, User, Shield, Trash2, 
  ChevronLeft, Loader2, Mail, 
  Database, AlertCircle, Info, LayoutDashboard, BarChart2,
  CheckCircle2, Bell, Smartphone
} from 'lucide-react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function SettingsPage() {
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState({ whatsapp_number: '', notifications_enabled: false });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        window.location.href = '/login';
        return;
      }
      setUser(user);

      try {
        const res = await fetch('/api/user/settings');
        const data = await res.json();
        if (res.ok) setSettings(data.settings);
      } catch (err) {
        console.error('Erro ao carregar configurações');
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveStatus('');

    try {
      const res = await fetch('/api/user/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          whatsappNumber: settings.whatsapp_number,
          notificationsEnabled: settings.notifications_enabled
        })
      });

      if (res.ok) {
        setSaveStatus('Configurações salvas com sucesso!');
        setTimeout(() => setSaveStatus(''), 3000);
      }
    } catch (err) {
      setSaveStatus('Erro ao salvar as configurações.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteAll = async () => {
    if (!confirm('ATENÇÃO: Isso excluirá permanentemente TODOS os seus links. Esta ação não pode ser desfeita. Deseja continuar?')) return;
    
    setIsDeleting(true);
    try {
      const response = await fetch('/api/links', { method: 'DELETE' });
      if (response.ok) alert('Todos os links foram removidos com sucesso.');
    } catch (err) {
      alert('Erro ao processar a exclusão.');
    } finally {
      setIsDeleting(false);
    }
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
      <aside className="sidebar">
        <Link href="/" className="nav-logo sidebar-logo">encurtaJá</Link>
        <nav className="sidebar-nav">
          <Link href="/dashboard" className="sidebar-link"><LayoutDashboard size={20} /> Dashboard</Link>
          <Link href="/dashboard/analytics" className="sidebar-link"><BarChart2 size={20} /> Analytics</Link>
          <Link href="/dashboard/settings" className="sidebar-link active"><SettingsIcon size={20} /> Configurações</Link>
        </nav>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-top-bar">
          <div className="header-title-area">
            <Link href="/dashboard" className="btn-back"><ChevronLeft size={18} /> Voltar</Link>
            <h1>Configurações da Conta</h1>
          </div>
        </header>

        <div className="settings-container">
          {/* Profile Details */}
          <section className="settings-section glass-effect">
            <div className="s-section-header">
              <User size={20} className="text-blue-500" />
              <h3>Informações do Perfil</h3>
            </div>
            <div className="profile-detail-card">
              <div className="user-avatar-large">
                {user?.email?.[0].toUpperCase()}
              </div>
              <div className="profile-info">
                <div className="info-row"><Mail size={16} /> <span>{user?.email}</span></div>
                <div className="info-row status"><Shield size={16} className="text-green-500" /> <span>Conta Protegida</span></div>
              </div>
            </div>
          </section>

          {/* User Preferences Form */}
          <section className="settings-section glass-effect">
            <div className="s-section-header">
              <Bell size={20} className="text-purple-500" />
              <h3>Preferências de Notificação</h3>
            </div>
            
            <form onSubmit={handleSaveSettings} className="settings-form">
              <div className="form-group-field">
                <label>Número do WhatsApp (Alertas)</label>
                <div className="input-with-icon">
                  <Smartphone size={18} />
                  <input 
                    type="text" 
                    placeholder="Ex: 5511999999999" 
                    value={settings.whatsapp_number || ''}
                    onChange={(e) => setSettings({...settings, whatsapp_number: e.target.value})}
                  />
                </div>
                <p className="field-hint">Inclua o DDI (55) e o DDD.</p>
              </div>

              <div className="form-group-toggle">
                <div className="toggle-text">
                  <h4>Ativar Notificações de Cliques</h4>
                  <p>Receber detalhes de IP e geolocalização no seu WhatsApp a cada clique.</p>
                </div>
                <button 
                  type="button"
                  onClick={() => setSettings({...settings, notifications_enabled: !settings.notifications_enabled})}
                  className={`custom-toggle ${settings.notifications_enabled ? 'enabled' : 'disabled'}`}
                >
                  <span className="toggle-thumb"></span>
                </button>
              </div>

              <div className="form-submit-row">
                {saveStatus && <span className="save-status-msg">{saveStatus}</span>}
                <button type="submit" className="btn-save-settings" disabled={isSaving}>
                  {isSaving ? <Loader2 className="animate-spin" size={18} /> : <CheckCircle2 size={18} />}
                  {isSaving ? 'Salvando...' : 'Salvar Preferências'}
                </button>
              </div>
            </form>
          </section>

          {/* Danger Zone */}
          <section className="settings-section glass-effect danger">
            <div className="s-section-header">
              <AlertCircle size={20} className="text-red-500" />
              <h3>Zona de Perigo</h3>
            </div>
            <div className="danger-box">
              <div className="danger-text">
                <h4>Excluir Todos os Links</h4>
                <p>Isso removerá toda a sua base de dados instantaneamente.</p>
              </div>
              <button onClick={handleDeleteAll} className="btn-danger-outline" disabled={isDeleting}>
                <Trash2 size={16} /> {isDeleting ? 'Excluindo...' : 'Deletar Tudo'}
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
