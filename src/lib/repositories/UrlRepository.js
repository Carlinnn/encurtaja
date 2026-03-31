import { sql } from '../database.js';

export class UrlRepository {
  async findByShortCode(shortCode) {
    const [result] = await sql`
      SELECT * FROM urls WHERE short_code = ${shortCode} AND is_active = TRUE
    `;
    return result;
  }

  async findByOriginalUrl(originalUrl, userId) {
    const [result] = await sql`
      SELECT * FROM urls 
      WHERE original_url = ${originalUrl} 
      AND user_id = ${userId}
    `;
    return result;
  }

  async create(data) {
    const { originalUrl, shortCode, userId, expiresAt = null, title = null } = data;
    const [result] = await sql`
      INSERT INTO urls (original_url, short_code, user_id, expires_at, title)
      VALUES (${originalUrl}, ${shortCode}, ${userId}, ${expiresAt}, ${title})
      RETURNING *
    `;
    return result;
  }

  async listByUser(userId) {
    return await sql`
      SELECT * FROM urls 
      WHERE user_id = ${userId} 
      ORDER BY created_at DESC
    `;
  }

  async getStatsByUser(userId) {
    const [result] = await sql`
      SELECT 
        COUNT(*) as total_links,
        SUM(clicks) as total_clicks
      FROM urls 
      WHERE user_id = ${userId}
    `;
    return result;
  }

  async delete(id, userId) {
    await sql`
      DELETE FROM urls WHERE id = ${id} AND user_id = ${userId}
    `;
  }

  async deleteAllByUser(userId) {
    await sql`
      DELETE FROM urls WHERE user_id = ${userId}
    `;
  }

  async updateActiveStatus(id, userId, isActive) {
    await sql`
      UPDATE urls 
      SET is_active = ${isActive}, updated_at = NOW()
      WHERE id = ${id} AND user_id = ${userId}
    `;
  }

  async incrementClicks(urlId, shortCode) {
    // Incrementa na tabela urls
    await sql`
      UPDATE urls 
      SET clicks = clicks + 1, updated_at = NOW()
      WHERE short_code = ${shortCode}
    `;

    // Registra evento de clique histórico
    await sql`
      INSERT INTO click_events (url_id) VALUES (${urlId})
    `;
  }

  async getClicksByDayByUser(userId) {
    return await sql`
      SELECT 
        TO_CHAR(clicked_at, 'YYYY-MM-DD') as date,
        COUNT(*) as clicks
      FROM click_events ce
      JOIN urls u ON ce.url_id = u.id
      WHERE u.user_id = ${userId}
      AND clicked_at > NOW() - INTERVAL '30 days'
      GROUP BY date
      ORDER BY date ASC
    `;
  }
}
