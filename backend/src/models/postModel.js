const db = require('./db');

class PostModel {
  async create(postData) {
    const { titulo, corpo, user_id } = postData;
    const data_criacao = new Date().toISOString();
    
    const sql = `
      INSERT INTO post (titulo, corpo, data_criacao, user_id)
      VALUES (?, ?, ?, ?)
    `;
    
    const params = [titulo, corpo, data_criacao, user_id];
    
    try {
      const result = await db.run(sql, params);
      return result.id;
    } catch (error) {
      throw error;
    }
  }

  async findById(id) {
    const sql = 'SELECT * FROM post WHERE id = ?';
    try {
      const post = await db.get(sql, [id]);
      return post;
    } catch (error) {
      throw error;
    }
  }

  async getAll() {
    const sql = `
      SELECT p.*, u.nome, u.avatar_url
      FROM post p
      JOIN user u ON p.user_id = u.id
      ORDER BY p.data_criacao DESC
    `;
    try {
      const posts = await db.all(sql);
      return posts;
    } catch (error) {
      throw error;
    }
  }

  async getByUserId(user_id) {
    const sql = `
      SELECT p.*, u.nome, u.avatar_url
      FROM post p
      JOIN user u ON p.user_id = u.id
      WHERE p.user_id = ?
      ORDER BY p.data_criacao DESC
    `;
    try {
      const posts = await db.all(sql, [user_id]);
      return posts;
    } catch (error) {
      throw error;
    }
  }

  async getByTitle(title, user_id = null) {
    let sql = `
      SELECT p.*, u.nome, u.avatar_url
      FROM post p
      JOIN user u ON p.user_id = u.id
      WHERE p.titulo LIKE ?
      ORDER BY p.data_criacao DESC
    `;
    
    const params = [`%${title}%`];
    
    try {
      const posts = await db.all(sql, params);
      return posts;
    } catch (error) {
      throw error;
    }
  }

  async update(id, postData) {
    const { titulo, corpo } = postData;
    const sql = `
      UPDATE post 
      SET titulo = ?, corpo = ?
      WHERE id = ?
    `;
    
    const params = [titulo, corpo, id];
    
    try {
      const result = await db.run(sql, params);
      return result.changes > 0;
    } catch (error) {
      throw error;
    }
  }

  async delete(id) {
    const sql = 'DELETE FROM post WHERE id = ?';
    try {
      const result = await db.run(sql, [id]);
      return result.changes > 0;
    } catch (error) {
      throw error;
    }
  }

  async getPostWithUserAndLikes(postId, userId = null) {
    const sql = `
      SELECT p.*, u.nome, u.avatar_url
      FROM post p
      JOIN user u ON p.user_id = u.id
      WHERE p.id = ?
    `;
    
    try {
      const post = await db.get(sql, [postId]);
      return post;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new PostModel();
