const { Events, EmbedBuilder } = require('discord.js');

module.exports = {
  name: Events.MessageDelete,
  async execute(message) {
    if (!message.guild || message.author?.bot) return;

    const logCh = message.guild.channels.cache.find((c) => c.name.includes('message-logs') && c.isTextBased());
    if (!logCh) return;

    const embed = new EmbedBuilder()
      .setColor(0xe67e22)
      .setTitle('✏️ Message Deleted')
      .addFields(
        { name: 'Author', value: message.author ? `${message.author.tag} (${message.author.id})` : 'Unknown', inline: true },
        { name: 'Channel', value: `${message.channel}`, inline: true },
        { name: 'Attachments', value: `${message.attachments?.size ?? 0}`, inline: true },
        { name: 'Content', value: message.content ? message.content.slice(0, 1000) : '*[No text content or uncached]*' }
      )
      .setTimestamp();

    await logCh.send({ embeds: [embed] }).catch(() => {});
  },
};
