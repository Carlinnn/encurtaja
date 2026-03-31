import { nanoid } from 'nanoid';
import { UrlRepository } from '../lib/repositories/UrlRepository.js';

export class UrlService {
  constructor() {
    this.urlRepository = new UrlRepository();
  }

  async shorten(data) {
    const { originalUrl, customCode = null, userId, expiresAt = null, title = null } = data;
    
    if (customCode) {
      const conflict = await this.urlRepository.findByShortCode(customCode);
      if (conflict) {
        throw new Error('Este código personalizado já está em uso.');
      }
    }

    if (!customCode) {
      const existing = await this.urlRepository.findByOriginalUrl(originalUrl, userId);
      if (existing) {
        return existing;
      }
    }

    const shortCode = customCode || nanoid(6);

    return await this.urlRepository.create({
      originalUrl,
      shortCode,
      userId,
      expiresAt,
      title
    });
  }

  async listUserLinks(userId) {
    return await this.urlRepository.listByUser(userId);
  }

  async deleteLink(id, userId) {
    return await this.urlRepository.delete(id, userId);
  }

  async getUserDashboardStats(userId) {
    return await this.urlRepository.getStatsByUser(userId);
  }

  async deleteAllUserLinks(userId) {
    return await this.urlRepository.deleteAllByUser(userId);
  }

  async updateLinkStatus(id, userId, isActive) {
    return await this.urlRepository.updateActiveStatus(id, userId, isActive);
  }

  async getClicksHistoryByUser(userId) {
    return await this.urlRepository.getClicksByDayByUser(userId);
  }

  async getOriginalByCode(shortCode) {
    const urlData = await this.urlRepository.findByShortCode(shortCode);
    
    if (!urlData) return null;

    // Verificar expiração
    if (urlData.expires_at && new Date(urlData.expires_at) < new Date()) {
      return null;
    }

    await this.urlRepository.incrementClicks(urlData.id, shortCode);
    return urlData;
  }
}
