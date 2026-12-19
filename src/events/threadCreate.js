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
      } else {
        await starter.react('🐛').catch(() => {});
        await starter.react('✅').catch(() => {});
      }
    } catch (error) {
      console.error('[ERROR] ThreadCreate auto-react failed:', error);
    }
  },
};
