const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  MessageFlags,
} = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('giveaway')
    .setDescription('Start a giveaway with a join button')
    .addStringOption((opt) => opt.setName('prize').setDescription('What is the prize?').setRequired(true))
    .addIntegerOption((opt) =>
      opt.setName('minutes').setDescription('Duration in minutes (1-10080)').setRequired(true).setMinValue(1).setMaxValue(10080)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  async execute(interaction) {
    const prize = interaction.options.getString('prize');
    const minutes = interaction.options.getInteger('minutes');
    const endUnix = Math.floor((Date.now() + minutes * 60 * 1000) / 1000);

    const embed = new EmbedBuilder()
      .setColor(0xf47fff)
      .setTitle(`🎉 GIVEAWAY: ${prize}`)
      .setDescription(`Click **Join Giveaway** below to enter!\nEnds: <t:${endUnix}:R> (<t:${endUnix}:F>)\nHosted by: ${interaction.user}`)
      .setFooter({ text: 'NIGHTGATE STUDIOS • Giveaways' })
      .setTimestamp();

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('join_giveaway').setLabel('🎉 Join Giveaway (0)').setStyle(ButtonStyle.Success)
    );

    const msg = await interaction.channel.send({ embeds: [embed], components: [row] });
    const entries = new Set();

    const collector = msg.createMessageComponentCollector({ time: minutes * 60 * 1000 });
    collector.on('collect', async (i) => {
      if (i.customId !== 'join_giveaway') return;
      if (entries.has(i.user.id)) {
        entries.delete(i.user.id);
        await i.reply({ content: 'You left the giveaway.', flags: MessageFlags.Ephemeral });
      } else {
        entries.add(i.user.id);
        await i.reply({ content: `You entered the giveaway for **${prize}**! Good luck! 🎉`, flags: MessageFlags.Ephemeral });
      }
      const updatedRow = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('join_giveaway').setLabel(`🎉 Join Giveaway (${entries.size})`).setStyle(ButtonStyle.Success)
      );
      await msg.edit({ components: [updatedRow] }).catch(() => {});
    });

    collector.on('end', async () => {
      const endedRow = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('join_giveaway').setLabel(`🎉 Ended (${entries.size})`).setStyle(ButtonStyle.Secondary).setDisabled(true)
      );
      if (entries.size === 0) {
        await msg.edit({ content: 'Giveaway ended with no entries.', components: [endedRow] }).catch(() => {});
        return;
      }
      const winnerId = [...entries][Math.floor(Math.random() * entries.size)];
      await msg.edit({ components: [endedRow] }).catch(() => {});
      await msg.reply(`🎊 Congratulations <@${winnerId}>! You won **${prize}**!`).catch(() => {});
    });

    await interaction.reply({ content: `Giveaway started for **${prize}** (${minutes}m)!`, flags: MessageFlags.Ephemeral });
  },
};
