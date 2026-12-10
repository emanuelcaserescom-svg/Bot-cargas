const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
  }
});

client.on('qr', (qr) => {
  console.log('QR RECIBIDO, escanealo:');
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log('Cliente listo!');
});

client.on('message', async (msg) => {
  console.log('Mensaje:', msg.body);
  if (msg.body.toLowerCase() === 'hola') {
    msg.reply('Hola! Bot de cargas activo.');
  }
});

client.initialize();
