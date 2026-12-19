const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, MessageFlags } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('announce')
    .setDescription('Send a professional embed announcement to a channel')
    .addChannelOption((opt) => opt.setName('channel').setDescription('Target channel').setRequired(true))
    .addStringOption((opt) => opt.setName('title').setDescription('Announcement title').setRequired(true))
    .addStringOption((opt) => opt.setName('message').setDescription('Announcement content').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
  async execute(interaction) {
    const channel = interaction.options.getChannel('channel');
    const title = interaction.options.getString('title');
    const message = interaction.options.getString('message');

    const embed = new EmbedBuilder()
      .setColor(0xf5a623)
      .setTitle(title)
      .setDescription(message)
      .setFooter({ text: `NIGHTGATE STUDIOS • By ${interaction.user.tag}` })
      .setTimestamp();

    await channel.send({ embeds: [embed] });
    await interaction.reply({ content: `Announcement sent to ${channel}!`, flags: MessageFlags.Ephemeral });
  },
};
