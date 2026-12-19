const { Events, EmbedBuilder } = require('discord.js');

module.exports = {
  name: Events.ChannelCreate,
  async execute(channel) {
    if (!channel.guild) return;
    const logCh = channel.guild.channels.cache.find((c) => c.name.includes('security-logs') && c.isTextBased());
    if (!logCh) return;

    const embed = new EmbedBuilder()
      .setColor(0x2ecc71)
      .setTitle('🛡️ Channel Created')
      .addFields(
        { name: 'Channel', value: `${channel.name} (${channel.id})`, inline: true },
        { name: 'Type', value: `${channel.type}`, inline: true }
      )
      .setTimestamp();

    await logCh.send({ embeds: [embed] }).catch(() => {});
  },
};
