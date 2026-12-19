const { Events, EmbedBuilder } = require('discord.js');

module.exports = {
  name: Events.GuildBanRemove,
  async execute(ban) {
    const logCh = ban.guild.channels.cache.find((c) => c.name.includes('mod-logs') && c.isTextBased());
    if (!logCh) return;

    const embed = new EmbedBuilder()
      .setColor(0x2ecc71)
      .setTitle('🔓 Member Unbanned')
      .addFields({ name: 'User', value: `${ban.user.tag} (${ban.user.id})`, inline: true })
      .setTimestamp();

    await logCh.send({ embeds: [embed] }).catch(() => {});
  },
};
