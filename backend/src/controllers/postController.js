const postModel = require('../models/postModel');
const likesModel = require('../models/likesModel');
const authService = require('../services/authService');

class PostController {
  async createPost(req, res) {
    try {
      const { user_id, titulo, corpo } = req.body;

      // Validar campos obrigatórios
      const requiredFields = ['user_id', 'titulo', 'corpo'];
      const missingFields = authService.validateRequiredFields(requiredFields, req.body);
      
      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          error: `Campos obrigatórios ausentes: ${missingFields.join(', ')}`
        });
      }

      // Criar post no banco
      const postData = {
        user_id: parseInt(user_id),
        titulo: titulo.trim(),
        corpo: corpo.trim()
      };

      const postId = await postModel.create(postData);

      res.status(200).json({
        success: true,
        id: postId
      });

    } catch (error) {
      console.error('Erro ao criar post:', error);
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }

  async updatePost(req, res) {
    try {
      const { id, titulo, corpo } = req.body;

      // Validar campos obrigatórios
      const requiredFields = ['id', 'titulo', 'corpo'];
      const missingFields = authService.validateRequiredFields(requiredFields, req.body);
      
      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          error: `Campos obrigatórios ausentes: ${missingFields.join(', ')}`
        });
      }

      // Verificar se post existe
      const existingPost = await postModel.findById(id);
      if (!existingPost) {
        return res.status(500).json({
          success: false,
          error: 'Post não encontrado'
        });
      }

      // Atualizar post no banco
      const postData = {
        titulo: titulo.trim(),
        corpo: corpo.trim()
      };

      const updated = await postModel.update(id, postData);

      if (!updated) {
        return res.status(500).json({
          success: false,
          error: 'Erro ao atualizar post'
        });
      }

      res.status(200).json({
        success: true,
        id: parseInt(id)
      });

    } catch (error) {
      console.error('Erro ao atualizar post:', error);
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }

  async getPostById(req, res) {
    try {
      const { id, user_id } = req.query;
      
      if (!id) {
        return res.status(400).json({
          success: false,
          error: 'Parâmetro id é obrigatório'
        });
      }

      const post = await postModel.getPostWithUserAndLikes(id);
      
      if (!post) {
        return res.status(404).json({
          success: false,
          error: 'Post não encontrado'
        });
      }

      // Buscar contagem de likes
      const likes_count = await likesModel.getCountByPostId(id);
      
      // Verificar se usuário curtiu o post
      let liked_by_user = false;
      if (user_id) {
        liked_by_user = await likesModel.exists(parseInt(user_id), parseInt(id));
      }

      const response = {
        id: post.id,
        titulo: post.titulo,
        corpo: post.corpo,
        data_criacao: post.data_criacao,
        user: {
          id: post.user_id,
          nome: post.nome,
          avatar_url: post.avatar_url
        },
        likes_count,
        liked_by_user
      };

      res.status(200).json(response);

    } catch (error) {
      console.error('Erro ao buscar post:', error);
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }

  async getAllPosts(req, res) {
    try {
      const { user_id } = req.query;
      
      const posts = await postModel.getAll();
      
      if (posts.length === 0) {
        return res.status(404).json({
          success: false,
          error: 'Nenhum post encontrado'
        });
      }

      // Adicionar informações de likes para cada post
      const postsWithLikes = await Promise.all(
        posts.map(async (post) => {
          const likes_count = await likesModel.getCountByPostId(post.id);
          
          let liked_by_user = false;
          if (user_id) {
            liked_by_user = await likesModel.exists(parseInt(user_id), post.id);
          }

          return {
            id: post.id,
            titulo: post.titulo,
            corpo: post.corpo,
            data_criacao: post.data_criacao,
            user: {
              id: post.user_id,
              nome: post.nome,
              avatar_url: post.avatar_url
            },
            likes_count,
            liked_by_user
          };
        })
      );

      res.status(200).json(postsWithLikes);

    } catch (error) {
      console.error('Erro ao buscar posts:', error);
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }

  async getAllPostsByUserId(req, res) {
    try {
      const { user_id } = req.query;
      
      if (!user_id) {
        return res.status(400).json({
          success: false,
          error: 'Parâmetro user_id é obrigatório'
        });
      }

      const posts = await postModel.getByUserId(user_id);
      
      if (posts.length === 0) {
        return res.status(404).json({
          success: false,
          error: 'Nenhum post encontrado para este usuário'
        });
      }

      // Adicionar informações de likes para cada post
      const postsWithLikes = await Promise.all(
        posts.map(async (post) => {
          const likes_count = await likesModel.getCountByPostId(post.id);
          
          let liked_by_user = false;
          if (user_id) {
            liked_by_user = await likesModel.exists(parseInt(user_id), post.id);
          }

          return {
            id: post.id,
            titulo: post.titulo,
            corpo: post.corpo,
            data_criacao: post.data_criacao,
            user: {
              id: post.user_id,
              nome: post.nome,
              avatar_url: post.avatar_url
            },
            likes_count,
            liked_by_user
          };
        })
      );

      res.status(200).json(postsWithLikes);

    } catch (error) {
      console.error('Erro ao buscar posts do usuário:', error);
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }

  async deletePost(req, res) {
    try {
      const { id } = req.body;

      if (!id) {
        return res.status(400).json({
          success: false,
          error: 'Campo id é obrigatório'
        });
      }

      // Verificar se post existe
      const existingPost = await postModel.findById(id);
      if (!existingPost) {
        return res.status(404).json({
          success: false,
          error: 'Post não encontrado'
        });
      }

      const deleted = await postModel.delete(id);

      if (!deleted) {
        return res.status(500).json({
          success: false,
          error: 'Erro ao deletar post'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Post deletado com sucesso'
      });

    } catch (error) {
      console.error('Erro ao deletar post:', error);
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }

  async getPostByTitle(req, res) {
    try {
      const { title, user_id } = req.query;
      
      if (!title) {
        return res.status(400).json({
          success: false,
          error: 'Parâmetro title é obrigatório'
        });
      }

      const posts = await postModel.getByTitle(title, user_id);
      
      if (posts.length === 0) {
        return res.status(404).json({
          success: false,
          error: 'Nenhum post encontrado com este título'
        });
      }

      // Adicionar informações de likes para cada post
      const postsWithLikes = await Promise.all(
        posts.map(async (post) => {
          const likes_count = await likesModel.getCountByPostId(post.id);
          
          let liked_by_user = false;
          if (user_id) {
            liked_by_user = await likesModel.exists(parseInt(user_id), post.id);
          }

          return {
            id: post.id,
            titulo: post.titulo,
            corpo: post.corpo,
            data_criacao: post.data_criacao,
            user: {
              id: post.user_id,
              nome: post.nome,
              avatar_url: post.avatar_url
            },
            likes_count,
            liked_by_user
          };
        })
      );

      res.status(200).json(postsWithLikes);

    } catch (error) {
      console.error('Erro ao buscar posts por título:', error);
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }

  async updateLikes(req, res) {
    try {
      const { user_id, post_id } = req.body;

      // Validar campos obrigatórios
      const requiredFields = ['user_id', 'post_id'];
      const missingFields = authService.validateRequiredFields(requiredFields, req.body);
      
      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          error: `Campos obrigatórios ausentes: ${missingFields.join(', ')}`
        });
      }

      // Verificar se post existe
      const existingPost = await postModel.findById(post_id);
      if (!existingPost) {
        return res.status(500).json({
          success: false,
          error: 'Post não encontrado'
        });
      }

      // Toggle like
      const liked = await likesModel.toggleLike(parseInt(user_id), parseInt(post_id));

      res.status(200).json({
        success: true,
        liked
      });

    } catch (error) {
      console.error('Erro ao atualizar likes:', error);
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }
}

module.exports = new PostController();
