const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Ban a member from the server')
    .addUserOption((opt) => opt.setName('target').setDescription('Member to ban').setRequired(true))
    .addStringOption((opt) => opt.setName('reason').setDescription('Reason for ban'))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  async execute(interaction) {
    const member = interaction.options.getMember('target');
    const reason = interaction.options.getString('reason') || 'No reason provided';

    if (!member || !member.bannable) {
      return interaction.reply({ content: 'Cannot ban this member.', flags: MessageFlags.Ephemeral });
    }

    await member.ban({ reason });
    await interaction.reply({ content: `Banned **${member.user.tag}**. Reason: ${reason}`, flags: MessageFlags.Ephemeral });
  },
};
