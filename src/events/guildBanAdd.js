const { Events, EmbedBuilder } = require('discord.js');

module.exports = {
  name: Events.GuildBanAdd,
  async execute(ban) {
    const logCh = ban.guild.channels.cache.find((c) => c.name.includes('mod-logs') && c.isTextBased());
    if (!logCh) return;

    const embed = new EmbedBuilder()
      .setColor(0xe74c3c)
      .setTitle('🔨 Member Banned')
      .addFields(
        { name: 'User', value: `${ban.user.tag} (${ban.user.id})`, inline: true },
        { name: 'Reason', value: ban.reason || 'No reason provided', inline: true }
      )
      .setTimestamp();

    await logCh.send({ embeds: [embed] }).catch(() => {});
  },
};
