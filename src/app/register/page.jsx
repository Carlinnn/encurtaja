'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Mail, Lock, User, Loader2, UserPlus, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (!termsAccepted) {
      setMessage({ type: 'error', text: 'Você precisa aceitar os termos para continuar.' });
      return;
    }

    setIsLoading(true);
    setMessage(null);

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Cadastro realizado com sucesso! Verifique seu email para confirmar.' });
    }
    
    setIsLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="bg-accent-1"></div>
      <div className="bg-accent-2"></div>
      
      <div className="auth-card">
        <div className="auth-header">
          <h1>Crie sua conta</h1>
          <p>Cadastre-se para começar a encurtar seus links hoje.</p>
        </div>

        <form onSubmit={handleRegister} className="auth-form">
          <div className="input-field-group">
            <label htmlFor="email">Email</label>
            <div className="input-with-icon">
              <Mail size={18} />
              <input 
                id="email"
                type="email" 
                placeholder="Seu email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-field-group">
            <label htmlFor="password">Senha</label>
            <div className="input-with-icon">
              <Lock size={18} />
              <input 
                id="password"
                type="password" 
                placeholder="Sua senha" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="terms-group">
            <label className="checkbox-container">
              <input 
                type="checkbox" 
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
              />
              <span className="checkmark">
                {termsAccepted && <CheckCircle2 size={14} />}
              </span>
              <span className="terms-text">
                Eu aceito os <Link href="/terms">Termos de Uso</Link> e <Link href="/privacy">Privacidade</Link>.
              </span>
            </label>
          </div>

          {message && (
            <div className={`auth-message ${message.type}`}>
              {message.text}
            </div>
          )}

          <button type="submit" className="auth-btn" disabled={isLoading}>
            {isLoading ? <Loader2 className="animate-spin" /> : 'Cadastrar'}
            <UserPlus size={18} />
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Já tem uma conta? <Link href="/login">Entre aqui</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
