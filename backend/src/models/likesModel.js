const db = require('./db');

class LikesModel {
  async create(user_id, post_id) {
    const sql = `
      INSERT INTO likes (user_id, post_id)
      VALUES (?, ?)
    `;
    
    try {
      const result = await db.run(sql, [user_id, post_id]);
      return result.changes > 0;
    } catch (error) {
      throw error;
    }
  }

  async delete(user_id, post_id) {
    const sql = 'DELETE FROM likes WHERE user_id = ? AND post_id = ?';
    try {
      const result = await db.run(sql, [user_id, post_id]);
      return result.changes > 0;
    } catch (error) {
      throw error;
    }
  }

  async exists(user_id, post_id) {
    const sql = 'SELECT 1 FROM likes WHERE user_id = ? AND post_id = ?';
    try {
      const like = await db.get(sql, [user_id, post_id]);
      return !!like;
    } catch (error) {
      throw error;
    }
  }

  async getCountByPostId(post_id) {
    const sql = 'SELECT COUNT(*) as count FROM likes WHERE post_id = ?';
    try {
      const result = await db.get(sql, [post_id]);
      return result.count;
    } catch (error) {
      throw error;
    }
  }

  async toggleLike(user_id, post_id) {
    try {
      const exists = await this.exists(user_id, post_id);
      
      if (exists) {
        await this.delete(user_id, post_id);
        return false; // removed like
      } else {
        await this.create(user_id, post_id);
        return true; // added like
      }
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new LikesModel();
