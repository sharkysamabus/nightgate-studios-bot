const { Events, EmbedBuilder } = require('discord.js');

module.exports = {
  name: Events.ChannelDelete,
  async execute(channel) {
    if (!channel.guild) return;
    const logCh = channel.guild.channels.cache.find((c) => c.name.includes('security-logs') && c.isTextBased());
    if (!logCh) return;

    const embed = new EmbedBuilder()
      .setColor(0xe74c3c)
      .setTitle('🛡️ Channel Deleted')
      .addFields(
        { name: 'Channel', value: `${channel.name} (${channel.id})`, inline: true },
        { name: 'Type', value: `${channel.type}`, inline: true }
      )
      .setTimestamp();

    await logCh.send({ embeds: [embed] }).catch(() => {});
  },
};
