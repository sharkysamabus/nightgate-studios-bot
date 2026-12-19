const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  MessageFlags,
} = require('discord.js');

const categories = {
  help_utility: {
    title: '🛠️ Utility Commands',
    description:
      '**/ping** — Check bot & Discord API latency\n' +
      '**/studio** — Display info about NIGHTGATE STUDIOS\n' +
      '**/roadmap** — View the EtherWrath development roadmap\n' +
      '**/faq** — Frequently asked questions\n' +
      '**/serverinfo** — Display server statistics\n' +
      '**/userinfo** — Display details about a member\n' +
      '**/rank** — Check XP and level\n' +
      '**/leaderboard** — View top 10 most active members\n' +
      '**/help** — Open this help menu',
  },
  help_moderation: {
    title: '🔨 Moderation Commands',
    description:
      '**/clear** — Bulk delete messages (1–100)\n' +
      '**/timeout** — Mute a member for X minutes\n' +
      '**/kick** — Kick a member (logged in mod-logs)\n' +
      '**/ban** — Ban a member\n' +
      '**/lock** — Lock the current channel\n' +
      '**/unlock** — Unlock the current channel\n' +
      '**/slowmode** — Set slowmode delay in seconds',
  },
  help_admin: {
    title: '👑 Admin & Community Commands',
    description:
      '**/announce** — Send a formatted embed announcement\n' +
      '**/poll** — Create a yes/no or multi-choice poll\n' +
      '**/giveaway** — Start an interactive giveaway with a Join button',
  },
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Browse all NIGHTGATE STUDIOS bot commands'),
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor(0xf5a623)
      .setTitle('📖 NIGHTGATE STUDIOS — Help Center')
      .setDescription('Click a category below to view all available commands!\n*(Tip: Right-click any message → **Apps → Report Message** to alert staff!)*')
      .setFooter({ text: 'NIGHTGATE STUDIOS Bot' });

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('help_utility').setLabel('🛠️ Utility (9)').setStyle(ButtonStyle.Primary),
      new ButtonBuilder().setCustomId('help_moderation').setLabel('🔨 Moderation (7)').setStyle(ButtonStyle.Secondary),
      new ButtonBuilder().setCustomId('help_admin').setLabel('👑 Admin (3)').setStyle(ButtonStyle.Success)
    );

    const msg = await interaction.reply({ embeds: [embed], components: [row], flags: MessageFlags.Ephemeral, fetchReply: true });
    const collector = msg.createMessageComponentCollector({ time: 60_000 });

    collector.on('collect', async (i) => {
      const cat = categories[i.customId];
      if (!cat) return;
      const updated = new EmbedBuilder()
        .setColor(0x5865f2)
        .setTitle(cat.title)
        .setDescription(cat.description)
        .setFooter({ text: 'NIGHTGATE STUDIOS Bot' });
      await i.update({ embeds: [updated], components: [row] });
    });
  },
};
