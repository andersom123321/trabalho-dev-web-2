const userModel = require('../models/userModel');
const authService = require('../services/authService');
const fileService = require('../services/fileService');

class UserController {
  async createUser(req, res) {
    try {
      const { nome, sobrenome, email, senha, biografia, avatar_base64 } = req.body;

      // Validar campos obrigatórios
      const requiredFields = ['nome', 'sobrenome', 'email', 'senha'];
      const missingFields = authService.validateRequiredFields(requiredFields, req.body);
      
      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          error: `Campos obrigatórios ausentes: ${missingFields.join(', ')}`
        });
      }

      // Validar formato do email
      if (!authService.validateEmail(email)) {
        return res.status(400).json({
          success: false,
          error: 'Formato de email inválido'
        });
      }

      // Validar senha
      if (!authService.validatePassword(senha)) {
        return res.status(400).json({
          success: false,
          error: 'Senha deve ter pelo menos 6 caracteres'
        });
      }

      // Verificar se email já existe
      const existingUser = await userModel.findByEmail(email);
      if (existingUser) {
        return res.status(400).json({
          success: false,
          error: 'Email já está em uso'
        });
      }

      // Fazer hash da senha
      const hashedPassword = await authService.hashPassword(senha);

      // Processar avatar se fornecido
      let avatar_url = null;
      if (avatar_base64) {
        if (!fileService.validateBase64Image(avatar_base64)) {
          return res.status(400).json({
            success: false,
            error: 'Formato de imagem inválido. Use base64 com prefixo data:image/'
          });
        }
        
        try {
          avatar_url = await fileService.saveBase64Image(avatar_base64);
        } catch (error) {
          return res.status(500).json({
            success: false,
            error: 'Erro ao processar imagem do avatar'
          });
        }
      }

      // Criar usuário no banco
      const userData = {
        nome: nome.trim(),
        sobrenome: sobrenome.trim(),
        email: email.trim().toLowerCase(),
        senha: hashedPassword,
        biografia: biografia ? biografia.trim() : null,
        avatar_url
      };

      const userId = await userModel.create(userData);

      res.status(201).json({
        success: true,
        id: userId
      });

    } catch (error) {
      console.error('Erro ao criar usuário:', error);
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }

  async getUserById(req, res) {
    try {
      const { id } = req.params;
      const user = await userModel.findById(id);
      
      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'Usuário não encontrado'
        });
      }

      // Remover senha da resposta
      const { senha, ...userWithoutPassword } = user;
      
      res.status(200).json({
        success: true,
        user: userWithoutPassword
      });

    } catch (error) {
      console.error('Erro ao buscar usuário:', error);
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }

  async getAllUsers(req, res) {
    try {
      const users = await userModel.getAll();
      
      res.status(200).json({
        success: true,
        users
      });

    } catch (error) {
      console.error('Erro ao buscar usuários:', error);
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }

  async updateUser(req, res) {
    try {
      const { id, nome, sobrenome, email, biografia, avatar_base64 } = req.body;

      // Validar campos obrigatórios
      const requiredFields = ['id', 'nome', 'sobrenome', 'email'];
      const missingFields = authService.validateRequiredFields(requiredFields, req.body);
      
      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          error: `Campos obrigatórios ausentes: ${missingFields.join(', ')}`
        });
      }

      // Validar formato do email
      if (!authService.validateEmail(email)) {
        return res.status(400).json({
          success: false,
          error: 'Formato de email inválido'
        });
      }

      // Verificar se usuário existe
      const existingUser = await userModel.findById(id);
      if (!existingUser) {
        return res.status(500).json({
          success: false,
          error: 'Usuário não encontrado'
        });
      }

      // Verificar se email já existe em outro usuário
      const userWithEmail = await userModel.findByEmail(email);
      if (userWithEmail && userWithEmail.id !== parseInt(id)) {
        return res.status(400).json({
          success: false,
          error: 'Email já está em uso por outro usuário'
        });
      }

      // Processar avatar se fornecido
      let avatar_url = existingUser.avatar_url; // manter o atual
      if (avatar_base64) {
        if (!fileService.validateBase64Image(avatar_base64)) {
          return res.status(400).json({
            success: false,
            error: 'Formato de imagem inválido. Use base64 com prefixo data:image/'
          });
        }
        
        try {
          // Deletar avatar antigo se existir
          if (existingUser.avatar_url) {
            fileService.deleteFile(existingUser.avatar_url);
          }
          
          avatar_url = await fileService.saveBase64Image(avatar_base64);
        } catch (error) {
          return res.status(500).json({
            success: false,
            error: 'Erro ao processar imagem do avatar'
          });
        }
      }

      // Atualizar usuário no banco
      const userData = {
        nome: nome.trim(),
        sobrenome: sobrenome.trim(),
        email: email.trim().toLowerCase(),
        biografia: biografia ? biografia.trim() : null,
        avatar_url
      };

      const updated = await userModel.update(id, userData);

      if (!updated) {
        return res.status(500).json({
          success: false,
          error: 'Erro ao atualizar usuário'
        });
      }

      res.status(200).json({
        success: true,
        id: parseInt(id)
      });

    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }

  async getUserById(req, res) {
    try {
      const { id } = req.query;
      
      if (!id) {
        return res.status(400).json({
          success: false,
          error: 'Parâmetro id é obrigatório'
        });
      }

      const user = await userModel.findById(id);
      
      if (!user) {
        return res.status(500).json({
          success: false,
          error: 'Usuário não encontrado'
        });
      }

      // Remover senha da resposta
      const { senha, ...userWithoutPassword } = user;
      
      res.status(200).json(userWithoutPassword);

    } catch (error) {
      console.error('Erro ao buscar usuário:', error);
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }

  async validateCredentials(req, res) {
    try {
      const { email, senha } = req.body;

      // Validar campos obrigatórios
      const requiredFields = ['email', 'senha'];
      const missingFields = authService.validateRequiredFields(requiredFields, req.body);
      
      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          error: `Campos obrigatórios ausentes: ${missingFields.join(', ')}`
        });
      }

      // Buscar usuário por email
      const user = await userModel.findByEmail(email.trim().toLowerCase());
      
      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'Usuário não encontrado ou credenciais inválidas'
        });
      }

      // Comparar senha
      const isPasswordValid = await authService.comparePassword(senha, user.senha);
      
      if (!isPasswordValid) {
        return res.status(404).json({
          success: false,
          error: 'Usuário não encontrado ou credenciais inválidas'
        });
      }

      res.status(200).json({
        success: true,
        id: user.id
      });

    } catch (error) {
      console.error('Erro ao validar credenciais:', error);
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }
}

module.exports = new UserController();
