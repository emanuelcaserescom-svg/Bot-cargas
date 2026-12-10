const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const client = new Client({ authStrategy: new LocalAuth(), puppeteer: { args: ['--no-sandbox'] } });
client.on('qr', qr => { qrcode.generate(qr, { small: true }); });
client.on('ready', () => { console.log('Bot listo!'); });
client.on('message', async msg => {
  const texto = msg.body.toLowerCase();
  if (texto.includes('cargar')) {
    msg.reply('Dale! Transferi a este alias: TU_ALIAS_ACA y mandame la foto del comprobante');
    return;
  }
  if (msg.hasMedia) {
    msg.reply('Ya lo recibi, estoy leyendo tu comprobante... Dame un segundo');
  }
});
client.initialize();
