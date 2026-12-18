const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('studio')
    .setDescription('Display information about NIGHTGATE STUDIOS'),
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor(0x5865f2)
      .setTitle('NIGHTGATE STUDIOS')
      .setDescription('Official community & automation bot for **NIGHTGATE STUDIOS**.')
      .addFields(
        { name: 'Server', value: interaction.guild?.name ?? 'Direct Message', inline: true },
        { name: 'Members', value: `${interaction.guild?.memberCount ?? 'N/A'}`, inline: true }
      )
      .setTimestamp()
      .setFooter({ text: 'NIGHTGATE STUDIOS Bot' });

    await interaction.reply({ embeds: [embed] });
  },
};
