const { Events, ChannelType, PermissionFlagsBits } = require('discord.js');
const { tempVoiceRooms } = require('../utils/tempVoice');

module.exports = {
  name: Events.VoiceStateUpdate,
  async execute(oldState, newState) {
    try {
      // 1. Delete empty temporary voice channel when someone leaves
      if (oldState.channelId && tempVoiceRooms.has(oldState.channelId)) {
        const oldCh = oldState.channel;
        if (oldCh && oldCh.members.size === 0) {
          tempVoiceRooms.delete(oldState.channelId);
          await oldCh.delete().catch(() => {});
        }
      }

      // 2. Create a new temporary voice channel when joining "Join to Create"
      if (newState.channel && newState.channel.name.includes('Join to Create')) {
        const member = newState.member;
        const guild = newState.guild;
        const parent = newState.channel.parentId;

        const room = await guild.channels.create({
          name: `🔊・${member.user.username}'s Room`,
          type: ChannelType.GuildVoice,
          parent,
          permissionOverwrites: [
            {
              id: member.id,
              allow: [
                PermissionFlagsBits.Connect,
                PermissionFlagsBits.ManageChannels,
                PermissionFlagsBits.MoveMembers,
              ],
            },
          ],
        });

        tempVoiceRooms.set(room.id, member.id);
        await member.voice.setChannel(room).catch(() => {});
      }
    } catch (error) {
      console.error('[ERROR] TempVoice voiceStateUpdate failed:', error);
    }
  },
};
