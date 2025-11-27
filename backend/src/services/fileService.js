const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

class FileService {
  async saveBase64Image(base64String, uploadDir = 'src/uploads') {
    try {
      // Criar diretório se não existir
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      // Extrair dados da string base64
      const matches = base64String.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      if (!matches || matches.length !== 3) {
        throw new Error('Formato de base64 inválido');
      }

      const mimeType = matches[1];
      const base64Data = matches[2];

      // Determinar extensão do arquivo
      let extension = 'png'; // padrão
      if (mimeType.includes('jpeg') || mimeType.includes('jpg')) {
        extension = 'jpg';
      } else if (mimeType.includes('png')) {
        extension = 'png';
      } else if (mimeType.includes('gif')) {
        extension = 'gif';
      } else if (mimeType.includes('webp')) {
        extension = 'webp';
      }

      // Gerar nome único do arquivo
      const timestamp = Date.now();
      const randomHex = uuidv4().substring(0, 8);
      const filename = `${timestamp}_${randomHex}.${extension}`;
      
      const filePath = path.join(uploadDir, filename);

      // Converter base64 para buffer e salvar
      const buffer = Buffer.from(base64Data, 'base64');
      fs.writeFileSync(filePath, buffer);

      // Retornar URL relativa
      return `/uploads/${filename}`;
    } catch (error) {
      throw new Error(`Erro ao salvar imagem: ${error.message}`);
    }
  }

  deleteFile(filePath) {
    try {
      const fullPath = path.join('src', filePath);
      if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Erro ao deletar arquivo:', error.message);
      return false;
    }
  }

  validateBase64Image(base64String) {
    // Verificar se é uma string base64 válida para imagem
    const base64Regex = /^data:image\/(png|jpg|jpeg|gif|webp);base64,/;
    return base64Regex.test(base64String);
  }
}

module.exports = new FileService();
