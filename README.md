# EncurtaJá - O Encurtador SaaS Completo 🚀

O **EncurtaJá** é uma plataforma robusta de gestão de links encurtados, focada em análise de dados e monitoramento em tempo real. Desenvolvido com **Next.js 16**, este projeto oferece ferramentas enterprise para transformar links simples em fontes de inteligência.

## 💎 Funcionalidades Premium

- ⚡ **Encurtamento Instantâneo:** Crie links poderosos em milissegundos.
- 🔐 **Autenticação Segura:** Proteção de rotas via Middleware com Supabase Auth.
- 📊 **Analytics Avançado:** Gráficos interativos (Recharts) mostrando tendências de cliques nos últimos 30 dias.
- 📱 **Alerta WhatsApp (Evolution API):** Receba notificações em tempo real a cada clique, com IP e Geolocalização do visitante.
- 📁 **Gestão de Ciclo de Vida:** Controle de expiração e status (Ativar/Pausar) manual dos links.
- 📤 **Exportação de Dados:** Gere relatórios completos em CSV compatíveis com Excel.
- 🎨 **Design Glassmorphism:** Interface premium, responsiva e elegante com Lucide Icons.
- 🖼️ **QR Code Dinâmico:** Gere códigos QR para seus links automaticamente.

## 🛠️ Tecnologias Utilizadas

- **Frontend:** Next.js (App Router), Vanilla CSS, Lucide Icons.
- **Backend:** Next.js API Routes, Repository & Service Pattern.
- **Banco de Dados:** Supabase (PostgreSQL).
- **Notificações:** Evolution API (Integração WhatsApp).
- **Gráficos:** Recharts.

## 🚀 Como Executar o Projeto Localmente

1. **Clone o repositório:**
   ```bash
   git clone [url-do-repositorio]
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   Renomeie o arquivo `.env.example` para `.env` e preencha as suas credenciais do Supabase e Evolution API.

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. **Acesse:** `http://localhost:3000`

---

Desenvolvido por [Carlos (Carlinnn)](https://github.com/Carlinnn).
