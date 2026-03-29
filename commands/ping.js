import { SlashCommandBuilder, Events } from 'discord.js';
import Embed from '../utils/embed.js';

export default {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Cek latensi bot'),

  async execute(interaction, client) {
    const sent = await interaction.reply({
      content: 'Mengukur latensi...',
      fetchReply: true,
    });

    const roundtrip = sent.createdTimestamp - interaction.createdTimestamp;

    const embed = Embed.info('Pong', null);
    embed.addFields(
      { name: 'Roundtrip', value: `${roundtrip}ms`, inline: true },
      { name: 'WebSocket', value: `${client.ws.ping}ms`, inline: true }
    );

    await interaction.editReply({ content: null, embeds: [embed] });
  },

  events: [
    {
      name: Events.ClientReady,
      once: true,
      execute(client) {
        console.log(`Bot aktif sebagai ${client.user.tag}`);
        console.log(`Terhubung ke ${client.guilds.cache.size} server`);
      },
    },
  ],
};
