const { Events, ActivityType } = require('discord.js');

module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    console.log(`[NIGHTGATE] Logged in as ${client.user.tag}`);
    client.user.setActivity('NIGHTGATE STUDIOS', { type: ActivityType.Watching });
  },
};
