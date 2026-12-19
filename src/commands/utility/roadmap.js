const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('roadmap')
    .setDescription('View the development roadmap for EtherWrath'),
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor(0xf5a623)
      .setTitle('⚔️ EtherWrath — Development Roadmap')
      .setDescription('Follow the journey of **EtherWrath** by **NIGHTGATE STUDIOS**:')
      .addFields(
        { name: 'Phase 1 — Concept & Core Design', value: '✅ Worldbuilding, art direction & core gameplay loop.' },
        { name: 'Phase 2 — Alpha Development', value: '🔄 Combat systems, maps, UI & internal testing.' },
        { name: 'Phase 3 — Closed Beta (Playtesters)', value: '⏳ Early access for **Server Boosters** & approved **Playtesters**.' },
        { name: 'Phase 4 — Official Launch', value: '🎯 Public release, community events & ongoing updates.' }
      )
      .setFooter({ text: 'NIGHTGATE STUDIOS • EtherWrath' })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
