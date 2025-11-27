const bcrypt = require('bcrypt');

class AuthService {
  async hashPassword(password) {
    try {
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);
      return hashedPassword;
    } catch (error) {
      throw new Error('Erro ao fazer hash da senha');
    }
  }

  async comparePassword(password, hashedPassword) {
    try {
      const isMatch = await bcrypt.compare(password, hashedPassword);
      return isMatch;
    } catch (error) {
      throw new Error('Erro ao comparar senhas');
    }
  }

  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  validatePassword(password) {
    // Validação básica: pelo menos 6 caracteres
    return password && password.length >= 6;
  }

  validateRequiredFields(fields, data) {
    const missingFields = [];
    
    for (const field of fields) {
      if (!data[field] || (typeof data[field] === 'string' && data[field].trim() === '')) {
        missingFields.push(field);
      }
    }
    
    return missingFields;
  }
}

module.exports = new AuthService();
