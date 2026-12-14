# Standup Helper (Slack app)

A custom Slack app for small teams, built for the Handshake AI Skills Studio Slack Buildathon.

Type `/standup` in any channel and Standup Helper posts a daily standup prompt organized as **Yesterday / Today / Blockers**, so the team can reply in a thread. Add an optional note: `/standup demo day`.

## How it works
- Slack slash command `POST /slack/standup` (Express) returns a Block Kit message.
- Scopes: `commands`, `chat:write`.
- Deployed on Render (free tier).

## Run locally
```bash
npm install
npm start        # http://localhost:3000
npm test
```
