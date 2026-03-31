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

export async function GET(req) {
  const user = await getAuthenticatedUser(req);
  if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

  const service = new UrlService();
  const links = await service.listUserLinks(user.id);
  const stats = await service.getUserDashboardStats(user.id);

  return NextResponse.json({ links, stats });
}

export async function DELETE(req) {
  const user = await getAuthenticatedUser(req);
  if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

  const service = new UrlService();
  await service.deleteAllUserLinks(user.id);

  return NextResponse.json({ success: true });
}
