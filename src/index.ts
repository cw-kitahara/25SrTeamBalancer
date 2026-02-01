import \dotenv/config\;
import { createClient } from \./client/createClient.js\;
import { registerInteractionHandler } from \./handlers/interaction.js\;

const client = createClient();
registerInteractionHandler(client);

client.login(process.env.DISCORD_TOKEN);
