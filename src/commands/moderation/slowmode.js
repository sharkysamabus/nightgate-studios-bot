const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('slowmode')
    .setDescription('Set slowmode delay (in seconds) for this channel')
    .addIntegerOption((opt) =>
      opt.setName('seconds').setDescription('Delay in seconds (0 to disable, max 21600)').setRequired(true).setMinValue(0).setMaxValue(21600)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
  async execute(interaction) {
    const seconds = interaction.options.getInteger('seconds');
    await interaction.channel.setRateLimitPerUser(seconds);
    await interaction.reply({
      content: seconds === 0 ? 'Slowmode disabled.' : `Slowmode set to **${seconds}s**.`,
      flags: MessageFlags.Ephemeral,
    });
  },
};
