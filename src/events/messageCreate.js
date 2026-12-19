const { Events } = require('discord.js');
const { addXp } = require('../utils/xp');

module.exports = {
  name: Events.MessageCreate,
  execute(message) {
    if (!message.guild || message.author.bot) return;
    addXp(message.author.id, 15);
  },
};
