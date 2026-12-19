const { Events, ActivityType } = require('discord.js');

async function updateLiveStats(client) {
  const guildId = process.env.GUILD_ID;
  if (!guildId) return;
  const guild = client.guilds.cache.get(guildId);
  if (!guild) return;

  const memberCh = guild.channels.cache.find((c) => c.name.startsWith('👥・Members:'));
  const boostCh = guild.channels.cache.find((c) => c.name.startsWith('💎・Boosts:'));

  if (memberCh) {
    const targetName = `👥・Members: ${guild.memberCount}`;
    if (memberCh.name !== targetName) await memberCh.setName(targetName).catch(() => {});
  }
  if (boostCh) {
    const targetName = `💎・Boosts: ${guild.premiumSubscriptionCount ?? 0}`;
    if (boostCh.name !== targetName) await boostCh.setName(targetName).catch(() => {});
  }
}

module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    console.log(`[NIGHTGATE] Logged in as ${client.user.tag}`);
    client.user.setActivity('NIGHTGATE STUDIOS', { type: ActivityType.Watching });

    updateLiveStats(client);
    setInterval(() => updateLiveStats(client), 10 * 60 * 1000);
  },
};
