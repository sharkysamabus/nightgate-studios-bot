const {
  ContextMenuCommandBuilder,
  ApplicationCommandType,
  EmbedBuilder,
  MessageFlags,
} = require('discord.js');

module.exports = {
  data: new ContextMenuCommandBuilder()
    .setName('Report Message')
    .setType(ApplicationCommandType.Message),
  async execute(interaction) {
    const targetMsg = interaction.targetMessage;
    const secCh = interaction.guild.channels.cache.find((c) => c.name.includes('security-logs') && c.isTextBased());

    if (secCh) {
      const embed = new EmbedBuilder()
        .setColor(0xe74c3c)
        .setTitle('🚨 Message Reported')
        .setDescription(`[Jump to Message](${targetMsg.url})`)
        .addFields(
          { name: 'Reported By', value: `${interaction.user.tag} (${interaction.user.id})`, inline: true },
          { name: 'Author', value: `${targetMsg.author?.tag ?? 'Unknown'}`, inline: true },
          { name: 'Channel', value: `${targetMsg.channel}`, inline: true },
          { name: 'Content', value: targetMsg.content ? targetMsg.content.slice(0, 1000) : '*[No text content]*' }
        )
        .setTimestamp();
      await secCh.send({ embeds: [embed] }).catch(() => {});
    }

    await interaction.reply({
      content: '🚨 Message reported privately to the **NIGHTGATE STUDIOS** moderation team. Thank you!',
      flags: MessageFlags.Ephemeral,
    });
  },
};
