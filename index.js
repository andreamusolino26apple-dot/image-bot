const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');

const TELEGRAM_TOKEN = '8751730779:AAHZeBeujjUte4IxjrOhAFTQ_tdnECznSrU';
const HF_TOKEN = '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';

const bot = new TelegramBot(TELEGRAM_TOKEN, { polling: true });

console.log('✅ Bot immagini avviato!');

bot.on('message', async (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;
    if (!text) return;

    await bot.sendMessage(chatId, '🎨 Sto generando l\'immagine...');

    try {
        const response = await axios.post(
            'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2-1',
            { inputs: text },
            {
                headers: { Authorization: `Bearer ${HF_TOKEN}` },
                responseType: 'arraybuffer'
            }
        );
        await bot.sendPhoto(chatId, Buffer.from(response.data));
    } catch (e) {
        await bot.sendMessage(chatId, 'Errore: ' + e.message);
    }
});
