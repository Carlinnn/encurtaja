import { UserRepository } from '../lib/repositories/UserRepository.js';

export class UserService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  async getUserSettings(userId) {
    const settings = await this.userRepository.getSettings(userId);
    if (!settings) {
      // Retornar defaults se não existir
      return { 
        user_id: userId, 
        whatsapp_number: '', 
        notifications_enabled: false 
      };
    }
    return settings;
  }

  async saveUserSettings(userId, data) {
    // Sanitização básica do número
    const whatsapp = data.whatsappNumber?.replace(/\D/g, '') || '';
    
    return await this.userRepository.updateSettings(userId, {
      ...data,
      whatsappNumber: whatsapp
    });
  }
}
