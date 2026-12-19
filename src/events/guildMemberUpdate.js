const { Events, EmbedBuilder } = require('discord.js');

module.exports = {
  name: Events.GuildMemberUpdate,
  async execute(oldMember, newMember) {
    const added = newMember.roles.cache.filter((r) => !oldMember.roles.cache.has(r.id));
    const removed = oldMember.roles.cache.filter((r) => !newMember.roles.cache.has(r.id));
    if (added.size === 0 && removed.size === 0) return;

    const logCh = newMember.guild.channels.cache.find((c) => c.name.includes('role-logs') && c.isTextBased());
    if (!logCh) return;

    const embed = new EmbedBuilder()
      .setColor(0x3498db)
      .setTitle('🏅 Member Roles Updated')
      .setDescription(`**Member:** ${newMember.user.tag} (${newMember.id})`)
      .setTimestamp();

    if (added.size > 0) {
      embed.addFields({ name: '➕ Added', value: added.map((r) => r.name).join(', '), inline: true });
    }
    if (removed.size > 0) {
      embed.addFields({ name: '➖ Removed', value: removed.map((r) => r.name).join(', '), inline: true });
    }

    await logCh.send({ embeds: [embed] }).catch(() => {});
  },
};
