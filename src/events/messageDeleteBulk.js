const { Events, EmbedBuilder } = require('discord.js');

module.exports = {
  name: Events.MessageBulkDelete,
  async execute(messages, channel) {
    if (!channel.guild) return;
    const logCh = channel.guild.channels.cache.find((c) => c.name.includes('message-logs') && c.isTextBased());
    if (!logCh) return;

    const embed = new EmbedBuilder()
      .setColor(0xe74c3c)
      .setTitle('🗑️ Bulk Messages Deleted')
      .addFields(
        { name: 'Channel', value: `${channel}`, inline: true },
        { name: 'Count', value: `${messages.size} message(s)`, inline: true }
      )
      .setTimestamp();

    await logCh.send({ embeds: [embed] }).catch(() => {});
  },
};
