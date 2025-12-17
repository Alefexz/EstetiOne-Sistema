const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const paymentRoutes = require('./routes/paymentRoutes'); // Importamos a rota nova
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// --- ROTAS ---
app.get('/', (req, res) => {
    res.json({ status: 'ONLINE', sistema: 'EstetiOne Backend' });
});

// Liga as rotas de pagamento
app.use('/api/pagamento', paymentRoutes);

// Rota do Webhook (Deixe vazia por enquanto)
app.post('/webhook/mercadopago', (req, res) => {
    console.log('🔔 Webhook recebido');
    res.status(200).send('OK');
});

app.listen(PORT, () => {
    console.log(`🔥 Servidor rodando na porta ${PORT}`);
});