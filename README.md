# 25SrTeamBalancer

Discord bot for balancing League of Legends (LoL) teams.

## Features (planned)
- Slash commands (e.g. `/balance`)
- Team balancing by player rating
- Local data store (JSON) to start, DB later

## Requirements
- Node.js (LTS recommended)
- npm

## Project Structure
```
src/
  index.ts
  client/
  commands/
  handlers/
  services/
  types/
scripts/
data/
```

## Setup
1) Install dependencies:
```
npm install
```

2) Configure environment variables:
```
DISCORD_TOKEN=
DISCORD_CLIENT_ID=
DISCORD_GUILD_ID=
```

3) Register slash commands (guild):
```
npm run register
```

4) Run the bot:
```
npm run dev
```

## Notes
- This repository is in early setup stage.
- WSL-based toolchain (nvm/asdf) is supported if preferred.