const { Client, Collection } = require("discord.js");
require("dotenv").config({ quiet: true });


const client = new Client({ intents: 53608447 }); // raw intents bitfield

client.slashCommands = new Collection();
client.interactions = new Collection();

require("./handlers/eventHandler").loadEvents(client);

client.login(process.env.TOKEN);