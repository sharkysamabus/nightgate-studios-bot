const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, '..', '..', 'xp-data.json');
let xpData = {};
const cooldowns = new Map();

if (fs.existsSync(DATA_FILE)) {
  try {
    xpData = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch {
    xpData = {};
  }
}

function save() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(xpData, null, 2));
}

function getLevel(xp) {
  return Math.floor(0.1 * Math.sqrt(xp));
}

function addXp(userId, amount = 15) {
  const now = Date.now();
  const last = cooldowns.get(userId) || 0;
  if (now - last < 30_000) return false; // 30s cooldown
  cooldowns.set(userId, now);

  xpData[userId] = (xpData[userId] || 0) + amount;
  save();
  return true;
}

function getUserStats(userId) {
  const xp = xpData[userId] || 0;
  return { xp, level: getLevel(xp) };
}

function getLeaderboard(limit = 10) {
  return Object.entries(xpData)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([userId, xp], i) => ({ rank: i + 1, userId, xp, level: getLevel(xp) }));
}

module.exports = { addXp, getUserStats, getLeaderboard };
