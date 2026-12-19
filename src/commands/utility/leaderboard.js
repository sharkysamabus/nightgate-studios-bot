const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getLeaderboard } = require('../../utils/xp');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('leaderboard')
    .setDescription('Show the top most active members in NIGHTGATE STUDIOS'),
  async execute(interaction) {
    const top = getLeaderboard(10);
    const description = top.length
      ? top.map((u) => `**#${u.rank}** <@${u.userId}> — Level **${u.level}** (${u.xp} XP)`).join('\n')
      : 'No activity recorded yet. Start chatting to earn XP!';

    const embed = new EmbedBuilder()
      .setColor(0xffd700)
      .setTitle('🏆 NIGHTGATE STUDIOS — Leaderboard')
      .setDescription(description)
      .setFooter({ text: 'NIGHTGATE STUDIOS • Activity System' })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
