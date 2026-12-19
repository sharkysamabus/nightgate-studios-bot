const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getUserStats } = require('../../utils/xp');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rank')
    .setDescription('Check your or another member’s XP and level')
    .addUserOption((opt) => opt.setName('target').setDescription('Member to check')),
  async execute(interaction) {
    const user = interaction.options.getUser('target') || interaction.user;
    const { xp, level } = getUserStats(user.id);

    const embed = new EmbedBuilder()
      .setColor(0x00d2d3)
      .setTitle(`⭐ ${user.tag}`)
      .setThumbnail(user.displayAvatarURL({ size: 128 }))
      .addFields(
        { name: 'Level', value: `${level}`, inline: true },
        { name: 'XP', value: `${xp}`, inline: true }
      )
      .setFooter({ text: 'NIGHTGATE STUDIOS • Activity System' });

    await interaction.reply({ embeds: [embed] });
  },
};
