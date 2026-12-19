const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, MessageFlags } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('poll')
    .setDescription('Create a quick yes/no poll for the community')
    .addStringOption((opt) => opt.setName('question').setDescription('Poll question').setRequired(true))
    .addStringOption((opt) => opt.setName('option1').setDescription('First option'))
    .addStringOption((opt) => opt.setName('option2').setDescription('Second option'))
    .addStringOption((opt) => opt.setName('option3').setDescription('Third option'))
    .addStringOption((opt) => opt.setName('option4').setDescription('Fourth option'))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
  async execute(interaction) {
    const question = interaction.options.getString('question');
    const options = [
      interaction.options.getString('option1'),
      interaction.options.getString('option2'),
      interaction.options.getString('option3'),
      interaction.options.getString('option4'),
    ].filter(Boolean);

    const emojis = ['1️⃣', '2️⃣', '3️⃣', '4️⃣'];
    const embed = new EmbedBuilder()
      .setColor(0x5865f2)
      .setTitle(`📊 ${question}`)
      .setFooter({ text: `NIGHTGATE STUDIOS • Poll by ${interaction.user.tag}` })
      .setTimestamp();

    if (options.length > 0) {
      embed.setDescription(options.map((opt, i) => `${emojis[i]} ${opt}`).join('\n\n'));
      const msg = await interaction.channel.send({ embeds: [embed] });
      for (let i = 0; i < options.length; i++) {
        await msg.react(emojis[i]).catch(() => {});
      }
    } else {
      embed.setDescription('React with 👍 for **Yes** or 👎 for **No**.');
      const msg = await interaction.channel.send({ embeds: [embed] });
      await msg.react('👍').catch(() => {});
      await msg.react('👎').catch(() => {});
    }

    await interaction.reply({ content: 'Poll created!', flags: MessageFlags.Ephemeral });
  },
};
