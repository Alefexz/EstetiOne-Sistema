const { MercadoPagoConfig, Preference } = require('mercadopago');
require('dotenv').config();

// Configura o Mercado Pago (vai pegar o token do .env depois)
const client = new MercadoPagoConfig({ accessToken: process.env.MP_ACCESS_TOKEN });

const paymentController = {
    // Essa função gera o link de pagamento
    async createPreference(req, res) {
        try {
            const { title, price, quantity } = req.body;

            // Cria o objeto de venda pro Mercado Pago
            const body = {
                items: [
                    {
                        title: title || 'Plano EstetiOne PRO',
                        unit_price: Number(price) || 29.90,
                        quantity: Number(quantity) || 1,
                        currency_id: 'BRL',
                    },
                ],
                back_urls: {
                    success: 'https://seusite.com/sucesso',
                    failure: 'https://seusite.com/erro',
                    pending: 'https://seusite.com/pendente',
                },
                auto_return: 'approved',
                notification_url: 'https://seu-servidor.com/webhook/mercadopago', 
            };

            const preference = new Preference(client);
            const result = await preference.create({ body });

            // Devolve o link de pagamento
            res.json({
                id: result.id,
                link_pagamento: result.init_point
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Erro ao criar pagamento' });
        }
    }
};

module.exports = paymentController;