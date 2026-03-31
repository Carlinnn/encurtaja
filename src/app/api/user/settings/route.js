import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import { UserService } from '@/services/UserService';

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

  const service = new UserService();
  const settings = await service.getUserSettings(user.id);

  return NextResponse.json({ settings });
}

export async function PATCH(req) {
  const user = await getAuthenticatedUser(req);
  if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

  const body = await req.json();
  const service = new UserService();
  
  const updated = await service.saveUserSettings(user.id, {
    whatsappNumber: body.whatsappNumber,
    notificationsEnabled: body.notificationsEnabled
  });

  return NextResponse.json({ success: true, settings: updated });
}
