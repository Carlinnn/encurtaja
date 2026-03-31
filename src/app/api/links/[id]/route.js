import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import { UrlService } from '@/services/UrlService';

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

export async function DELETE(req, { params }) {
  const { id } = await params;
  const user = await getAuthenticatedUser(req);
  if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

  const service = new UrlService();
  await service.deleteLink(id, user.id);
  return NextResponse.json({ success: true });
}

export async function PATCH(req, { params }) {
  const { id } = await params;
  const user = await getAuthenticatedUser(req);
  if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

  const { isActive } = await req.json();
  const service = new UrlService();
  await service.updateLinkStatus(id, user.id, isActive);
  
  return NextResponse.json({ success: true });
}
