const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  MessageFlags,
} = require('discord.js');
const { getHelpLocale } = require('../../utils/i18n');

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

const categoriesAr = {
  help_utility: {
    title: '🛠️ الأوامر العامة',
    fields: [
      { name: '/ping', value: 'فحص سرعة استجابة البوت', inline: true },
      { name: '/studio', value: 'عرض معلومات عن الاستديو', inline: true },
      { name: '/roadmap', value: 'عرض مراحل تطوير اللعبة', inline: true },
      { name: '/faq', value: 'الأسئلة الشائعة', inline: true },
      { name: '/serverinfo', value: 'عرض إحصائيات السيرفر', inline: true },
      { name: '/userinfo', value: 'عرض تفاصيل أي عضو', inline: true },
      { name: '/rank', value: 'عرض المستوى والنقاط', inline: true },
      { name: '/leaderboard', value: 'أكثر 10 أعضاء تفاعلاً', inline: true },
      { name: '/help', value: 'فتح قائمة المساعدة', inline: true },
    ],
  },
  help_moderation: {
    title: '🔨 أوامر الإشراف',
    fields: [
      { name: '/clear', value: 'مسح عدد من الرسائل', inline: true },
      { name: '/timeout', value: 'إسكات عضو مؤقتاً', inline: true },
      { name: '/kick', value: 'طرد عضو من السيرفر', inline: true },
      { name: '/ban', value: 'حظر عضو من السيرفر', inline: true },
      { name: '/lock', value: 'قفل الروم الحالي', inline: true },
      { name: '/unlock', value: 'فتح الروم الحالي', inline: true },
      { name: '/slowmode', value: 'تحديد وقت الانتظار بين الرسائل', inline: true },
    ],
  },
  help_admin: {
    title: '👑 أوامر الإدارة والمجتمع',
    fields: [
      { name: '/announce', value: 'إرسال إعلان احترافي داخل بطاقة', inline: true },
      { name: '/poll', value: 'إنشاء تصويت تفاعلي', inline: true },
      { name: '/giveaway', value: 'بدء سحب تفاعلي بزر انضمام', inline: true },
    ],
  },
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Browse all NIGHTGATE STUDIOS bot commands')
    .addStringOption((opt) =>
      opt
        .setName('language')
        .setDescription('Choose language (defaults to your Discord language)')
        .addChoices(
          { name: '🇬🇧 English', value: 'en' },
          { name: '🇸🇦 العربية (Arabic)', value: 'ar' },
          { name: '🇪🇸 Español', value: 'es' },
          { name: '🇫🇷 Français', value: 'fr' },
          { name: '🇩🇪 Deutsch', value: 'de' },
          { name: '🇹🇷 Türkçe', value: 'tr' },
          { name: '🇯🇵 日本語', value: 'ja' },
          { name: '🇵🇹 Português', value: 'pt' },
          { name: '🇷🇺 Русский', value: 'ru' },
          { name: '🇰🇷 한국어', value: 'ko' },
          { name: '🇨🇳 中文', value: 'zh' },
          { name: '🇮🇹 Italiano', value: 'it' },
          { name: '🇳🇱 Nederlands', value: 'nl' },
          { name: '🇵🇱 Polski', value: 'pl' },
          { name: '🇮🇳 हिन्दी', value: 'hi' },
          { name: '🇮🇩 Indonesia', value: 'id' },
          { name: '🇸🇪 Svenska', value: 'sv' },
          { name: '🇬🇷 Ελληνικά', value: 'el' },
          { name: '🇺🇦 Українська', value: 'uk' },
          { name: '🇻🇳 Tiếng Việt', value: 'vi' },
          { name: '🇹🇭 ไทย', value: 'th' }
        )
    ),
  async execute(interaction) {
    const chosenLang = interaction.options.getString('language') || interaction.locale;
    const t = getHelpLocale(chosenLang);
    const embed = new EmbedBuilder()
      .setColor(0xf5a623)
      .setTitle(t.title)
      .setDescription(t.desc)
      .setFooter({ text: 'NIGHTGATE STUDIOS Bot' });

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('help_utility').setLabel(t.util).setStyle(ButtonStyle.Primary),
      new ButtonBuilder().setCustomId('help_moderation').setLabel(t.mod).setStyle(ButtonStyle.Secondary),
      new ButtonBuilder().setCustomId('help_admin').setLabel(t.admin).setStyle(ButtonStyle.Success)
    );

    const msg = await interaction.reply({ embeds: [embed], components: [row], flags: MessageFlags.Ephemeral, fetchReply: true });
    const collector = msg.createMessageComponentCollector({ time: 60_000 });

    const isAr = (chosenLang || '').toLowerCase().startsWith('ar');
    const activeCats = isAr ? categoriesAr : categories;
    collector.on('collect', async (i) => {
      const cat = activeCats[i.customId];
      if (!cat) return;
      const updated = new EmbedBuilder()
        .setColor(0x5865f2)
        .setTitle(cat.title)
        .setFooter({ text: 'NIGHTGATE STUDIOS Bot' });
      if (cat.fields) {
        updated.addFields(cat.fields);
      } else {
        updated.setDescription(cat.description);
      }
      await i.update({ embeds: [updated], components: [row] });
    });
  },
};
