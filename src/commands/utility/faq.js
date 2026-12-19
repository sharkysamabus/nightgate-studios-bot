const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('faq')
    .setDescription('Frequently Asked Questions about NIGHTGATE STUDIOS & EtherWrath'),
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor(0x5865f2)
      .setTitle('❓ NIGHTGATE STUDIOS — FAQ')
      .addFields(
        { name: 'What is EtherWrath?', value: 'An upcoming game developed by **NIGHTGATE STUDIOS**. Unlock its channels in **Channels & Roles**!' },
        { name: 'How do I become a Playtester?', value: '**Playtester** applications are exclusive to **Server Boosters** in `#💎・boosters`.' },
        { name: 'How do I unlock my language chat?', value: 'Select your language(s) anytime from **Channels & Roles** at the top of the server.' },
        { name: 'How do I report a bug or share an idea?', value: 'Post in our Forum channels (`suggestions`, `bug-reports`, or `etherwrath-*`).' },
        { name: 'Need staff support?', value: 'Open a private ticket in `#🎫・support-tickets`.' }
      )
      .setFooter({ text: 'NIGHTGATE STUDIOS • Help Center' })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
