const express = require('express');
const { standupMessage } = require('./standup');
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.get('/', (req, res) => res.json({ service: 'standup-helper-slack', command: '/standup' }));
app.get('/health', (req, res) => res.json({ status: 'ok' }));
// Slack slash command endpoint: POST /slack/standup
app.post('/slack/standup', (req, res) => {
  const note = (req.body && req.body.text || '').trim();
  const userId = req.body && req.body.user_id;
  res.json(standupMessage(note, userId));
});
const PORT = process.env.PORT || 3000;
if (require.main === module) app.listen(PORT, () => console.log(`Standup Helper listening on ${PORT}`));
module.exports = app;
