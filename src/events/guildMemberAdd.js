const { Events, EmbedBuilder } = require('discord.js');

module.exports = {
  name: Events.GuildMemberAdd,
  async execute(member) {
    try {
      // Auto-assign Member role if it exists
      const memberRole = member.guild.roles.cache.find((r) => r.name.includes('Member'));
      if (memberRole) {
        await member.roles.add(memberRole).catch(() => {});
      }

      // Find welcome channel
      const welcomeChannel = member.guild.channels.cache.find((c) =>
        c.name.includes('welcome') && c.isTextBased()
      );
      if (!welcomeChannel) return;

      const rulesCh = member.guild.channels.cache.find((c) => c.name.includes('rules'));
      const rolesCh = member.guild.channels.cache.find((c) => c.name.includes('roles'));
      const rulesMention = rulesCh ? `<#${rulesCh.id}>` : '#rules';
      const rolesMention = rolesCh ? `<#${rolesCh.id}>` : '#roles';

      const embed = new EmbedBuilder()
        .setColor(0xf5a623)
        .setTitle(`👋 Welcome to ${member.guild.name}!`)
        .setDescription(
          `We're glad to have you here, ${member}! 🎮\n\n` +
          `• Read the rules in ${rulesMention}\n` +
          `• Pick your roles in ${rolesMention} or **Channels & Roles**\n` +
          `• Check out our game **EtherWrath**!`
        )
        .setThumbnail(member.user.displayAvatarURL({ size: 256 }))
        .addFields(
          { name: 'Member #', value: `${member.guild.memberCount}`, inline: true },
          { name: 'Studio', value: 'NIGHTGATE STUDIOS', inline: true }
        )
        .setTimestamp()
        .setFooter({ text: 'NIGHTGATE STUDIOS • Welcome System' });

      await welcomeChannel.send({ content: `${member}`, embeds: [embed] });
      await welcomeChannel.send('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

      // Send a sleek Welcome DM (fails silently if DMs are closed)
      const dmEmbed = new EmbedBuilder()
        .setColor(0xf5a623)
        .setTitle('👋 Welcome to NIGHTGATE STUDIOS!')
        .setDescription(
          `Thanks for joining our official game studio server!\n\n` +
          `• Pick your **language** and **EtherWrath** access in **Channels & Roles**\n` +
          `• Read the rules in **#rules**\n` +
          `• Need help? Open a ticket in **#support-tickets**`
        )
        .setFooter({ text: 'NIGHTGATE STUDIOS' });
      await member.send({ embeds: [dmEmbed] }).catch(() => {});
    } catch (error) {
      console.error('[ERROR] Welcome event failed:', error);
    }
  },
};
