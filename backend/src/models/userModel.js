const db = require('./db');

class UserModel {
  async create(userData) {
    const { nome, sobrenome, email, senha, biografia, avatar_url } = userData;
    const data_registro = new Date().toISOString();
    
    const sql = `
      INSERT INTO user (nome, sobrenome, email, senha, biografia, avatar_url, data_registro)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    
    const params = [nome, sobrenome, email, senha, biografia || null, avatar_url || null, data_registro];
    
    try {
      const result = await db.run(sql, params);
      return result.id;
    } catch (error) {
      throw error;
    }
  }

  async findByEmail(email) {
    const sql = 'SELECT * FROM user WHERE email = ?';
    try {
      const user = await db.get(sql, [email]);
      return user;
    } catch (error) {
      throw error;
    }
  }

  async findById(id) {
    const sql = 'SELECT * FROM user WHERE id = ?';
    try {
      const user = await db.get(sql, [id]);
      return user;
    } catch (error) {
      throw error;
    }
  }

  async getAll() {
    const sql = 'SELECT id, nome, sobrenome, email, biografia, avatar_url, data_registro FROM user ORDER BY data_registro DESC';
    try {
      const users = await db.all(sql);
      return users;
    } catch (error) {
      throw error;
    }
  }

  async update(id, userData) {
    const { nome, sobrenome, email, biografia, avatar_url } = userData;
    const sql = `
      UPDATE user 
      SET nome = ?, sobrenome = ?, email = ?, biografia = ?, avatar_url = ?
      WHERE id = ?
    `;
    
    const params = [nome, sobrenome, email, biografia || null, avatar_url || null, id];
    
    try {
      const result = await db.run(sql, params);
      return result.changes > 0;
    } catch (error) {
      throw error;
    }
  }

  async delete(id) {
    const sql = 'DELETE FROM user WHERE id = ?';
    try {
      const result = await db.run(sql, [id]);
      return result.changes > 0;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new UserModel();
