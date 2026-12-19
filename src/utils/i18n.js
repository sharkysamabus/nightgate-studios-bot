const helpStrings = {
  en: { title: '📖 NIGHTGATE STUDIOS — Help Center', desc: 'Click a category below to view all available commands!', util: '🛠️ Utility (8)', mod: '🔨 Moderation (7)', admin: '👑 Admin (3)' },
  ar: { title: '📖 NIGHTGATE STUDIOS — مركز المساعدة', desc: 'اضغط على أحد الأقسام بالأسفل لعرض جميع الأوامر المتاحة.\nللإبلاغ عن أي رسالة: اضغط بالزر الأيمن ← Apps ← Report Message', util: '🛠️ عامة (8)', mod: '🔨 إشراف (7)', admin: '👑 إدارة (3)' },
  es: { title: '📖 NIGHTGATE STUDIOS — Ayuda', desc: '¡Haz clic en una categoría para ver los comandos disponibles!', util: '🛠️ Utilidad (8)', mod: '🔨 Moderación (7)', admin: '👑 Admin (3)' },
  fr: { title: '📖 NIGHTGATE STUDIOS — Aide', desc: 'Cliquez sur une catégorie pour voir les commandes disponibles !', util: '🛠️ Utilité (8)', mod: '🔨 Modération (7)', admin: '👑 Admin (3)' },
  de: { title: '📖 NIGHTGATE STUDIOS — Hilfe', desc: 'Klicke auf eine Kategorie, um alle Befehle zu sehen!', util: '🛠️ Tools (8)', mod: '🔨 Moderation (7)', admin: '👑 Admin (3)' },
  tr: { title: '📖 NIGHTGATE STUDIOS — Yardım', desc: 'Tüm komutları görmek için aşağıdan bir kategori seçin!', util: '🛠️ Araçlar (8)', mod: '🔨 Moderasyon (7)', admin: '👑 Yönetim (3)' },
  ja: { title: '📖 NIGHTGATE STUDIOS — ヘルプ', desc: '下のカテゴリをクリックしてコマンド一覧を表示します！', util: '🛠️ 便利 (8)', mod: '🔨 管理 (7)', admin: '👑 運営 (3)' },
  pt: { title: '📖 NIGHTGATE STUDIOS — Ajuda', desc: 'Clique em uma categoria abaixo para ver os comandos!', util: '🛠️ Utilidade (8)', mod: '🔨 Moderação (7)', admin: '👑 Admin (3)' },
  ru: { title: '📖 NIGHTGATE STUDIOS — Помощь', desc: 'Нажмите на категорию ниже, чтобы увидеть команды!', util: '🛠️ Утилиты (8)', mod: '🔨 Модерация (7)', admin: '👑 Админ (3)' },
  ko: { title: '📖 NIGHTGATE STUDIOS — 도움말', desc: '아래 카테고리를 눌러 모든 명령어를 확인하세요!', util: '🛠️ 유틸 (8)', mod: '🔨 관리 (7)', admin: '👑 어드민 (3)' },
  zh: { title: '📖 NIGHTGATE STUDIOS — 帮助中心', desc: '点击下方分类查看所有可用命令！', util: '🛠️ 工具 (8)', mod: '🔨 管理 (7)', admin: '👑 管理员 (3)' },
  it: { title: '📖 NIGHTGATE STUDIOS — Aiuto', desc: 'Clicca una categoria qui sotto per vedere i comandi!', util: '🛠️ Utilità (8)', mod: '🔨 Moderazione (7)', admin: '👑 Admin (3)' },
  nl: { title: '📖 NIGHTGATE STUDIOS — Help', desc: 'Klik op een categorie om alle commando’s te zien!', util: '🛠️ Hulpmiddelen (8)', mod: '🔨 Moderatie (7)', admin: '👑 Admin (3)' },
  pl: { title: '📖 NIGHTGATE STUDIOS — Pomoc', desc: 'Kliknij kategorię poniżej, aby zobaczyć komendy!', util: '🛠️ Narzędzia (8)', mod: '🔨 Moderacja (7)', admin: '👑 Admin (3)' },
  hi: { title: '📖 NIGHTGATE STUDIOS — सहायता', desc: 'सभी कमांड देखने के लिए नीचे एक श्रेणी चुनें!', util: '🛠️ टूल (8)', mod: '🔨 मॉडरेशन (7)', admin: '👑 एडमिन (3)' },
  id: { title: '📖 NIGHTGATE STUDIOS — Bantuan', desc: 'Klik kategori di bawah untuk melihat semua perintah!', util: '🛠️ Utilitas (8)', mod: '🔨 Moderasi (7)', admin: '👑 Admin (3)' },
  sv: { title: '📖 NIGHTGATE STUDIOS — Hjälp', desc: 'Klicka på en kategori nedan för att se alla kommandon!', util: '🛠️ Verktyg (8)', mod: '🔨 Moderering (7)', admin: '👑 Admin (3)' },
  el: { title: '📖 NIGHTGATE STUDIOS — Βοήθεια', desc: 'Πατήστε μια κατηγορία παρακάτω για να δείτε τις εντολές!', util: '🛠️ Εργαλεία (8)', mod: '🔨 Επίβλεψη (7)', admin: '👑 Admin (3)' },
  uk: { title: '📖 NIGHTGATE STUDIOS — Допомога', desc: 'Натисніть категорію нижче, щоб переглянути команди!', util: '🛠️ Утиліти (8)', mod: '🔨 Модерація (7)', admin: '👑 Адмін (3)' },
  vi: { title: '📖 NIGHTGATE STUDIOS — Trợ giúp', desc: 'Nhấn vào danh mục bên dưới để xem tất cả lệnh!', util: '🛠️ Tiện ích (8)', mod: '🔨 Quản lý (7)', admin: '👑 Admin (3)' },
  th: { title: '📖 NIGHTGATE STUDIOS — ช่วยเหลือ', desc: 'คลิกหมวดหมู่ด้านล่างเพื่อดูคำสั่งทั้งหมด!', util: '🛠️ ทั่วไป (8)', mod: '🔨 ดูแล (7)', admin: '👑 แอดมิน (3)' },
  tl: { title: '📖 NIGHTGATE STUDIOS — Tulong', desc: 'I-click ang kategorya sa ibaba para makita ang lahat ng command!', util: '🛠️ Utility (8)', mod: '🔨 Moderation (7)', admin: '👑 Admin (3)' },
  ms: { title: '📖 NIGHTGATE STUDIOS — Bantuan', desc: 'Klik kategori di bawah untuk melihat semua arahan!', util: '🛠️ Utiliti (8)', mod: '🔨 Moderasi (7)', admin: '👑 Admin (3)' },
  fa: { title: '📖 NIGHTGATE STUDIOS — مرکز راهنما', desc: 'برای مشاهده همه دستورها روی یکی از بخش‌های زیر کلیک کنید.', util: '🛠️ عمومی (8)', mod: '🔨 مدیریت (7)', admin: '👑 ادمین (3)' },
};

function getHelpLocale(discordLocale) {
  const code = (discordLocale || 'en').split('-')[0].toLowerCase();
  return helpStrings[code] || helpStrings.en;
}

module.exports = { getHelpLocale };
