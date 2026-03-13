const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client();

const grupoOrigemID = '120363424212832223@g.us';  // ID do grupo de onde vem a mensagem
const grupoDestinoID = '120363426142775781@g.us'; // ID do grupo para onde vai a mensagem

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Bot conectado!');
});

client.on('message_create', async msg => {
    // Ignorar mensagens enviadas pelo próprio bot
    if (msg.fromMe) return;

    // Se a mensagem veio do grupo de origem, repassa
    if (msg.from === grupoOrigemID) {
        const chat = await client.getChatById(grupoDestinoID);
        await chat.sendMessage(`📢 ${msg._data.notifyName || 'Alguém'}: ${msg.body}`);
        console.log(`Repassado para ${grupoDestinoID}: ${msg.body}`);
    }
});

client.initialize();