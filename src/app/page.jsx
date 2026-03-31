'use client';

import { BarChart3, ShieldCheck, Zap, Link as LucideLink } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="main-container">
      <nav className="navbar">
        <Link href="/" className="nav-logo">encurtaJá</Link>
        <div className="nav-links">
          <Link href="#features" className="nav-link">Recursos</Link>
          <Link href="/login" className="nav-link">Entrar</Link>
          <Link href="/register" className="btn-primary">Criar Conta</Link>
        </div>
      </nav>

      <div className="bg-accent-1"></div>
      <div className="bg-accent-2"></div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="badge-premium">✨ Encurtador de Links Premium</div>
        <h1 className="hero-title">Controle total sobre seus links. <span className="gradient-text">Sem limites.</span></h1>
        <p className="hero-subtitle">
          Transforme URLs complexas em links memoráveis, monitore cliques em tempo real e impulsione sua presença digital com a ferramenta mais elegante do mercado.
        </p>
        <div className="hero-ctas">
          <Link href="/register" className="btn-main">Começar Grátis</Link>
          <Link href="/login" className="btn-secondary">Acessar Conta</Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="section-header">
          <h2>Recursos Relevantes</h2>
          <p>Tudo o que você precisa para gerenciar seus links de forma profissional.</p>
        </div>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"><BarChart3 size={32} /></div>
            <h3>Analytics Detalhado</h3>
            <p>Monitore cada clique, origem de tráfego e localização dos seus usuários com precisão cirúrgica.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><ShieldCheck size={32} /></div>
            <h3>Links Protegidos</h3>
            <p>Seus links são protegidos por criptografia de ponta e sistemas antifraude integrados.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Zap size={32} /></div>
            <h3>Performance Ultra</h3>
            <p>Nossa infraestrutura global garante que seus redirecionamentos ocorram na velocidade da luz.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><LucideLink size={32} /></div>
            <h3>Customização</h3>
            <p>Personalize cada detalhe do seu link para reforçar o branding da sua empresa ou projeto.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="gradient-text"><h3>1.2M+</h3></div>
            <p>Links Criados</p>
          </div>
          <div className="stat-item">
            <div className="gradient-text"><h3>45M+</h3></div>
            <p>Cliques Totais</p>
          </div>
          <div className="stat-item">
            <div className="gradient-text"><h3>99.9%</h3></div>
            <p>Segurança</p>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo nav-logo">encurtaJá</div>
          <p>© 2026 encurtaJá. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
