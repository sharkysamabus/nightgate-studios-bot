const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

function buildFaq(code, boostersMention, ticketsMention) {
  const map = {
    en: {
      title: '❓ NIGHTGATE STUDIOS — FAQ',
      fields: [
        { name: 'What is NIGHTGATE STUDIOS?', value: 'An independent game development studio creating games like **EtherWrath**.' },
        { name: 'How do I unlock game channels?', value: 'Select your games anytime from **Channels & Roles** at the top of the server.' },
        { name: 'How do I become a Playtester?', value: `Exclusive to **Server Boosters** — apply in ${boostersMention}.` },
        { name: 'How do I unlock my language chat?', value: 'Pick from **24 languages** in **Channels & Roles**.' },
        { name: 'Need staff support?', value: `Open a private ticket in ${ticketsMention}.` },
      ],
    },
    ar: {
      title: '❓ الأسئلة الشائعة',
      fields: [
        { name: 'ما هو هذا السيرفر؟', value: 'السيرفر الرسمي لاستديو تطوير الألعاب نايت جيت ستوديوز' },
        { name: 'كيف أفتح رومات الألعاب؟', value: 'اختر اللعبة من قسم القنوات والرتب في أعلى السيرفر' },
        { name: 'كيف أصبح مختبر ألعاب؟', value: `الرتبة حصرية لداعمي السيرفر عبر ${boostersMention}` },
        { name: 'كيف أفتح روم لغتي؟', value: 'اختر لغتك من بين 24 لغة في أعلى السيرفر' },
        { name: 'كيف أتواصل مع الإدارة؟', value: `افتح تذكرة خاصة في ${ticketsMention}` },
      ],
    },
    es: {
      title: '❓ NIGHTGATE STUDIOS — Preguntas Frecuentes',
      fields: [
        { name: '¿Qué es NIGHTGATE STUDIOS?', value: 'Un estudio independiente de desarrollo de videojuegos.' },
        { name: '¿Cómo desbloqueo canales de juegos e idiomas?', value: 'Desde **Channels & Roles** en la parte superior del servidor (24 idiomas).' },
        { name: '¿Cómo ser Playtester?', value: `Exclusivo para **Server Boosters** — postúlate en ${boostersMention}.` },
        { name: '¿Necesitas ayuda?', value: `Abre un ticket privado en ${ticketsMention}.` },
      ],
    },
    fr: {
      title: '❓ NIGHTGATE STUDIOS — FAQ',
      fields: [
        { name: 'Qu’est-ce que NIGHTGATE STUDIOS ?', value: 'Un studio indépendant de développement de jeux vidéo.' },
        { name: 'Comment débloquer les salons de jeux et de langues ?', value: 'Dans **Channels & Roles** en haut du serveur (24 langues).' },
        { name: 'Comment devenir Playtester ?', value: `Réservé aux **Server Boosters** — ${boostersMention}.` },
        { name: 'Besoin d’aide ?', value: `Ouvrez un ticket privé dans ${ticketsMention}.` },
      ],
    },
    de: {
      title: '❓ NIGHTGATE STUDIOS — FAQ',
      fields: [
        { name: 'Was ist NIGHTGATE STUDIOS?', value: 'Ein unabhängiges Spieleentwicklungsstudio.' },
        { name: 'Wie schalte ich Spiele & Sprachen frei?', value: 'Über **Channels & Roles** oben auf dem Server (24 Sprachen).' },
        { name: 'Wie werde ich Playtester?', value: `Exklusiv für **Server Boosters** — ${boostersMention}.` },
        { name: 'Brauchst du Hilfe?', value: `Öffne ein privates Ticket in ${ticketsMention}.` },
      ],
    },
    tr: {
      title: '❓ NIGHTGATE STUDIOS — SSS',
      fields: [
        { name: 'NIGHTGATE STUDIOS nedir?', value: 'Bağımsız bir oyun geliştirme stüdyosudur.' },
        { name: 'Oyun ve dil kanallarını nasıl açarım?', value: 'Sunucunun üstündeki **Channels & Roles** bölümünden (24 dil).' },
        { name: 'Nasıl Playtester olurum?', value: `Sadece **Server Boosters** için özeldir — ${boostersMention}.` },
        { name: 'Yardıma mı ihtiyacınız var?', value: `${ticketsMention} kanalından ticket açın.` },
      ],
    },
    ja: {
      title: '❓ NIGHTGATE STUDIOS — よくある質問',
      fields: [
        { name: 'NIGHTGATE STUDIOS とは？', value: 'インディーゲーム開発スタジオの公式サーバーです。' },
        { name: '言語やゲームチャンネルを開くには？', value: 'サーバー上部の **Channels & Roles** から選択してください（24言語）。' },
        { name: 'Playtester になるには？', value: `**Server Boosters** 限定です — ${boostersMention}。` },
        { name: 'サポートが必要ですか？', value: `${ticketsMention} でチケットを作成してください。` },
      ],
    },
  };
  return map[code] || map.en;
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName('faq')
    .setDescription('Frequently Asked Questions about NIGHTGATE STUDIOS')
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
          { name: '🇹🇭 ไทย', value: 'th' },
          { name: '🇵🇭 Tagalog', value: 'tl' },
          { name: '🇲🇾 Melayu', value: 'ms' },
          { name: '🇮🇷 فارسی', value: 'fa' }
        )
    ),
  async execute(interaction) {
    const raw = interaction.options.getString('language') || interaction.locale || 'en';
    const code = raw.split('-')[0].toLowerCase();

    const boostersCh = interaction.guild?.channels.cache.find((c) => c.name.includes('boosters'));
    const ticketsCh = interaction.guild?.channels.cache.find((c) => c.name.includes('support-tickets'));
    const boostersMention = boostersCh ? `<#${boostersCh.id}>` : '#boosters';
    const ticketsMention = ticketsCh ? `<#${ticketsCh.id}>` : '#support-tickets';

    const data = buildFaq(code, boostersMention, ticketsMention);

    const embed = new EmbedBuilder()
      .setColor(0x5865f2)
      .setTitle(data.title)
      .addFields(data.fields)
      .setFooter({ text: 'NIGHTGATE STUDIOS • FAQ' })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
