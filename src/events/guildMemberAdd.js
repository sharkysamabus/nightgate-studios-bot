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
      const rolesCh = member.guild.channels.cache.find((c) => c.name.includes('roles') && !c.name.includes('roles-info'));
      const aboutCh = member.guild.channels.cache.find((c) => c.name.includes('about'));
      const ticketsCh = member.guild.channels.cache.find((c) => c.name.includes('support-tickets'));

      const rulesMention = rulesCh ? `<#${rulesCh.id}>` : '#rules';
      const rolesMention = rolesCh ? `<#${rolesCh.id}>` : '#roles';
      const aboutMention = aboutCh ? `<#${aboutCh.id}>` : '#about';
      const ticketsMention = ticketsCh ? `<#${ticketsCh.id}>` : '#support-tickets';

      const embed = new EmbedBuilder()
        .setColor(0xf5a623)
        .setTitle(`👋 Welcome to ${member.guild.name}!`)
        .setDescription(
          `We're glad to have you here, ${member}! 🎮\n\n` +
          `• Read the rules in ${rulesMention}\n` +
          `• Explore the server in ${aboutMention}\n` +
          `• Pick your languages & games in ${rolesMention}`
        )
        .setThumbnail(member.user.displayAvatarURL({ size: 256 }))
        .addFields(
          { name: 'Member #', value: `${member.guild.memberCount}`, inline: true },
          { name: 'Account Created', value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:R>`, inline: true }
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
          `• Read the rules in ${rulesMention}\n` +
          `• Explore the server in ${aboutMention}\n` +
          `• Pick your **24 languages** & games in **Channels & Roles**\n` +
          `• Need help? Open a ticket in ${ticketsMention}`
        )
        .setFooter({ text: 'NIGHTGATE STUDIOS' });
      await member.send({ embeds: [dmEmbed] }).catch(() => {});
    } catch (error) {
      console.error('[ERROR] Welcome event failed:', error);
    }
  },
};
