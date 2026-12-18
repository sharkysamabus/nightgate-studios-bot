# NIGHTGATE STUDIOS Discord Bot

Official Discord bot for **NIGHTGATE STUDIOS** — built with `discord.js` v14 using a clean, modular command and event architecture.

## Features
- Modular slash command handler (`src/commands/`)
- Modular event listener loader (`src/events/`)
- Built-in commands:
  - `/ping` — Check bot & API latency
  - `/studio` — Display NIGHTGATE STUDIOS information
  - `/clear` — Bulk delete messages (requires `ManageMessages` permission)

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your `DISCORD_TOKEN` (and `GUILD_ID` if testing in a specific server):
   ```bash
   cp .env.example .env
   ```

3. **Register slash commands:**
   ```bash
   npm run deploy
   ```

4. **Start the bot:**
   ```bash
   npm start
   ```
   *(Use `npm run dev` for auto-restart on file changes.)*
