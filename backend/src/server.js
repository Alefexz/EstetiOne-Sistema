const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middlewares (Configurações de segurança e leitura de dados) ---
app.use(cors()); // Permite que o Frontend e a Landing Page conversem com o Backend
app.use(bodyParser.json()); // Permite ler JSON enviado pelo Mercado Pago

// --- Rotas ---

// 1. Rota de Teste (Para ver se está vivo)
app.get('/', (req, res) => {
    res.json({
        projeto: 'EstetiOne API',
        status: 'ONLINE 🚀',
        mensagem: 'O cérebro do sistema está funcionando!',
        timestamp: new Date()
    });
});

// 2. Rota do Webhook (Onde o Mercado Pago vai bater)
// Quando alguém pagar, o MP vai mandar os dados para cá
app.post('/webhook/mercadopago', (req, res) => {
    const { type, data } = req.body;
    
    console.log('🔔 Notificação recebida do Mercado Pago:', type);
    
    // Aqui vamos colocar a lógica de criar o usuário depois
    
    res.status(200).send('OK'); // Responde OK para o Mercado Pago não reenviar
});

// --- Iniciar Servidor ---
app.listen(PORT, () => {
    console.log(`\n🔥 Servidor EstetiOne rodando!`);
    console.log(`➜ Acesso local: http://localhost:${PORT}`);
    console.log(`➜ Aguardando pagamentos...\n`);
});