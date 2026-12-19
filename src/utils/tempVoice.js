// Tracks active temporary voice channels: channelId -> ownerId
const tempVoiceRooms = new Map();

module.exports = { tempVoiceRooms };
