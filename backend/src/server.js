const app = require('./app');
const db = require('./models/db');

const PORT = 3000;

async function startServer() {
  try {
    // Conectar ao banco de dados
    await db.connect();
    
    // Iniciar servidor
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('Erro ao iniciar servidor:', error);
    process.exit(1);
  }
}

// Tratamento de sinais para encerramento graceful
process.on('SIGINT', () => {
  console.log('\nEncerrando servidor...');
  db.close();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\nEncerrando servidor...');
  db.close();
  process.exit(0);
});

startServer();
