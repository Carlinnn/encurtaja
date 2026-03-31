'use client';

import { 
  ShieldAlert, ChevronRight, Home
} from 'lucide-react';
import Link from 'next/link';

export default function ExpiredLink() {
  return (
    <div className="expired-layout">
      {/* Background Mesh */}
      <div className="hero-mesh" />
      
      <main className="expired-card glass-effect">
        <div className="icon-alert-wrapper">
          <ShieldAlert size={64} className="text-red-500" />
        </div>
        
        <h1 className="expired-title">
          Link Indisponível
        </h1>
        
        <p className="expired-description">
          Este link pode ter expirado, foi pausado pelo criador ou nunca existiu. 
        </p>

        <div className="cta-expired-box">
          <p className="cta-subtitle">
            Quer encurtar os seus próprios links?
          </p>
          <p className="cta-text">
            _Crie links poderosos, com analytics em tempo real e expiração automática._
          </p>
          <Link href="/register" className="btn-create-short">
            Criar minha conta grátis <ChevronRight size={18} />
          </Link>
        </div>

        <Link href="/" className="btn-back-home">
          <Home size={18} /> Voltar para a página inicial
        </Link>
      </main>
    </div>
  );
}
