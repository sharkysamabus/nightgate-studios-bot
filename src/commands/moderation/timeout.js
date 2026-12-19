const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('timeout')
    .setDescription('Timeout (mute) a member for a specified number of minutes')
    .addUserOption((opt) => opt.setName('target').setDescription('Member to timeout').setRequired(true))
    .addIntegerOption((opt) =>
      opt.setName('minutes').setDescription('Duration in minutes (1-40320)').setRequired(true).setMinValue(1).setMaxValue(40320)
    )
    .addStringOption((opt) => opt.setName('reason').setDescription('Reason for timeout'))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  async execute(interaction) {
    const member = interaction.options.getMember('target');
    const minutes = interaction.options.getInteger('minutes');
    const reason = interaction.options.getString('reason') || 'No reason provided';

    if (!member || !member.moderatable) {
      return interaction.reply({ content: 'Cannot timeout this member.', flags: MessageFlags.Ephemeral });
    }

    await member.timeout(minutes * 60 * 1000, reason);
    await interaction.reply({
      content: `Timed out **${member.user.tag}** for **${minutes} minute(s)**. Reason: ${reason}`,
      flags: MessageFlags.Ephemeral,
    });
  },
};
