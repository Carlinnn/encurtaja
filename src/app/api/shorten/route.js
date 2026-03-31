import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { UrlService } from '@/services/UrlService';

const shortenSchema = z.object({
  url: z.string().url('A URL original é obrigatória e deve ser válida.'),
  customCode: z.string().min(3).max(15).regex(/^[a-zA-Z0-9_-]+$/, 'Código inválido.').optional(),
  title: z.string().max(50).optional(),
  expiresAt: z.string().datetime().optional().nullable(),
});

async function getAuthenticatedUser(req) {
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

export async function POST(req) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

    const body = await req.json();
    const result = shortenSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Dados inválidos.', details: result.error.errors?.[0]?.message }, 
        { status: 400 }
      );
    }

    const { url, customCode, title, expiresAt } = result.data;
    const service = new UrlService();
    
    const shortUrl = await service.shorten({
      originalUrl: url,
      customCode,
      userId: user.id,
      title,
      expiresAt
    });

    const origin = req.nextUrl.origin;
    const shortened = `${origin}/${shortUrl.short_code}`;

    return NextResponse.json({
      data: { ...shortUrl, shortened }
    }, { status: 201 });

  } catch (error) {
    if (error.message === 'Este código personalizado já está em uso.') {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }
    console.error('[SHORTEN_POST_ERROR]', error);
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 });
  }
}
