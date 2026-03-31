import { sql } from '../database.js';

export class UserRepository {
  async getSettings(userId) {
    const [result] = await sql`
      SELECT * FROM user_settings WHERE user_id = ${userId}
    `;
    return result;
  }

  async updateSettings(userId, data) {
    const { whatsappNumber, notificationsEnabled } = data;
    const [result] = await sql`
      INSERT INTO user_settings (user_id, whatsapp_number, notifications_enabled, updated_at)
      VALUES (${userId}, ${whatsappNumber}, ${notificationsEnabled}, NOW())
      ON CONFLICT (user_id) DO UPDATE SET
        whatsapp_number = EXCLUDED.whatsapp_number,
        notifications_enabled = EXCLUDED.notifications_enabled,
        updated_at = NOW()
      RETURNING *
    `;
    return result;
  }
}
