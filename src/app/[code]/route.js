import { NextResponse } from 'next/server';
import { UrlService } from '@/services/UrlService';
import { NotificationService } from '@/services/NotificationService';

export async function GET(req, { params }) {
  try {
    const { code } = await params;
    
    if (!code) {
      return NextResponse.redirect(req.nextUrl.origin);
    }

    const service = new UrlService();
    const result = await service.getOriginalByCode(code);

    if (!result) {
      return NextResponse.redirect(new URL('/expired', req.url));
    }

    // --- Iniciar processamento de Notificação em background ---
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 
               req.headers.get('x-real-ip') || 
               '127.0.0.1';
    
    const notifier = new NotificationService();
    notifier.sendClickAlert(result, ip); // Agora roda em segundo plano para ser instantâneo
    // --------------------------------------------------------

    return NextResponse.redirect(result.original_url, { status: 302 });

  } catch (error) {
    console.error('[REDIRECT_GET_ERROR]', error);
    return NextResponse.json({ error: 'Erro ao processar redirecionamento.' }, { status: 500 });
  }
}
