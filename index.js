import { Client, GatewayIntentBits, Collection, Partials, REST, Routes, ActivityType } from 'discord.js';
import { readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import settings from './settings/settings.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Channel, Partials.Message],
});

client.commands = new Collection();
client.cooldowns = new Collection();
client.settings = settings;

const commandFiles = readdirSync(join(__dirname, 'commands')).filter((f) =>
  f.endsWith('.js')
);

for (const file of commandFiles) {
  const command = await import(`./commands/${file}`);
  const mod = command.default;

  if (mod?.data && mod?.execute) {
    client.commands.set(mod.data.name, mod);
  }

  if (mod?.events) {
    for (const event of mod.events) {
      if (event.once) {
        client.once(event.name, (...args) => event.execute(...args, client));
      } else {
        client.on(event.name, (...args) => event.execute(...args, client));
      }
    }
  }
}

const rest = new REST().setToken(settings.token);
const commandData = [...client.commands.values()].map((c) => c.data.toJSON());

try {
  console.log(`Mendaftarkan ${commandData.length} slash commands...`);
  await rest.put(
    Routes.applicationGuildCommands(settings.clientId, settings.guildId),
    { body: commandData }
  );
  console.log('Slash commands berhasil didaftarkan.');
} catch (err) {
  console.error('Gagal mendaftarkan slash commands:', err);
}

client.once('ready', () => {
  client.user.setPresence({
    activities: [
      {
        name: settings.activity.name,
        type: ActivityType[settings.activity.type],
      },
    ],
    status: settings.activity.status,
  });
  console.log(`Bot online sebagai ${client.user.tag}`);
});

client.on('interactionCreate', async (interaction) => {
  if (interaction.isChatInputCommand()) {
    const command = client.commands.get(interaction.commandName);
    if (!command) return;

    const cooldowns = client.cooldowns;
    if (!cooldowns.has(command.data.name)) {
      cooldowns.set(command.data.name, new Map());
    }

    const now = Date.now();
    const timestamps = cooldowns.get(command.data.name);
    const cooldownAmount =
      settings.cooldowns.commands[command.data.name] ||
      settings.cooldowns.default;

    if (timestamps.has(interaction.user.id)) {
      const expiration = timestamps.get(interaction.user.id) + cooldownAmount;
      if (now < expiration) {
        const timeLeft = ((expiration - now) / 1000).toFixed(1);
        return interaction.reply({
          content: `Tunggu ${timeLeft} detik sebelum menggunakan perintah ini lagi.`,
          ephemeral: true,
        });
      }
    }

    timestamps.set(interaction.user.id, now);
    setTimeout(() => timestamps.delete(interaction.user.id), cooldownAmount);

    try {
      await command.execute(interaction, client);
    } catch (err) {
      console.error(`Error pada command ${interaction.commandName}:`, err);
      const msg = {
        content: 'Terjadi kesalahan saat menjalankan perintah ini.',
        ephemeral: true,
      };
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(msg);
      } else {
        await interaction.reply(msg);
      }
    }
    return;
  }

  if (interaction.isButton()) {
    const [commandName] = interaction.customId.split(':');
    const command = client.commands.get(commandName);
    if (command && typeof command.handleButton === 'function') {
      try {
        await command.handleButton(interaction, client);
      } catch (err) {
        console.error(`Error pada button handler ${commandName}:`, err);
      }
    }
    return;
  }

  if (interaction.isStringSelectMenu()) {
    const [commandName] = interaction.customId.split(':');
    const command = client.commands.get(commandName);
    if (command && typeof command.handleSelect === 'function') {
      try {
        await command.handleSelect(interaction, client);
      } catch (err) {
        console.error(`Error pada select handler ${commandName}:`, err);
      }
    }
    return;
  }

  if (interaction.isModalSubmit()) {
    const [commandName] = interaction.customId.split(':');
    const command = client.commands.get(commandName);
    if (command && typeof command.handleModal === 'function') {
      try {
        await command.handleModal(interaction, client);
      } catch (err) {
        console.error(`Error pada modal handler ${commandName}:`, err);
      }
    }
    return;
  }
});

client.login(settings.token).catch((err) => {
  console.error('Gagal login:', err.message);
  process.exit(1);
});
