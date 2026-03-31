import { UserRepository } from '../lib/repositories/UserRepository.js';

export class NotificationService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  async sendClickAlert(urlData, visitorIp) {
    const apiUrl = process.env.EVOLUTION_API_URL;
    const apiKey = process.env.EVOLUTION_API_KEY;
    const instance = process.env.EVOLUTION_INSTANCE;

    // Normalizar IP
    const ip = visitorIp === '::1' || visitorIp === '127.0.0.1' ? '1.1.1.1' : visitorIp;

    if (!apiUrl || !urlData.user_id) return;

    try {
      const settings = await this.userRepository.getSettings(urlData.user_id);
      
      if (!settings || !settings.notifications_enabled || !settings.whatsapp_number) {
        return;
      }

      // Geolocalização
      const geoRes = await fetch(`http://ip-api.com/json/${ip}?fields=status,message,country,regionName,city,as`);
      const geo = await geoRes.json();
      
      const location = geo.status === 'success' 
        ? `${geo.city}, ${geo.regionName} - ${geo.country}` 
        : 'Localização Indisponível';

      const message = `🚀 *Novo Clique Detectado!* 🚀\n\n` +
        `*Link:* encurtaja.me/${urlData.short_code}\n` +
        `*Título:* ${urlData.title || 'Sem título'}\n` +
        `*Destino:* ${urlData.original_url}\n\n` +
        `📍 *Detalhes do Visitante:*\n` +
        `• *IP:* ${ip}\n` +
        `• *Local:* ${location}\n` +
        `• *Org:* ${geo.as || 'N/A'}\n\n` +
        `📅 *Data/Hora:* ${new Date().toLocaleString('pt-BR')}\n\n` +
        `_Enviado por EncurtaJá_`;

      await fetch(`${apiUrl}/message/sendText/${instance}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': apiKey
        },
        body: JSON.stringify({
          number: settings.whatsapp_number,
          text: message,
          content: message,
          options: {
            delay: 1200,
            presence: 'composing'
          }
        })
      });

    } catch (err) {
      // Falha silenciosa em produção
    }
  }
}
