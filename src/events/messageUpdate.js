const { Events, EmbedBuilder } = require('discord.js');

module.exports = {
  name: Events.MessageUpdate,
  async execute(oldMessage, newMessage) {
    if (!newMessage.guild || newMessage.author?.bot) return;
    if (oldMessage.content === newMessage.content) return;

    const logCh = newMessage.guild.channels.cache.find((c) => c.name.includes('message-logs') && c.isTextBased());
    if (!logCh) return;

    const embed = new EmbedBuilder()
      .setColor(0xf1c40f)
      .setTitle('✏️ Message Edited')
      .setDescription(`**Author:** ${newMessage.author?.tag ?? 'Unknown'} | **Channel:** ${newMessage.channel}\n[Jump to Message](${newMessage.url})`)
      .addFields(
        { name: 'Before', value: oldMessage.content ? oldMessage.content.slice(0, 1000) : '*[Uncached]*' },
        { name: 'After', value: newMessage.content ? newMessage.content.slice(0, 1000) : '*[Empty]*' }
      )
      .setTimestamp();

    await logCh.send({ embeds: [embed] }).catch(() => {});
  },
};
