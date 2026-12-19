const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Kick a member from the server')
    .addUserOption((opt) => opt.setName('target').setDescription('Member to kick').setRequired(true))
    .addStringOption((opt) => opt.setName('reason').setDescription('Reason for kick'))
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
  async execute(interaction) {
    const member = interaction.options.getMember('target');
    const reason = interaction.options.getString('reason') || 'No reason provided';

    if (!member || !member.kickable) {
      return interaction.reply({ content: 'Cannot kick this member.', flags: MessageFlags.Ephemeral });
    }

    await member.kick(reason);

    const logCh = interaction.guild.channels.cache.find((c) => c.name.includes('mod-logs') && c.isTextBased());
    if (logCh) {
      const embed = new EmbedBuilder()
        .setColor(0xe67e22)
        .setTitle('👢 Member Kicked')
        .addFields(
          { name: 'User', value: `${member.user.tag} (${member.id})`, inline: true },
          { name: 'Moderator', value: `${interaction.user.tag}`, inline: true },
          { name: 'Reason', value: reason }
        )
        .setTimestamp();
      await logCh.send({ embeds: [embed] }).catch(() => {});
    }

    await interaction.reply({ content: `Kicked **${member.user.tag}**. Reason: ${reason}`, flags: MessageFlags.Ephemeral });
  },
};
