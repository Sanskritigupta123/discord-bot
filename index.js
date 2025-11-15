const {Client, Intents, GatewayIntentBits} = require('discord.js');
require("dotenv").config();
const client = new Client({intents: 
    [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]});

client.on('messageCreate', (message) => {
    if(message.author.bot) return;
    message.reply({
        content: "What's up !!!"
    }) 
});

client.on('interactionCreate', interaction => {
    interaction.reply('Pong!');
})

client.login(process.env.TOKEN);