const {
  Events,
  MessageFlags,
  ChannelType,
  PermissionFlagsBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
} = require('discord.js');
const { tempVoiceRooms } = require('../utils/tempVoice');

module.exports = {
  name: Events.InteractionCreate,
  async execute(interaction) {
    // Handle TempVoice rename modal
    if (interaction.isModalSubmit() && interaction.customId === 'tv_rename_modal') {
      const vc = interaction.member.voice?.channel;
      if (!vc || tempVoiceRooms.get(vc.id) !== interaction.user.id) {
        return interaction.reply({ content: 'You must be in your own temporary voice room.', flags: MessageFlags.Ephemeral });
      }
      const newName = interaction.fields.getTextInputValue('tv_new_name').slice(0, 90);
      await vc.setName(newName).catch(() => {});
      return interaction.reply({ content: `Room renamed to **${newName}**! ✅`, flags: MessageFlags.Ephemeral });
    }

    // Handle TempVoice limit modal
    if (interaction.isModalSubmit() && interaction.customId === 'tv_limit_modal') {
      const vc = interaction.member.voice?.channel;
      if (!vc || tempVoiceRooms.get(vc.id) !== interaction.user.id) {
        return interaction.reply({ content: 'You must be in your own temporary voice room.', flags: MessageFlags.Ephemeral });
      }
      const limit = parseInt(interaction.fields.getTextInputValue('tv_new_limit'), 10);
      if (isNaN(limit) || limit < 0 || limit > 99) {
        return interaction.reply({ content: 'Please enter a valid number between 0 and 99.', flags: MessageFlags.Ephemeral });
      }
      await vc.setUserLimit(limit).catch(() => {});
      return interaction.reply({
        content: limit === 0 ? 'User limit removed! ✅' : `User limit set to **${limit}**! ✅`,
        flags: MessageFlags.Ephemeral,
      });
    }

    // Handle Playtester application modal submit
    if (interaction.isModalSubmit() && interaction.customId === 'playtest_modal') {
      const device = interaction.fields.getTextInputValue('pt_device');
      const exp = interaction.fields.getTextInputValue('pt_exp');
      const reason = interaction.fields.getTextInputValue('pt_reason');

      const staffCh = interaction.guild.channels.cache.find((c) => c.name.includes('staff-chat') && c.isTextBased());
      if (staffCh) {
        const embed = new EmbedBuilder()
          .setColor(0x2ed573)
          .setTitle('🎮 New Playtester Application')
          .setThumbnail(interaction.user.displayAvatarURL({ size: 128 }))
          .addFields(
            { name: 'Applicant', value: `${interaction.user} (${interaction.user.tag})`, inline: true },
            { name: 'Device', value: device, inline: true },
            { name: 'Experience', value: exp },
            { name: 'Why EtherWrath?', value: reason }
          )
          .setTimestamp();

        const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId(`pt_approve_${interaction.user.id}`).setLabel('✅ Approve').setStyle(ButtonStyle.Success),
          new ButtonBuilder().setCustomId(`pt_reject_${interaction.user.id}`).setLabel('❌ Reject').setStyle(ButtonStyle.Danger)
        );
        await staffCh.send({ embeds: [embed], components: [row] });
      }
      return interaction.reply({
        content: 'Your **Playtester** application has been submitted to the NIGHTGATE STUDIOS team! ✅\nتم إرسال طلبك بنجاح إلى فريق الإدارة.',
        flags: MessageFlags.Ephemeral,
      });
    }

    if (interaction.isStringSelectMenu() && interaction.customId === 'ann_lang') {
      const lang = interaction.values[0];
      const ch = (k) => { const f = interaction.guild.channels.cache.find((c) => c.name.includes(k)); return f ? `<#${f.id}>` : `#${k}`; };

      if (lang === 'ar') {
        const embed = new EmbedBuilder()
          .setColor(0x5865f2)
          .setTitle('📢 أهلاً بكم في استديو نايت جيت')
          .setDescription(`السيرفر الرسمي لاستديو الألعاب أصبح متاحاً الآن\nتابعوا هنا أحدث الإعلانات وأخبار الألعاب والتحديثات\n\nدليل السيرفر ${ch('about')}\nقوانين المجتمع ${ch('rules')}\nدليل الرتب ${ch('roles-info')}\nأخبار لعبة غضب الأثير ${ch('etherwrath-news')}\nتحديثات التطوير ${ch('dev-updates')}`)
          .setFooter({ text: 'NIGHTGATE STUDIOS • Announcements' });
        return interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
      }

      const annTexts = {
        es: `📢 **Bienvenidos a NIGHTGATE STUDIOS**\n¡Nuestro servidor oficial ya está abierto!\n• ${ch('about')} • ${ch('rules')} • ${ch('etherwrath-news')} • ${ch('dev-updates')}`,
        fr: `📢 **Bienvenue chez NIGHTGATE STUDIOS**\nNotre serveur officiel est maintenant ouvert !\n• ${ch('about')} • ${ch('rules')} • ${ch('etherwrath-news')} • ${ch('dev-updates')}`,
        de: `📢 **Willkommen bei NIGHTGATE STUDIOS**\nUnser offizieller Server ist jetzt live!\n• ${ch('about')} • ${ch('rules')} • ${ch('etherwrath-news')} • ${ch('dev-updates')}`,
        tr: `📢 **NIGHTGATE STUDIOS’a Hoş Geldiniz**\nResmi sunucumuz artık aktif!\n• ${ch('about')} • ${ch('rules')} • ${ch('etherwrath-news')} • ${ch('dev-updates')}`,
        ja: `📢 **NIGHTGATE STUDIOS へようこそ**\n公式サーバーがオープンしました！\n• ${ch('about')} • ${ch('rules')} • ${ch('etherwrath-news')} • ${ch('dev-updates')}`,
      };
      const embed = new EmbedBuilder()
        .setColor(0x5865f2)
        .setTitle('📢 NIGHTGATE STUDIOS')
        .setDescription(annTexts[lang] || `Our official game studio server is now live! Follow announcements, releases & dev updates here.\n• ${ch('about')} • ${ch('rules')} • ${ch('etherwrath-news')} • ${ch('dev-updates')}`)
        .setFooter({ text: 'NIGHTGATE STUDIOS • Announcements' });
      return interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
    }

    if (interaction.isStringSelectMenu() && interaction.customId === 'dev_lang') {
      const lang = interaction.values[0];
      const ch = (k) => { const f = interaction.guild.channels.cache.find((c) => c.name.includes(k)); return f ? `<#${f.id}>` : `#${k}`; };

      if (lang === 'ar') {
        const embed = new EmbedBuilder()
          .setColor(0x3b82f6)
          .setTitle('🚀 تحديثات التطوير')
          .setDescription(`هنا ننشر أحدث أخبار التطوير وكواليس العمل وتحديثات مشاريع الاستديو\n\nللإعلانات الرسمية ${ch('announcements')}\nلأخبار لعبة غضب الأثير ${ch('etherwrath-news')}\nللاقتراحات والأفكار ${ch('suggestions')}\nلبلاغات الأخطاء ${ch('bug-reports')}`)
          .setFooter({ text: 'NIGHTGATE STUDIOS • Dev Updates' });
        return interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
      }

      const devTexts = {
        es: `🚀 **Actualizaciones de Desarrollo**\nAquí publicamos registros de desarrollo y novedades del estudio.\n• ${ch('announcements')} • ${ch('etherwrath-news')} • ${ch('suggestions')} • ${ch('bug-reports')}`,
        fr: `🚀 **Mises à jour de Développement**\nSuivez les devlogs et les avancées du studio ici.\n• ${ch('announcements')} • ${ch('etherwrath-news')} • ${ch('suggestions')} • ${ch('bug-reports')}`,
        de: `🚀 **Entwicklungs-Updates**\nHier posten wir Devlogs und Fortschritte des Studios.\n• ${ch('announcements')} • ${ch('etherwrath-news')} • ${ch('suggestions')} • ${ch('bug-reports')}`,
        tr: `🚀 **Geliştirme Güncellemeleri**\nStüdyo geliştirme notları ve güncellemeleri burada paylaşılır.\n• ${ch('announcements')} • ${ch('etherwrath-news')} • ${ch('suggestions')} • ${ch('bug-reports')}`,
        ja: `🚀 **開発アップデート**\nスタジオの開発ログや進捗をここで共有します。\n• ${ch('announcements')} • ${ch('etherwrath-news')} • ${ch('suggestions')} • ${ch('bug-reports')}`,
      };
      const embed = new EmbedBuilder()
        .setColor(0x3b82f6)
        .setTitle('🚀 Dev Updates')
        .setDescription(devTexts[lang] || `Here we share devlogs, patch notes, and behind-the-scenes studio progress.\n• ${ch('announcements')} • ${ch('etherwrath-news')} • ${ch('suggestions')} • ${ch('bug-reports')}`)
        .setFooter({ text: 'NIGHTGATE STUDIOS • Dev Updates' });
      return interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
    }

    if (interaction.isStringSelectMenu() && interaction.customId === 'boosters_lang') {
      const lang = interaction.values[0];
      const ch = (k) => { const f = interaction.guild.channels.cache.find((c) => c.name.includes(k)); return f ? `<#${f.id}>` : `#${k}`; };
      const rl = (k) => {
        const f = interaction.guild.roles.cache.find((r) =>
          k === 'Founder' ? r.name.includes('Founder') && !r.name.includes('Co-Founder') : r.name.includes(k)
        );
        return f ? `<@&${f.id}>` : k;
      };

      if (lang === 'ar') {
        const embed = new EmbedBuilder()
          .setColor(0xf47fff)
          .setTitle('💎 مزايا داعمي السيرفر')
          .setDescription('شكراً لدعمكم الذي يساعدنا على تطوير مجتمعنا وألعابنا')
          .addFields(
            { name: '✨ رتبة وشارة مميزة', value: 'تظهر باسمك المميز وشارة الداعمين في قائمة الأعضاء' },
            { name: '⚔️ أولوية تجربة الألعاب', value: `التقديم الحصري لرتبة ${rl('Playtester')}` },
            { name: '🎨 صلاحيات الوسائط', value: `إرسال الصور والملصقات والإيموجي في ${ch('showcase')}` },
            { name: '💡 أولوية الاقتراحات', value: `مراجعة سريعة لأفكارك في ${ch('suggestions')}` }
          )
          .setFooter({ text: 'NIGHTGATE STUDIOS • Boosters Exclusive' });
        const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId('apply_playtester').setLabel('🎮 تقديم طلب').setStyle(ButtonStyle.Success)
        );
        return interaction.reply({ embeds: [embed], components: [row], flags: MessageFlags.Ephemeral });
      }

      const textMap = {
        es: `💎 **Beneficios para Boosters**\nRol exclusivo, acceso a ${rl('Playtester')}, permisos multimedia en ${ch('showcase')} y prioridad en ${ch('suggestions')}`,
        fr: `💎 **Avantages Boosters**\nRôle exclusif, accès à ${rl('Playtester')}, médias dans ${ch('showcase')} et priorité dans ${ch('suggestions')}`,
        de: `💎 **Booster-Vorteile**\nExklusive Rolle, Zugang zu ${rl('Playtester')}, Medien in ${ch('showcase')} und Priorität in ${ch('suggestions')}`,
        tr: `💎 **Booster Avantajları**\nÖzel rol, ${rl('Playtester')} başvurusu, ${ch('showcase')} medya izni ve ${ch('suggestions')} önceliği`,
        ja: `💎 **ブースター特典**\n専用ロール、${rl('Playtester')} 応募、${ch('showcase')} メディア権限、${ch('suggestions')} 優先`,
      };
      const embed = new EmbedBuilder()
        .setColor(0xf47fff)
        .setDescription(textMap[lang] || `💎 **Booster Perks**\nExclusive role & badge, ${rl('Playtester')} access, media perks in ${ch('showcase')}, and priority in ${ch('suggestions')}`)
        .setFooter({ text: 'NIGHTGATE STUDIOS • Boosters Exclusive' });
      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('apply_playtester').setLabel('🎮 Apply for Playtester').setStyle(ButtonStyle.Success)
      );
      return interaction.reply({ embeds: [embed], components: [row], flags: MessageFlags.Ephemeral });
    }

    if (interaction.isStringSelectMenu() && (interaction.customId === 'about_lang' || interaction.customId === 'rolesinfo_lang')) {
      const lang = interaction.values[0];
      const isAbout = interaction.customId === 'about_lang';
      const ch = (k) => { const f = interaction.guild.channels.cache.find((c) => c.name.includes(k)); return f ? `<#${f.id}>` : `#${k}`; };
      const rl = (k) => {
        const f = interaction.guild.roles.cache.find((r) =>
          k === 'Founder' ? r.name.includes('Founder') && !r.name.includes('Co-Founder') : r.name.includes(k)
        );
        return f ? `<@&${f.id}>` : k;
      };

      if (isAbout && lang === 'ar') {
        const embed = new EmbedBuilder()
          .setColor(0xf5a623)
          .setTitle('🏰 حول استديو نايت جيت')
          .setDescription('أهلاً بكم في السيرفر الرسمي لاستديو تطوير الألعاب\nاستخدم الروابط بالأسفل للتنقل في جميع أقسام السيرفر')
          .addFields(
            {
              name: '📌 المعلومات',
              value:
                `${ch('announcements')}\nالإعلانات والأخبار الرسمية\n` +
                `${ch('rules')}\nقوانين السيرفر بجميع اللغات\n` +
                `${ch('welcome')}\nالترحيب بالأعضاء الجدد\n` +
                `${ch('roles')}\nتخصيص الرتب واللغات\n` +
                `${ch('roles-info')}\nدليل الرتب والمزايا الكامل`
            },
            {
              name: '⚔️ غضب الأثير',
              value:
                `${ch('etherwrath-news')}\nأخبار وتحديثات اللعبة\n` +
                `${ch('etherwrath-chat')}\nنقاش عام حول اللعبة\n` +
                `${ch('etherwrath-ideas')}\nاقتراحات وأفكار لتطوير اللعبة\n` +
                `${ch('etherwrath-bugs')}\nالإبلاغ عن أخطاء ومشاكل اللعبة`
            },
            {
              name: '🎮 الاستديو والدعم',
              value:
                `${ch('dev-updates')}\nتحديثات التطوير وكواليس العمل\n` +
                `${ch('bug-reports')}\nالإبلاغ عن الأخطاء التقنية\n` +
                `${ch('support-tickets')}\nفتح تذكرة دعم خاصة مع الفريق`
            },
            {
              name: '💬 المجتمع والصوتيات',
              value:
                `${ch('general-chat')}\nالدردشة العامة للمجتمع\n` +
                `${ch('showcase')}\nمشاركة التصاميم ولقطات اللعب\n` +
                `${ch('suggestions')}\nاقتراحات تطوير الاستديو والسيرفر\n` +
                `${ch('bot-commands')}\nاستخدام أوامر البوت\n` +
                `${ch('boosters')}\nمزايا داعمي السيرفر\n` +
                `${ch('voice-control')}\nالتحكم بالرومات الصوتية المؤقتة`
            }
          )
          .setFooter({ text: 'NIGHTGATE STUDIOS • Server Directory' });
        return interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
      }

      if (!isAbout && lang === 'ar') {
        const embed = new EmbedBuilder()
          .setColor(0x5865f2)
          .setTitle('🏅 دليل الرتب والمزايا')
          .addFields(
            {
              name: '👑 القيادة',
              value:
                `${rl('Founder')}\nمؤسس الاستديو وقائد السيرفر بصلاحيات كاملة\n` +
                `${rl('Co-Founder')}\nمساعد القائد والإدارة العليا بصلاحيات كاملة\n` +
                `${rl('Studio Manager')}\nمدير الاستديو للمساعدة في إدارة الرومات والرتب والمشرفين`
            },
            {
              name: '🛡️ الإدارة والإشراف',
              value:
                `${rl('Admin')}\nمسؤولو السيرفر بصلاحيات كاملة\n` +
                `${rl('Moderator')}\nمشرفو الحماية والطرد والحظر وتنظيم الشات`
            },
            {
              name: '💻 فريق التطوير',
              value:
                `${rl('Developer')}\nمطورو الألعاب والبوت في الاستديو\n` +
                `${rl('Artist')}\nالمصممون والفنانون في الفريق`
            },
            {
              name: '⭐ الداعمون والمميزون',
              value:
                `${rl('Playtester')}\nرتبة حصرية لداعمي السيرفر لتجربة الألعاب مبكراً\n` +
                `${rl('VIP')}\nالداعمون المميزون بصلاحيات الصور والملفات والإيموجي الخارجية`
            },
            {
              name: '🌐 المجتمع والنظام',
              value:
                `${rl('EtherWrath')}\nتفتح جميع رومات لعبة غضب الأثير\n` +
                `${rl('Member')}\nالرتبة الأساسية لجميع أعضاء السيرفر\n` +
                `${rl('Bots')}\nالبوتات الرسمية للسيرفر`
            }
          )
          .setFooter({ text: 'NIGHTGATE STUDIOS • Roles Guide' });
        return interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
      }

      const embed = new EmbedBuilder()
        .setColor(isAbout ? 0xf5a623 : 0x5865f2)
        .setTitle(isAbout ? '🏰 NIGHTGATE STUDIOS' : '🏅 Roles Guide')
        .setDescription(
          isAbout
            ? `${ch('announcements')} • ${ch('rules')} • ${ch('roles-info')}\n${ch('general-chat')} • ${ch('showcase')} • ${ch('suggestions')}\n${ch('support-tickets')} • ${ch('boosters')} • ${ch('voice-control')}`
            : `${rl('Founder')} • ${rl('Co-Founder')} • ${rl('Studio Manager')}\n${rl('Admin')} • ${rl('Moderator')} • ${rl('Developer')} • ${rl('Artist')}\n${rl('Playtester')} • ${rl('VIP')} • ${rl('EtherWrath')} • ${rl('Member')} • ${rl('Bots')}`
        )
        .setFooter({ text: 'NIGHTGATE STUDIOS' });
      return interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
    }

    if (interaction.isStringSelectMenu() && interaction.customId === 'tv_lang') {
      const lang = interaction.values[0];
      const jtcCh = interaction.guild.channels.cache.find((c) => c.name.includes('Join to Create'));
      const jtcM = jtcCh ? `<#${jtcCh.id}>` : '#Join to Create';

      if (lang === 'ar') {
        const embed = new EmbedBuilder()
          .setColor(0x5865f2)
          .setTitle('🎛️ لوحة تحكم الرومات الصوتية')
          .setDescription(`لإنشاء رومك الصوتي الخاص ادخل إلى ${jtcM}`)
          .addFields(
            { name: '🔒 قفل الروم', value: 'منع الآخرين من الدخول' },
            { name: '🔓 فتح الروم', value: 'السماح للجميع بالدخول' },
            { name: '✏️ تغيير الاسم', value: 'تعديل اسم رومك الصوتي' },
            { name: '👥 تحديد العدد', value: 'ضبط الحد الأقصى للأعضاء من 0 إلى 99' },
            { name: '👑 استلام الملكية', value: 'استلام الروم إذا غادر صاحبه' }
          )
          .setFooter({ text: 'NIGHTGATE STUDIOS • TempVoice' });
        const arRow = new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId('tv_lock').setLabel('قفل').setEmoji('🔒').setStyle(ButtonStyle.Secondary),
          new ButtonBuilder().setCustomId('tv_unlock').setLabel('فتح').setEmoji('🔓').setStyle(ButtonStyle.Secondary),
          new ButtonBuilder().setCustomId('tv_rename').setLabel('الاسم').setEmoji('✏️').setStyle(ButtonStyle.Primary),
          new ButtonBuilder().setCustomId('tv_limit').setLabel('العدد').setEmoji('👥').setStyle(ButtonStyle.Primary),
          new ButtonBuilder().setCustomId('tv_claim').setLabel('استلام').setEmoji('👑').setStyle(ButtonStyle.Success)
        );
        return interaction.reply({ embeds: [embed], components: [arRow], flags: MessageFlags.Ephemeral });
      }

      const tvText = {
        es: `🎛️ **Panel TempVoice**\nEntra a ${jtcM} para crear tu sala de voz privada`,
        fr: `🎛️ **Panneau TempVoice**\nRejoignez ${jtcM} pour créer votre salon vocal privé`,
        de: `🎛️ **TempVoice-Steuerung**\nBetritt ${jtcM} für deinen eigenen Sprachkanal`,
        tr: `🎛️ **TempVoice Kontrol Paneli**\nÖzel ses odanızı oluşturmak için ${jtcM} kanalına katılın`,
        ja: `🎛️ **TempVoice コントロールパネル**\n${jtcM} に入ると専用のボイスチャンネルが作成されます`,
        pt: `🎛️ **Painel TempVoice**\nEntre em ${jtcM} para criar sua sala de voz privada`,
        ru: `🎛️ **Панель TempVoice**\nЗайдите в ${jtcM}, чтобы создать свой голосовой канал`,
        ko: `🎛️ **TempVoice 제어판**\n${jtcM} 에 입장하면 나만의 음성 채널이 생성됩니다`,
        zh: `🎛️ **TempVoice 控制面板**\n加入 ${jtcM} 即可自动创建专属语音频道`,
        it: `🎛️ **Pannello TempVoice**\nEntra in ${jtcM} per creare il tuo canale vocale privato`,
        nl: `🎛️ **TempVoice Paneel**\nGa naar ${jtcM} om je eigen spraakkanaal te maken`,
        pl: `🎛️ **Panel TempVoice**\nWejdź do ${jtcM}, aby utworzyć prywatny kanał głosowy`,
        hi: `🎛️ **TempVoice कंट्रोल पैनल**\nअपना निजी वॉइस चैनल बनाने के लिए ${jtcM} से जुड़ें`,
        id: `🎛️ **Panel TempVoice**\nMasuk ke ${jtcM} untuk membuat ruang suara pribadimu`,
        sv: `🎛️ **TempVoice-panel**\nGå med i ${jtcM} för att skapa din egen röstkanal`,
        el: `🎛️ **Πίνακας TempVoice**\nΜπείτε στο ${jtcM} για να δημιουργήσετε το δικό σας κανάλι`,
        uk: `🎛️ **Панель TempVoice**\nЗайдіть у ${jtcM}, щоб створити власний голосовий канал`,
        vi: `🎛️ **Bảng điều khiển TempVoice**\nTham gia ${jtcM} để tự tạo phòng thoại riêng`,
        th: `🎛️ **แผงควบคุม TempVoice**\nเข้าห้อง ${jtcM} เพื่อสร้างห้องเสียงส่วนตัว`,
        tl: `🎛️ **TempVoice Control Panel**\nSumali sa ${jtcM} para gumawa ng sarili mong voice channel`,
        ms: `🎛️ **Panel TempVoice**\nSertai ${jtcM} untuk buat saluran suara peribadi`,
        fa: `🎛️ **پنل کنترل TempVoice**\nبرای ساخت کانال صوتی خصوصی وارد ${jtcM} شوید`
      };
      const text = tvText[lang];
      if (!text) return;
      const embed = new EmbedBuilder().setColor(0x5865f2).setDescription(text).setFooter({ text: 'NIGHTGATE STUDIOS • TempVoice' });
      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('tv_lock').setLabel('Lock').setEmoji('🔒').setStyle(ButtonStyle.Secondary),
        new ButtonBuilder().setCustomId('tv_unlock').setLabel('Unlock').setEmoji('🔓').setStyle(ButtonStyle.Secondary),
        new ButtonBuilder().setCustomId('tv_rename').setLabel('Rename').setEmoji('✏️').setStyle(ButtonStyle.Primary),
        new ButtonBuilder().setCustomId('tv_limit').setLabel('Limit').setEmoji('👥').setStyle(ButtonStyle.Primary),
        new ButtonBuilder().setCustomId('tv_claim').setLabel('Claim').setEmoji('👑').setStyle(ButtonStyle.Success)
      );
      return interaction.reply({ embeds: [embed], components: [row], flags: MessageFlags.Ephemeral });
    }

    if (interaction.isStringSelectMenu() && interaction.customId === 'roles_lang') {
      const lang = interaction.values[0];
      const ch = (k) => { const f = interaction.guild.channels.cache.find((c) => c.name.includes(k)); return f ? `<#${f.id}>` : `#${k}`; };
      const rl = (k) => { const f = interaction.guild.roles.cache.find((r) => r.name.includes(k)); return f ? `<@&${f.id}>` : k; };

      if (lang === 'ar') {
        const embed = new EmbedBuilder()
          .setColor(0x5865f2)
          .setTitle('🎭 الرتب واللغات')
          .setDescription('يمكنك تعديل لغاتك ورومات الألعاب في أي وقت من قسم القنوات والرتب في أعلى السيرفر\nاضغط على الزر بالأسفل لفتح رومات لعبة غضب الأثير')
          .addFields(
            { name: '🏅 دليل الرتب الكامل', value: `تعرّف على مزايا كل رتبة في ${ch('roles-info')}` },
            { name: '💎 مزايا داعمي السيرفر', value: `للتقديم على رتبة ${rl('Playtester')} افتح ${ch('boosters')}` }
          )
          .setFooter({ text: 'NIGHTGATE STUDIOS • Roles' });
        const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId('role_etherwrath').setLabel('⚔️ غضب الأثير').setStyle(ButtonStyle.Primary)
        );
        return interaction.reply({ embeds: [embed], components: [row], flags: MessageFlags.Ephemeral });
      }

      const rolesText = {
        es: `🎭 **Roles e Idiomas**\nCambia tus idiomas y juegos en **Channels & Roles**.\n• Guía: ${ch('roles-info')}\n• Boosters: ${ch('boosters')}`,
        fr: `🎭 **Rôles et Langues**\nModifiez vos langues et jeux dans **Channels & Roles**.\n• Guide : ${ch('roles-info')}\n• Boosters : ${ch('boosters')}`,
        de: `🎭 **Rollen & Sprachen**\nÄndere Sprachen und Spiele oben unter **Channels & Roles**.\n• Guide: ${ch('roles-info')}\n• Boosters: ${ch('boosters')}`,
        tr: `🎭 **Roller ve Diller**\nDillerinizi ve oyunlarınızı **Channels & Roles** bölümünden değiştirin.\n• Rehber: ${ch('roles-info')}\n• Boosters: ${ch('boosters')}`,
        ja: `🎭 **ロールと言語**\n**Channels & Roles** からいつでも変更できます。\n• ガイド: ${ch('roles-info')}\n• Boosters: ${ch('boosters')}`,
      };
      const embed = new EmbedBuilder()
        .setColor(0x5865f2)
        .setTitle('🎭 Roles & Languages')
        .setDescription(rolesText[lang] || `Customize your **24 languages** and games in **Channels & Roles**.\n• Guide: ${ch('roles-info')}\n• Boosters: ${ch('boosters')}`)
        .setFooter({ text: 'NIGHTGATE STUDIOS • Roles' });
      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('role_etherwrath').setLabel('⚔️ EtherWrath').setStyle(ButtonStyle.Primary)
      );
      return interaction.reply({ embeds: [embed], components: [row], flags: MessageFlags.Ephemeral });
    }

    if (interaction.isStringSelectMenu() && interaction.customId === 'general_lang') {
      const lang = interaction.values[0];
      const rulesCh = interaction.guild.channels.cache.find((c) => c.name.includes('rules'));
      const showCh = interaction.guild.channels.cache.find((c) => c.name.includes('showcase'));
      const botCh = interaction.guild.channels.cache.find((c) => c.name.includes('bot-commands'));
      const rM = rulesCh ? `<#${rulesCh.id}>` : '#rules';
      const sM = showCh ? `<#${showCh.id}>` : '#showcase';
      const bM = botCh ? `<#${botCh.id}>` : '#bot-commands';

      if (lang === 'ar') {
        const embed = new EmbedBuilder()
          .setColor(0x5865f2)
          .setTitle('💬 أهلاً بكم في الشات العام')
          .setDescription(`مرحباً بكم في ساحة النقاش الرئيسية للاستديو\nشاركوا الحديث عن الألعاب وتعرفوا على المجتمع\n\nراجع القوانين ${rM}\nشارك إبداعاتك في ${sM}\nاستخدم أوامر البوت في ${bM}`)
          .setFooter({ text: 'NIGHTGATE STUDIOS • الشات العام' });
        return interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
      }

      const genText = {
        es: `💬 **Bienvenidos al Chat General**\n¡Habla de juegos y conoce a la comunidad!\n• ${rM} • ${sM} • ${bM}`,
        fr: `💬 **Bienvenue dans le Chat Général**\nDiscutez de jeux et rencontrez la communauté !\n• ${rM} • ${sM} • ${bM}`,
        de: `💬 **Willkommen im Allgemeinen Chat**\nTauscht euch über Spiele aus!\n• ${rM} • ${sM} • ${bM}`,
        tr: `💬 **Genel Sohbete Hoş Geldiniz**\nOyunlar hakkında sohbet edin!\n• ${rM} • ${sM} • ${bM}`,
        ja: `💬 **ジェネラルチャットへようこそ**\nゲームについて語り合いましょう！\n• ${rM} • ${sM} • ${bM}`,
        pt: `💬 **Bem-vindos ao Chat Geral**\nConversem sobre jogos!\n• ${rM} • ${sM} • ${bM}`,
        ru: `💬 **Добро пожаловать в Общий чат**\nОбщайтесь об играх и знакомьтесь!\n• ${rM} • ${sM} • ${bM}`,
        ko: `💬 **일반 채팅방에 오신 것을 환영합니다**\n게임 이야기를 나눠보세요!\n• ${rM} • ${sM} • ${bM}`,
        zh: `💬 **欢迎来到综合聊天室**\n畅聊游戏，结识伙伴！\n• ${rM} • ${sM} • ${bM}`,
        it: `💬 **Benvenuti nella Chat Generale**\nParlate di giochi!\n• ${rM} • ${sM} • ${bM}`,
        nl: `💬 **Welkom in de Algemene Chat**\nPraat over games!\n• ${rM} • ${sM} • ${bM}`,
        pl: `💬 **Witamy na Czacie Ogólnym**\nRozmawiaj o grach!\n• ${rM} • ${sM} • ${bM}`,
        hi: `💬 **सामान्य चैट में आपका स्वागत है**\nगेम्स के बारे में बात करें!\n• ${rM} • ${sM} • ${bM}`,
        id: `💬 **Selamat Datang di Obrolan Umum**\nBahas game dan kenali komunitas!\n• ${rM} • ${sM} • ${bM}`,
        sv: `💬 **Välkommen till Allmän Chatt**\nPrata om spel!\n• ${rM} • ${sM} • ${bM}`,
        el: `💬 **Καλώς ήρθατε στο Γενικό Chat**\nΣυζητήστε για παιχνίδια!\n• ${rM} • ${sM} • ${bM}`,
        uk: `💬 **Ласкаво просимо до Загального чату**\nСпілкуйтеся про ігри!\n• ${rM} • ${sM} • ${bM}`,
        vi: `💬 **Chào mừng đến Chat chung**\nCùng trò chuyện về game!\n• ${rM} • ${sM} • ${bM}`,
        th: `💬 **ยินดีต้อนรับสู่แชททั่วไป**\nพูดคุยเรื่องเกมและทำความรู้จักกัน!\n• ${rM} • ${sM} • ${bM}`,
        tl: `💬 **Maligayang pagdating sa General Chat**\nMag-usap tungkol sa mga laro!\n• ${rM} • ${sM} • ${bM}`,
        ms: `💬 **Selamat datang ke Sembang Umum**\nBerbual tentang permainan!\n• ${rM} • ${sM} • ${bM}`,
        fa: `💬 **به چت عمومی خوش آمدید**\nدرباره بازی‌ها گفتگو کنید\n• ${rM} • ${sM} • ${bM}`
      };
      const text = genText[lang];
      if (!text) return;
      const embed = new EmbedBuilder().setColor(0x5865f2).setDescription(text).setFooter({ text: 'NIGHTGATE STUDIOS • Community' });
      return interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
    }

    if (interaction.isStringSelectMenu() && interaction.customId === 'ticket_lang') {
      const lang = interaction.values[0];
      const rulesCh = interaction.guild.channels.cache.find((c) => c.name.includes('rules'));
      const bugCh = interaction.guild.channels.cache.find((c) => c.name.includes('bug-reports'));
      const ewBugCh = interaction.guild.channels.cache.find((c) => c.name.includes('etherwrath-bugs'));
      const rM = rulesCh ? `<#${rulesCh.id}>` : '#rules';
      const bM = bugCh ? `<#${bugCh.id}>` : '#bug-reports';
      const eM = ewBugCh ? `<#${ewBugCh.id}>` : '#etherwrath-bugs';

      if (lang === 'ar') {
        const embed = new EmbedBuilder()
          .setColor(0xf5a623)
          .setTitle('🎫 الدعم الفني والتذاكر')
          .setDescription('هل تحتاج مساعدة أو تريد التواصل مع فريق الاستديو\nاضغط على زر فتح التذكرة بالأعلى لإنشاء روم دعم خاص\nيتم حفظ المحادثة تلقائياً عند الإغلاق')
          .addFields(
            { name: '📌 قبل فتح التذكرة', value: `راجع القوانين أولاً ${rM}\nلبلاغات الأخطاء العادية ${bM}\nلبلاغات أخطاء اللعبة ${eM}` }
          )
          .setFooter({ text: 'NIGHTGATE STUDIOS • الدعم الفني' });
        return interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
      }

      const ticketText = {
        es: `🎫 **Soporte y Tickets**\n¿Necesitas ayuda o contactar al equipo? Haz clic en **Open Ticket** arriba.\n• Revisa ${rM} y \`/faq\` primero\n• Bugs: ${bM} / ${eM}`,
        fr: `🎫 **Support & Tickets**\nBesoin d’aide ? Cliquez sur **Open Ticket** ci-dessus.\n• Consultez ${rM} et \`/faq\`\n• Bugs : ${bM} / ${eM}`,
        de: `🎫 **Support & Tickets**\nBrauchst du Hilfe? Klicke oben auf **Open Ticket**.\n• Lies zuerst ${rM} und \`/faq\`\n• Bugs: ${bM} / ${eM}`,
        tr: `🎫 **Destek & Ticket**\nYardıma mı ihtiyacınız var? Yukarıdaki **Open Ticket** butonuna tıklayın.\n• Önce ${rM} ve \`/faq\` kontrol edin\n• Hatalar: ${bM} / ${eM}`,
        ja: `🎫 **サポート＆チケット**\nお困りですか？上の **Open Ticket** ボタンを押してください。\n• 先に ${rM} と \`/faq\` を確認\n• バグ報告: ${bM} / ${eM}`,
        pt: `🎫 **Suporte e Tickets**\nPrecisa de ajuda? Clique em **Open Ticket** acima.\n• Veja ${rM} e \`/faq\`\n• Bugs: ${bM} / ${eM}`,
        ru: `🎫 **Поддержка и тикеты**\nНужна помощь? Нажмите **Open Ticket** выше.\n• Сначала проверьте ${rM} и \`/faq\`\n• Баги: ${bM} / ${eM}`,
        ko: `🎫 **지원 및 티켓**\n도움이 필요하신가요? 위의 **Open Ticket** 버튼을 누르세요.\n• 먼저 ${rM} 와 \`/faq\` 확인\n• 버그: ${bM} / ${eM}`,
        zh: `🎫 **支持与工单**\n需要帮助吗？点击上方 **Open Ticket** 开启私人工单。\n• 先查看 ${rM} 与 \`/faq\`\n• 反馈 Bug：${bM} / ${eM}`,
        it: `🎫 **Supporto e Ticket**\nHai bisogno di aiuto? Clicca **Open Ticket** sopra.\n• Controlla ${rM} e \`/faq\`\n• Bug: ${bM} / ${eM}`,
        nl: `🎫 **Ondersteuning & Tickets**\nHulp nodig? Klik hierboven op **Open Ticket**.\n• Bekijk ${rM} en \`/faq\`\n• Bugs: ${bM} / ${eM}`,
        pl: `🎫 **Wsparcie i Bilety**\nPotrzebujesz pomocy? Kliknij **Open Ticket** powyżej.\n• Sprawdź ${rM} i \`/faq\`\n• Błędy: ${bM} / ${eM}`,
        hi: `🎫 **सहायता और टिकट**\nमदद चाहिए? ऊपर **Open Ticket** पर क्लिक करें।\n• पहले ${rM} और \`/faq\` देखें\n• बग: ${bM} / ${eM}`,
        id: `🎫 **Dukungan & Tiket**\nButuh bantuan? Klik **Open Ticket** di atas.\n• Cek ${rM} dan \`/faq\`\n• Bug: ${bM} / ${eM}`,
        sv: `🎫 **Support & Tickets**\nBehöver du hjälp? Klicka på **Open Ticket** ovan.\n• Läs ${rM} och \`/faq\`\n• Buggar: ${bM} / ${eM}`,
        el: `🎫 **Υποστήριξη & Tickets**\nΧρειάζεστε βοήθεια; Πατήστε **Open Ticket** παραπάνω.\n• Δείτε ${rM} και \`/faq\`\n• Bugs: ${bM} / ${eM}`,
        uk: `🎫 **Підтримка і тікети**\nПотрібна допомога? Натисніть **Open Ticket** вище.\n• Спочатку перевірте ${rM} та \`/faq\`\n• Баги: ${bM} / ${eM}`,
        vi: `🎫 **Hỗ trợ & Phiếu**\nCần giúp đỡ? Nhấn **Open Ticket** ở trên.\n• Xem ${rM} và \`/faq\`\n• Lỗi: ${bM} / ${eM}`,
        th: `🎫 **ฝ่ายสนับสนุนและตั๋ว**\nต้องการความช่วยเหลือ? กด **Open Ticket** ด้านบน\n• ดู ${rM} และ \`/faq\`\n• แจ้งบั๊ก: ${bM} / ${eM}`,
        tl: `🎫 **Suporta at Tickets**\nKailangan ng tulong? Pindutin ang **Open Ticket** sa itaas.\n• Tingnan ang ${rM} at \`/faq\`\n• Bugs: ${bM} / ${eM}`,
        ms: `🎫 **Sokongan & Tiket**\nPerlukan bantuan? Klik **Open Ticket** di atas.\n• Semak ${rM} dan \`/faq\`\n• Pepijat: ${bM} / ${eM}`,
        fa: `🎫 **پشتیبانی و تیکت**\nنیاز به کمک دارید؟ روی **Open Ticket** در بالا کلیک کنید.\n• ابتدا ${rM} و \`/faq\` را ببینید\n• باگ‌ها: ${bM} / ${eM}`
      };
      const text = ticketText[lang];
      if (!text) return;
      const embed = new EmbedBuilder()
        .setColor(0xf5a623)
        .setDescription(text)
        .setFooter({ text: 'NIGHTGATE STUDIOS • Support System' });
      return interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
    }

    if (interaction.isStringSelectMenu() && interaction.customId === 'rules_lang') {
      const lang = interaction.values[0];
      const rulesByLang = {
        ar: {
          title: '📜 NIGHTGATE STUDIOS — قوانين السيرفر',
          fields: [
            { name: '1. الاحترام المتبادل', value: 'احترم جميع الأعضاء واللاعبين والمطورين. يُمنع التنمر أو الإساءة.' },
            { name: '2. الالتزام بمحتوى الرومات', value: 'استخدم كل روم للغرض المخصص له (الأفكار، البلاغات، الشات).' },
            { name: '3. يمنع السبام والإعلانات', value: 'يُمنع تكرار الرسائل أو نشر روابط سيرفرات أخرى بدون إذن.' },
            { name: '4. النقد البناء', value: 'نرحب بأفكاركم! اجعلوا ملاحظات الألعاب وبلاغات الأخطاء واضحة وبناءة.' },
            { name: '5. قوانين ديسكورد', value: 'تُطبق شروط خدمة وإرشادات مجتمع ديسكورد في جميع الأوقات.' }
          ]
        },
        es: {
          title: '📜 NIGHTGATE STUDIOS — Reglas del Servidor',
          fields: [
            { name: '1. Sé respetuoso', value: 'Trata a todos los miembros y desarrolladores con respeto. Cero acoso o toxicidad.' },
            { name: '2. Mantén el tema del canal', value: 'Usa cada canal para su propósito (sugerencias, bugs, chat).' },
            { name: '3. Sin spam ni autopromoción', value: 'No hagas spam ni publiques enlaces de otros servidores sin permiso.' },
            { name: '4. Crítica constructiva', value: '¡Nos encantan tus ideas! Mantén tus comentarios claros y constructivos.' },
            { name: '5. Sigue los TdS de Discord', value: 'Se aplican los Términos de Servicio y Normas de la Comunidad de Discord.' }
          ]
        },
        fr: {
          title: '📜 NIGHTGATE STUDIOS — Règlement du Serveur',
          fields: [
            { name: '1. Soyez respectueux', value: 'Traitez tous les membres et développeurs avec respect. Aucun harcèlement.' },
            { name: '2. Respectez les salons', value: 'Utilisez chaque salon pour son sujet (suggestions, bugs, discussion).' },
            { name: '3. Pas de spam ni de pub', value: 'Ne spammez pas et ne partagez pas de liens sans autorisation.' },
            { name: '4. Retours constructifs', value: 'Vos idées sont les bienvenues ! Restez clairs et constructifs.' },
            { name: '5. Respectez les CGU Discord', value: 'Les conditions d’utilisation de Discord s’appliquent à tout moment.' }
          ]
        },
        de: {
          title: '📜 NIGHTGATE STUDIOS — Serverregeln',
          fields: [
            { name: '1. Sei respektvoll', value: 'Behandle alle Mitglieder und Entwickler mit Respekt. Keine Beleidigungen.' },
            { name: '2. Bleib beim Thema', value: 'Nutze jeden Kanal für seinen Zweck (Ideen, Bugs, Chat).' },
            { name: '3. Kein Spam / Eigenwerbung', value: 'Kein Spam und keine Werbung für fremde Server ohne Erlaubnis.' },
            { name: '4. Konstruktives Feedback', value: 'Wir freuen uns über Feedback – bleib sachlich und hilfreich.' },
            { name: '5. Discord-Richtlinien', value: 'Die Nutzungsbedingungen von Discord gelten jederzeit.' }
          ]
        },
        tr: {
          title: '📜 NIGHTGATE STUDIOS — Sunucu Kuralları',
          fields: [
            { name: '1. Saygılı Olun', value: 'Tüm üyelere ve geliştiricilere saygılı davranın. Hakaret ve toksiklik yasaktır.' },
            { name: '2. Kanalları Amacına Uygun Kullanın', value: 'Öneriler, hata bildirimleri ve sohbet için doğru kanalları kullanın.' },
            { name: '3. Spam ve Reklam Yasaktır', value: 'İzinsiz başka sunucu linkleri paylaşmayın veya spam yapmayın.' },
            { name: '4. Yapıcı Geri Bildirim', value: 'Fikirlerinizi seviyoruz! Geri bildirimlerinizi açık ve yapıcı tutun.' },
            { name: '5. Discord Kuralları', value: 'Discord Hizmet Şartları her zaman geçerlidir.' }
          ]
        },
        ja: {
          title: '📜 NIGHTGATE STUDIOS — サーバールール',
          fields: [
            { name: '1. 礼儀を守る', value: 'すべてのメンバーと開発者に敬意を持って接してください。' },
            { name: '2. チャンネルの話題を守る', value: '提案、バグ報告、雑談など適切なチャンネルを使用してください。' },
            { name: '3. スパム・宣伝禁止', value: '許可なく他のサーバーのリンクを貼ったりスパムしないでください。' },
            { name: '4. 建設的なフィードバック', value: 'ご意見やバグ報告は分かりやすく建設的にお願いします。' },
            { name: '5. Discord利用規約の遵守', value: '常にDiscordの利用規約とコミュニティガイドラインが適用されます。' }
          ]
        },
        pt: {
          title: '📜 NIGHTGATE STUDIOS — Regras do Servidor',
          fields: [
            { name: '1. Seja respeitoso', value: 'Trate todos com respeito. Sem assédio ou toxicidade.' },
            { name: '2. Mantenha o foco do canal', value: 'Use cada canal para seu propósito.' },
            { name: '3. Sem spam ou divulgação', value: 'Não faça spam nem envie links sem permissão.' },
            { name: '4. Feedback construtivo', value: 'Mantenha sugestões e relatos de bugs claros.' },
            { name: '5. Siga os Termos do Discord', value: 'Os Termos de Serviço do Discord aplicam-se sempre.' }
          ]
        },
        ru: {
          title: '📜 NIGHTGATE STUDIOS — Правила сервера',
          fields: [
            { name: '1. Будьте вежливы', value: 'Уважайте всех участников и разработчиков.' },
            { name: '2. Соблюдайте тематику каналов', value: 'Используйте каналы по их назначению.' },
            { name: '3. Без спама и рекламы', value: 'Запрещен спам и реклама сторонних серверов.' },
            { name: '4. Конструктивный фидбек', value: 'Описывайте идеи и баги четко и вежливо.' },
            { name: '5. Правила Discord', value: 'Соблюдайте Условия использования Discord.' }
          ]
        },
        ko: {
          title: '📜 NIGHTGATE STUDIOS — 서버 규칙',
          fields: [
            { name: '1. 서로 존중하기', value: '모든 멤버와 개발자를 존중해 주세요.' },
            { name: '2. 채널 주제 지키기', value: '각 채널의 목적에 맞게 이용해 주세요.' },
            { name: '3. 스팸 및 홍보 금지', value: '허가 없는 홍보나 도배를 금지합니다.' },
            { name: '4. 건설적인 피드백', value: '아이디어와 버그 제보는 명확하게 작성해 주세요.' },
            { name: '5. Discord 약관 준수', value: 'Discord 서비스 약관이 항상 적용됩니다.' }
          ]
        },
        zh: {
          title: '📜 NIGHTGATE STUDIOS — 服务器规则',
          fields: [
            { name: '1. 互相尊重', value: '尊重所有成员和开发者，禁止骚扰或恶意攻击。' },
            { name: '2. 按频道主题发言', value: '请在对应频道发布建议、错误报告或聊天。' },
            { name: '3. 禁止刷屏和广告', value: '未经允许禁止刷屏或宣传其他服务器。' },
            { name: '4. 建设性反馈', value: '请清晰、有建设性地反馈游戏问题和建议。' },
            { name: '5. 遵守 Discord 条款', value: '任何时候都需遵守 Discord 服务条款。' }
          ]
        },
        it: {
          title: '📜 NIGHTGATE STUDIOS — Regole del Server',
          fields: [
            { name: '1. Sii rispettoso', value: 'Tratta tutti con rispetto. Nessuna molestia o tossicità.' },
            { name: '2. Rispetta i canali', value: 'Usa ogni canale per il suo scopo.' },
            { name: '3. Niente spam o autopromozione', value: 'Non fare spam né pubblicare link senza permesso.' },
            { name: '4. Feedback costruttivo', value: 'Mantieni chiari i suggerimenti e le segnalazioni.' },
            { name: '5. Termini di Discord', value: 'Si applicano sempre i Termini di Servizio di Discord.' }
          ]
        },
        nl: {
          title: '📜 NIGHTGATE STUDIOS — Serverregels',
          fields: [
            { name: '1. Wees respectvol', value: 'Behandel iedereen met respect. Geen intimidatie.' },
            { name: '2. Blijf on-topic', value: 'Gebruik elk kanaal waarvoor het bedoeld is.' },
            { name: '3. Geen spam of zelfpromotie', value: 'Geen spam of reclame zonder toestemming.' },
            { name: '4. Constructieve feedback', value: 'Houd ideeën en bugrapporten duidelijk.' },
            { name: '5. Discord-voorwaarden', value: 'De servicevoorwaarden van Discord zijn altijd van toepassing.' }
          ]
        },
        pl: {
          title: '📜 NIGHTGATE STUDIOS — Zasady Serwera',
          fields: [
            { name: '1. Bądź kulturalny', value: 'Traktuj wszystkich z szacunkiem.' },
            { name: '2. Trzymaj się tematu', value: 'Używaj kanałów zgodnie z ich przeznaczeniem.' },
            { name: '3. Zakaz spamu i reklam', value: 'Nie spamuj ani nie reklamuj innych serwerów.' },
            { name: '4. Konstruktywne opinie', value: 'Zgłaszaj błędy i pomysły w jasny sposób.' },
            { name: '5. Regulamin Discord', value: 'Zawsze obowiązuje regulamin Discorda.' }
          ]
        },
        hi: {
          title: '📜 NIGHTGATE STUDIOS — सर्वर नियम',
          fields: [
            { name: '1. सम्मानजनक रहें', value: 'सभी सदस्यों और डेवलपर्स का सम्मान करें।' },
            { name: '2. विषय पर रहें', value: 'प्रत्येक चैनल का उपयोग उसके उद्देश्य के अनुसार करें।' },
            { name: '3. स्पैम या प्रचार नहीं', value: 'बिना अनुमति के स्पैम या विज्ञापन न करें।' },
            { name: '4. रचनात्मक प्रतिक्रिया', value: 'गेम के सुझाव और बग रिपोर्ट स्पष्ट रखें।' },
            { name: '5. Discord नियम', value: 'Discord की सेवा की शर्तें हमेशा लागू होती हैं।' }
          ]
        },
        id: {
          title: '📜 NIGHTGATE STUDIOS — Aturan Server',
          fields: [
            { name: '1. Saling Menghormati', value: 'Hormati semua anggota dan pengembang.' },
            { name: '2. Sesuai Topik Channel', value: 'Gunakan setiap channel sesuai fungsinya.' },
            { name: '3. Dilarang Spam / Promosi', value: 'Jangan spam atau promosi tanpa izin.' },
            { name: '4. Masukan Konstruktif', value: 'Sampaikan ide dan laporan bug dengan jelas.' },
            { name: '5. Patuhi ToS Discord', value: 'Ketentuan Layanan Discord selalu berlaku.' }
          ]
        },
        sv: {
          title: '📜 NIGHTGATE STUDIOS — Serverregler',
          fields: [
            { name: '1. Var respektfull', value: 'Behandla alla medlemmar och utvecklare med respekt.' },
            { name: '2. Håll dig till ämnet', value: 'Använd varje kanal för sitt syfte.' },
            { name: '3. Ingen spam eller reklam', value: 'Spamma inte och gör inte reklam utan tillstånd.' },
            { name: '4. Konstruktiv feedback', value: 'Håll spelidéer och buggrapporter tydliga.' },
            { name: '5. Följ Discords villkor', value: 'Discords användarvillkor gäller alltid.' }
          ]
        },
        el: {
          title: '📜 NIGHTGATE STUDIOS — Κανόνες Διακομιστή',
          fields: [
            { name: '1. Σεβασμός', value: 'Συμπεριφερθείτε με σεβασμό σε όλα τα μέλη.' },
            { name: '2. Εντός θέματος', value: 'Χρησιμοποιείτε κάθε κανάλι για τον σκοπό του.' },
            { name: '3. Όχι spam ή διαφήμιση', value: 'Μην κάνετε spam ή διαφήμιση χωρίς άδεια.' },
            { name: '4. Εποικοδομητικά σχόλια', value: 'Κρατήστε τις αναφορές σφαλμάτων ξεκάθαρες.' },
            { name: '5. Όροι Discord', value: 'Ισχύουν πάντα οι Όροι Παροχής Υπηρεσιών του Discord.' }
          ]
        },
        uk: {
          title: '📜 NIGHTGATE STUDIOS — Правила сервера',
          fields: [
            { name: '1. Будьте ввічливими', value: 'Поважайте всіх учасників і розробників.' },
            { name: '2. Дотримуйтесь теми', value: 'Використовуйте канали за їхнім призначенням.' },
            { name: '3. Без спаму та реклами', value: 'Заборонено спам і рекламу без дозволу.' },
            { name: '4. Конструктивний фідбек', value: 'Описуйте ідеї та баги чітко й ввічливо.' },
            { name: '5. Правила Discord', value: 'Умови використання Discord діють завжди.' }
          ]
        },
        vi: {
          title: '📜 NIGHTGATE STUDIOS — Nội quy máy chủ',
          fields: [
            { name: '1. Tôn trọng mọi người', value: 'Tôn trọng tất cả thành viên và nhà phát triển.' },
            { name: '2. Đúng chủ đề kênh', value: 'Sử dụng từng kênh đúng mục đích.' },
            { name: '3. Không spam / quảng cáo', value: 'Không spam hoặc quảng cáo khi chưa được phép.' },
            { name: '4. Góp ý xây dựng', value: 'Chia sẻ ý tưởng và báo lỗi rõ ràng.' },
            { name: '5. Tuân thủ Discord ToS', value: 'Luôn tuân thủ Điều khoản dịch vụ của Discord.' }
          ]
        },
        th: {
          title: '📜 NIGHTGATE STUDIOS — กฎของเซิร์ฟเวอร์',
          fields: [
            { name: '1. เคารพซึ่งกันและกัน', value: 'ปฏิบัติต่อสมาชิกและทีมพัฒนาด้วยความเคารพ' },
            { name: '2. ใช้ห้องให้ตรงหัวข้อ', value: 'ใช้แต่ละห้องตามวัตถุประสงค์' },
            { name: '3. ห้ามสแปมหรือโฆษณา', value: 'ห้ามสแปมหรือโปรโมตโดยไม่ได้รับอนุญาต' },
            { name: '4. ข้อเสนอแนะเชิงสร้างสรรค์', value: 'แจ้งบั๊กและเสนอไอเดียอย่างชัดเจน' },
            { name: '5. ปฏิบัติตามข้อกำหนด Discord', value: 'เคารพกฎของ Discord เสมอ' }
          ]
        },
        tl: {
          title: '📜 NIGHTGATE STUDIOS — Mga Patakaran',
          fields: [
            { name: '1. Maging magalang', value: 'Igalang ang lahat ng miyembro at developer.' },
            { name: '2. Sumunod sa paksa ng channel', value: 'Gamitin ang bawat channel para sa layunin nito.' },
            { name: '3. Walang spam o self-promo', value: 'Bawal ang spam o pag-advertise nang walang pahintulot.' },
            { name: '4. Makabuluhang feedback', value: 'Maging malinaw sa mga ideya at bug report.' },
            { name: '5. Sundin ang Discord ToS', value: 'Laging sundin ang patakaran ng Discord.' }
          ]
        },
        ms: {
          title: '📜 NIGHTGATE STUDIOS — Peraturan Pelayan',
          fields: [
            { name: '1. Hormat-menghormati', value: 'Hormati semua ahli dan pembangun.' },
            { name: '2. Ikut topik saluran', value: 'Gunakan setiap saluran mengikut tujuannya.' },
            { name: '3. Tiada spam atau iklan', value: 'Dilarang spam atau iklan tanpa kebenaran.' },
            { name: '4. Maklum balas membina', value: 'Kongsi idea dan laporan pepijat dengan jelas.' },
            { name: '5. Patuhi ToS Discord', value: 'Syarat Perkhidmatan Discord sentiasa terpakai.' }
          ]
        },
        fa: {
          title: '📜 NIGHTGATE STUDIOS — قوانین سرور',
          fields: [
            { name: '1. احترام متقابل', value: 'به همه اعضا و توسعه‌دهندگان احترام بگذارید.' },
            { name: '2. رعایت موضوع کانال‌ها', value: 'از هر کانال برای هدف خودش استفاده کنید.' },
            { name: '3. ممنوعیت اسپم و تبلیغات', value: 'اسپم و تبلیغ بدون اجازه ممنوع است.' },
            { name: '4. بازخورد سازنده', value: 'ایده‌ها و گزارش باگ‌ها را واضح بیان کنید.' },
            { name: '5. قوانین دیسکورد', value: 'همیشه از قوانین دیسکورد پیروی کنید.' }
          ]
        }
      };

      const data = rulesByLang[lang];
      if (!data) return;
      const embed = new EmbedBuilder().setColor(0xf5a623).setTitle(data.title).addFields(data.fields).setFooter({ text: 'NIGHTGATE STUDIOS' });
      return interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
    }

    if (interaction.isStringSelectMenu() && interaction.customId === 'select_languages') {
      const selected = interaction.values;
      const allLangRoles = interaction.guild.roles.cache.filter((r) =>
        ['🇸🇦 Arabic', '🇬🇧 English', '🇪🇸 Español', '🇫🇷 Français', '🇩🇪 Deutsch', '🇹🇷 Türkçe', '🇯🇵 日本語', '🇵🇹 Português', '🇷🇺 Русский', '🇰🇷 한국어', '🇨🇳 中文', '🇮🇹 Italiano', '🇳🇱 Nederlands', '🇵🇱 Polski', '🇮🇳 हिन्दी', '🇮🇩 Indonesia', '🇸🇪 Svenska', '🇬🇷 Ελληνικά', '🇺🇦 Українська'].includes(r.name)
      );

      for (const [, role] of allLangRoles) {
        if (selected.includes(role.name)) {
          if (!interaction.member.roles.cache.has(role.id)) await interaction.member.roles.add(role);
        } else {
          if (interaction.member.roles.cache.has(role.id)) await interaction.member.roles.remove(role);
        }
      }

      return interaction.reply({
        content: selected.length
          ? `Updated your languages: **${selected.join(', ')}** ✅`
          : 'Removed all language roles.',
        flags: MessageFlags.Ephemeral,
      });
    }

    if (interaction.isButton()) {
      // Auto-translate #about and #roles-info by user's Discord account language
      if (interaction.customId === 'auto_about') {
        const code = (interaction.locale || 'en').split('-')[0].toLowerCase();
        const aboutMap = {
          ar: '🏰 **حول NIGHTGATE STUDIOS**\nأهلاً بكم في السيرفر الرسمي لاستديو **NIGHTGATE STUDIOS**!\n• **24 لغة:** اختر لغتك من **Channels & Roles**.\n• **EtherWrath:** أخبار، نقاش، منتديات أفكار وبلاغات.\n• **TempVoice:** ادخل **➕・Join to Create** لإنشاء رومك الصوتي الخاص.\n• **الدعم:** افتح تذكرة في `#🎫・support-tickets` أو اضغط يمين على أي رسالة → **Apps → Report Message**.\n• **الأوامر:** اكتب `/help` لعرض جميع الأوامر الـ 20.',
          es: '🏰 **Sobre NIGHTGATE STUDIOS**\n¡Bienvenido al servidor oficial! 24 idiomas en **Channels & Roles**, canales de **EtherWrath**, salas **TempVoice**, soporte por tickets y `/help` con 20 comandos.',
          fr: '🏰 **À propos de NIGHTGATE STUDIOS**\nBienvenue sur le serveur officiel ! 24 langues dans **Channels & Roles**, salons **EtherWrath**, **TempVoice**, tickets et `/help` (20 commandes).',
          de: '🏰 **Über NIGHTGATE STUDIOS**\nWillkommen! 24 Sprachen in **Channels & Roles**, **EtherWrath**-Kanäle, **TempVoice**, Tickets und `/help` (20 Befehle).',
          tr: '🏰 **NIGHTGATE STUDIOS Hakkında**\nHoş geldiniz! **Channels & Roles** içinde 24 dil, **EtherWrath** kanalları, **TempVoice**, ticket desteği ve `/help` (20 komut).',
          ja: '🏰 **NIGHTGATE STUDIOS について**\n公式サーバーへようこそ！**Channels & Roles** に24言語、**EtherWrath** チャンネル、**TempVoice**、チケット、`/help`（20コマンド）。',
        };
        const text = aboutMap[code] || '🏰 **About NIGHTGATE STUDIOS**\nWelcome to the official server! 24 languages in **Channels & Roles**, **EtherWrath** channels, **TempVoice**, support tickets, and `/help` (20 commands).';
        return interaction.reply({ content: text, flags: MessageFlags.Ephemeral });
      }

      if (interaction.customId === 'auto_roles_info') {
        const code = (interaction.locale || 'en').split('-')[0].toLowerCase();
        const rolesMap = {
          ar: '🏅 **دليل رتب NIGHTGATE STUDIOS**\n• **👑 Founder:** قائد الاستديو والسيرفر\n• **🤝 Co-Founder:** مساعد القائد والإدارة العليا\n• **📋 Studio Manager:** مدير الاستديو للمساعدة في الإدارة\n• **🛡️ Admin:** مسؤول السيرفر\n• **🔨 Moderator:** مشرف الحماية والنظام\n• **💻 Developer / 🎨 Artist:** فريق التطوير والتصميم\n• **🎮 Playtester:** حصري للـ Boosters لاختبار **EtherWrath**\n• **⭐ VIP:** الداعمون المميزون\n• **⚔️ EtherWrath Player:** يفتح رومات اللعبة\n• **👤 Member:** جميع الأعضاء\n• **🤖 Bots:** البوتات الرسمية',
          es: '🏅 **Guía de Roles**\nFounder, Co-Founder, Studio Manager, Admin, Moderator, Developer, Artist, Playtester (Boosters), VIP, EtherWrath Player, Member, Bots.',
          fr: '🏅 **Guide des Rôles**\nFounder, Co-Founder, Studio Manager, Admin, Moderator, Developer, Artist, Playtester (Boosters), VIP, EtherWrath Player, Member, Bots.',
          de: '🏅 **Rollenübersicht**\nFounder, Co-Founder, Studio Manager, Admin, Moderator, Developer, Artist, Playtester (Boosters), VIP, EtherWrath Player, Member, Bots.',
          tr: '🏅 **Rol Rehberi**\nFounder, Co-Founder, Studio Manager, Admin, Moderator, Developer, Artist, Playtester (Boosters), VIP, EtherWrath Player, Member, Bots.',
          ja: '🏅 **ロールガイド**\nFounder, Co-Founder, Studio Manager, Admin, Moderator, Developer, Artist, Playtester (Boosters), VIP, EtherWrath Player, Member, Bots.',
        };
        const text = rolesMap[code] || '🏅 **Roles Guide**\nFounder, Co-Founder, Studio Manager, Admin, Moderator, Developer, Artist, Playtester (Boosters), VIP, EtherWrath Player, Member, Bots.';
        return interaction.reply({ content: text, flags: MessageFlags.Ephemeral });
      }

      // TempVoice control panel buttons
      if (interaction.customId.startsWith('tv_')) {
        const vc = interaction.member.voice?.channel;
        if (!vc || !tempVoiceRooms.has(vc.id)) {
          return interaction.reply({ content: 'Join a temporary voice room first!', flags: MessageFlags.Ephemeral });
        }
        const ownerId = tempVoiceRooms.get(vc.id);

        if (interaction.customId === 'tv_claim') {
          if (vc.members.has(ownerId)) {
            return interaction.reply({ content: 'The owner is still in this room!', flags: MessageFlags.Ephemeral });
          }
          tempVoiceRooms.set(vc.id, interaction.user.id);
          return interaction.reply({ content: `👑 You are now the owner of **${vc.name}**!`, flags: MessageFlags.Ephemeral });
        }

        if (ownerId !== interaction.user.id) {
          return interaction.reply({ content: 'Only the room owner can use this button.', flags: MessageFlags.Ephemeral });
        }

        if (interaction.customId === 'tv_lock') {
          await vc.permissionOverwrites.edit(interaction.guild.roles.everyone, { Connect: false });
          return interaction.reply({ content: '🔒 Room locked!', flags: MessageFlags.Ephemeral });
        }
        if (interaction.customId === 'tv_unlock') {
          await vc.permissionOverwrites.edit(interaction.guild.roles.everyone, { Connect: null });
          return interaction.reply({ content: '🔓 Room unlocked!', flags: MessageFlags.Ephemeral });
        }
        if (interaction.customId === 'tv_rename') {
          const modal = new ModalBuilder().setCustomId('tv_rename_modal').setTitle('✏️ Rename Voice Room');
          modal.addComponents(
            new ActionRowBuilder().addComponents(
              new TextInputBuilder().setCustomId('tv_new_name').setLabel('New room name').setStyle(TextInputStyle.Short).setRequired(true)
            )
          );
          return interaction.showModal(modal);
        }
        if (interaction.customId === 'tv_limit') {
          const modal = new ModalBuilder().setCustomId('tv_limit_modal').setTitle('👥 Set User Limit');
          modal.addComponents(
            new ActionRowBuilder().addComponents(
              new TextInputBuilder().setCustomId('tv_new_limit').setLabel('User limit (0 = unlimited, max 99)').setStyle(TextInputStyle.Short).setRequired(true)
            )
          );
          return interaction.showModal(modal);
        }
      }

      // Open Playtester application modal (Server Boosters only!)
      if (interaction.customId === 'apply_playtester') {
        const isBooster = Boolean(interaction.member.premiumSince);
        const isAdmin = interaction.member.permissions.has(PermissionFlagsBits.Administrator);
        if (!isBooster && !isAdmin) {
          return interaction.reply({
            content: '💎 This application is exclusive to **Server Boosters** only! Boost **NIGHTGATE STUDIOS** to apply for **Playtester**.\nهذا الطلب حصري لداعمي السيرفر (**Server Boosters**) فقط!',
            flags: MessageFlags.Ephemeral,
          });
        }

        const modal = new ModalBuilder()
          .setCustomId('playtest_modal')
          .setTitle('🎮 Playtester Application | طلب اختبار اللعبة');

        modal.addComponents(
          new ActionRowBuilder().addComponents(
            new TextInputBuilder()
              .setCustomId('pt_device')
              .setLabel('Your Device / الجهاز (PC, Mobile, etc.)')
              .setStyle(TextInputStyle.Short)
              .setRequired(true)
          ),
          new ActionRowBuilder().addComponents(
            new TextInputBuilder()
              .setCustomId('pt_exp')
              .setLabel('Testing Experience / خبرتك في اختبار الألعاب')
              .setStyle(TextInputStyle.Paragraph)
              .setRequired(true)
          ),
          new ActionRowBuilder().addComponents(
            new TextInputBuilder()
              .setCustomId('pt_reason')
              .setLabel('Why do you want to test EtherWrath?')
              .setStyle(TextInputStyle.Paragraph)
              .setRequired(true)
          )
        );
        return interaction.showModal(modal);
      }

      // Approve / Reject Playtester application
      if (interaction.customId.startsWith('pt_approve_') || interaction.customId.startsWith('pt_reject_')) {
        if (!interaction.member.permissions.has(PermissionFlagsBits.ManageRoles)) {
          return interaction.reply({ content: 'Staff only.', flags: MessageFlags.Ephemeral });
        }
        const isApprove = interaction.customId.startsWith('pt_approve_');
        const userId = interaction.customId.replace(isApprove ? 'pt_approve_' : 'pt_reject_', '');
        const target = await interaction.guild.members.fetch(userId).catch(() => null);

        if (isApprove && target) {
          const role = interaction.guild.roles.cache.find((r) => r.name.includes('Playtester'));
          if (role) await target.roles.add(role).catch(() => {});
          await target.send('🎉 Congratulations! Your **NIGHTGATE STUDIOS Playtester** application was **approved**!').catch(() => {});
        } else if (!isApprove && target) {
          await target.send('Thank you for applying! Unfortunately, your **Playtester** application was not accepted this time.').catch(() => {});
        }

        const updatedEmbed = EmbedBuilder.from(interaction.message.embeds[0])
          .setColor(isApprove ? 0x2ed573 : 0xe74c3c)
          .addFields({ name: 'Status', value: `${isApprove ? '✅ Approved' : '❌ Rejected'} by ${interaction.user.tag}` });

        return interaction.update({ embeds: [updatedEmbed], components: [] });
      }

      if (interaction.customId === 'open_ticket') {
        const cleanName = interaction.user.username.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 15) || interaction.user.id;
        const channelName = `ticket-${cleanName}`;
        const existing = interaction.guild.channels.cache.find((c) => c.name === channelName);
        if (existing) {
          return interaction.reply({ content: `You already have an open ticket: ${existing}`, flags: MessageFlags.Ephemeral });
        }

        const adminRole = interaction.guild.roles.cache.find((r) => r.name.includes('Admin'));
        const modRole = interaction.guild.roles.cache.find((r) => r.name.includes('Moderator'));
        const overwrites = [
          { id: interaction.guild.roles.everyone.id, deny: [PermissionFlagsBits.ViewChannel] },
          { id: interaction.user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory] },
          { id: interaction.client.user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ManageChannels] },
        ];
        if (adminRole) overwrites.push({ id: adminRole.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] });
        if (modRole) overwrites.push({ id: modRole.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] });

        const ticketChannel = await interaction.guild.channels.create({
          name: channelName,
          type: ChannelType.GuildText,
          parent: interaction.channel.parentId,
          permissionOverwrites: overwrites,
        });

        const embed = new EmbedBuilder()
          .setColor(0xf5a623)
          .setTitle('🎫 NIGHTGATE STUDIOS — Support Ticket')
          .setDescription(`Welcome ${interaction.user}! Please describe your issue or question and our team will assist you shortly.`)
          .setTimestamp();
        const closeRow = new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId('close_ticket').setLabel('🔒 Close Ticket').setStyle(ButtonStyle.Danger)
        );
        await ticketChannel.send({ content: `${interaction.user}`, embeds: [embed], components: [closeRow] });
        return interaction.reply({ content: `Ticket created: ${ticketChannel}`, flags: MessageFlags.Ephemeral });
      }

      if (interaction.customId === 'close_ticket') {
        await interaction.reply({ content: '🔒 Saving transcript and closing ticket in 3 seconds...' });
        try {
          const messages = await interaction.channel.messages.fetch({ limit: 100 });
          const sorted = [...messages.values()].reverse();
          const lines = sorted.map((m) => {
            const time = new Date(m.createdTimestamp).toISOString();
            const content = m.content || (m.embeds.length ? `[Embed: ${m.embeds[0].title ?? ''}]` : '[Attachment/Component]');
            return `[${time}] ${m.author.tag}: ${content}`;
          });
          const transcript = Buffer.from(
            `NIGHTGATE STUDIOS — Ticket Transcript: #${interaction.channel.name}\nClosed by: ${interaction.user.tag}\n\n${lines.join('\n')}`,
            'utf8'
          );
          const logCh = interaction.guild.channels.cache.find((c) => c.name.includes('mod-logs') && c.isTextBased());
          if (logCh) {
            await logCh.send({
              content: `📄 **Ticket Transcript:** \`#${interaction.channel.name}\` (Closed by ${interaction.user.tag})`,
              files: [{ attachment: transcript, name: `${interaction.channel.name}-transcript.txt` }],
            });
          }
        } catch (err) {
          console.error('[ERROR] Transcript save failed:', err);
        }
        setTimeout(() => interaction.channel.delete().catch(() => {}), 3000);
        return;
      }

      const roleMap = {
        role_etherwrath: 'EtherWrath Player',
      };
      const targetName = roleMap[interaction.customId];
      if (!targetName) return;

      const role = interaction.guild.roles.cache.find((r) => r.name.includes(targetName));
      if (!role) {
        return interaction.reply({ content: 'Role not found.', flags: MessageFlags.Ephemeral });
      }

      const hasRole = interaction.member.roles.cache.has(role.id);
      if (hasRole) {
        await interaction.member.roles.remove(role);
        return interaction.reply({ content: `Removed role **${role.name}**.`, flags: MessageFlags.Ephemeral });
      } else {
        await interaction.member.roles.add(role);
        return interaction.reply({ content: `Added role **${role.name}**!`, flags: MessageFlags.Ephemeral });
      }
    }

    if (!interaction.isChatInputCommand() && !interaction.isMessageContextMenuCommand()) return;

    const command = interaction.client.commands.get(interaction.commandName);
    if (!command) {
      console.error(`[ERROR] No command matching ${interaction.commandName} was found.`);
      return;
    }

    try {
      await command.execute(interaction);
    } catch (error) {
      console.error(`[ERROR] Error executing /${interaction.commandName}:`, error);
      const reply = {
        content: 'An error occurred while executing this command.',
        flags: MessageFlags.Ephemeral,
      };
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(reply);
      } else {
        await interaction.reply(reply);
      }
    }
  },
};
