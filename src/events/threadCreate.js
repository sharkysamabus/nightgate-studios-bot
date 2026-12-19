const { Events } = require('discord.js');

module.exports = {
  name: Events.ThreadCreate,
  async execute(thread) {
    try {
      const parentName = thread.parent?.name || '';
      if (!parentName.includes('ideas') && !parentName.includes('suggestions') && !parentName.includes('bugs') && !parentName.includes('bug-reports')) {
        return;
      }
      const starter = await thread.fetchStarterMessage().catch(() => null);
      if (!starter) return;

      if (parentName.includes('ideas') || parentName.includes('suggestions')) {
        await starter.react('👍').catch(() => {});
        await starter.react('👎').catch(() => {});
        await thread.send('💡 Thanks for sharing your idea with **NIGHTGATE STUDIOS**! Community members can vote using 👍 / 👎 above.').catch(() => {});
      } else {
        await starter.react('🐛').catch(() => {});
        await starter.react('✅').catch(() => {});
        await thread.send('🐛 Thanks for the report! Please make sure you included steps to reproduce, your device, and screenshots if possible. Our team will review it soon.').catch(() => {});
      }
    } catch (error) {
      console.error('[ERROR] ThreadCreate auto-react failed:', error);
    }
  },
};
