const { Client, GatewayIntentBits } = require('discord.js');
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

client.once('ready', () => {
    console.log('Bot Online!');
});

client.on('messageCreate', message => {
    if (message.content === '!ping') {
        message.channel.send('Pong! 🏓');
    }
});

client.login('MTQ2MjQ2ODc5MTI3MDI0NDM1Mg.GyYWDi.4-zPPOCWt8J7JuY6SDMLJi2hkeSyKSHZfbpG-s');
