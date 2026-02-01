import \dotenv/config\;
import { REST, Routes } from \discord.js\;
import { pingCommand } from \../src/commands/ping.js\;

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.DISCORD_CLIENT_ID;
const guildId = process.env.DISCORD_GUILD_ID;

if (!token || !clientId || !guildId) {
 throw new Error(\DISCORD_TOKEN DISCORD_CLIENT_ID DISCORD_GUILD_ID are required.\);
}

const rest = new REST({ version: \10\ }).setToken(token);

const commands = [pingCommand.toJSON()];

await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: commands });
console.log(\Registered guild commands.\);
