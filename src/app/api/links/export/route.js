import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import { UrlService } from '@/services/UrlService';

async function getAuthenticatedUser(req) {
  let response = NextResponse.next({
    request: { headers: req.headers },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        get(name) { return req.cookies.get(name)?.value; },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export async function GET(req) {
  const user = await getAuthenticatedUser(req);
  if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

  const service = new UrlService();
  const links = await service.listUserLinks(user.id);

  // No Brasil, Excel espera ";" em vez de ","
  const headers = ['Título', 'Link Curto', 'Link Original', 'Cliques', 'Criado em', 'Expira em', 'Status'];
  const rows = links.map(link => [
    link.title || 'Sem título',
    `${process.env.NEXT_PUBLIC_APP_URL || 'encurtaja.me'}/${link.short_code}`,
    link.original_url,
    link.clicks,
    new Date(link.created_at).toLocaleDateString('pt-BR'),
    link.expires_at ? new Date(link.expires_at).toLocaleDateString('pt-BR') : 'Nunca',
    link.is_active ? 'Ativo' : 'Pausado'
  ]);

  // UTF-8 BOM para o Excel abrir com acentuação correta no Windows
  const BOM = '\uFEFF';
  const csvContent = BOM + [
    headers.join(';'),
    ...rows.map(row => row.map(val => `"${String(val).replace(/"/g, '""')}"`).join(';'))
  ].join('\n');

  return new NextResponse(csvContent, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="encurtaja_relatorio_${new Date().toISOString().split('T')[0]}.csv"`
    }
  });
}
