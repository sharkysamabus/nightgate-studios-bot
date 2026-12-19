const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  StringSelectMenuBuilder,
  MessageFlags,
} = require('discord.js');

const categories = {
  utility: {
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
  moderation: {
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
  admin: {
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
      .setDescription('Select a category below to view all available commands!\n*(Tip: Right-click any message → **Apps → Report Message** to alert staff!)*')
      .setFooter({ text: 'NIGHTGATE STUDIOS Bot' });

    const row = new ActionRowBuilder().addComponents(
      new StringSelectMenuBuilder()
        .setCustomId('help_category')
        .setPlaceholder('Select a command category...')
        .addOptions([
          { label: '🛠️ Utility (9)', value: 'utility' },
          { label: '🔨 Moderation (7)', value: 'moderation' },
          { label: '👑 Admin & Community (3)', value: 'admin' },
        ])
    );

    const msg = await interaction.reply({ embeds: [embed], components: [row], flags: MessageFlags.Ephemeral, fetchReply: true });
    const collector = msg.createMessageComponentCollector({ time: 60_000 });

    collector.on('collect', async (i) => {
      const cat = categories[i.values[0]];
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
