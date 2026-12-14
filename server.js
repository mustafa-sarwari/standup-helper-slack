const express = require('express');
const { standupMessage, intakeMessage, briefingMessage } = require('./standup');
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.get('/', (req, res) => res.json({ service: 'standup-helper-slack', commands: ['/standup','/request','/briefing'] }));
app.get('/health', (req, res) => res.json({ status: 'ok' }));
// Slack slash command endpoint: POST /slack/standup
app.post('/slack/standup', (req, res) => {
  const note = (req.body && req.body.text || '').trim();
  const userId = req.body && req.body.user_id;
  res.json(standupMessage(note, userId));
});
app.post('/slack/intake', (req, res) => {
  res.json(intakeMessage((req.body && req.body.text || ''), req.body && req.body.user_id));
});
app.post('/slack/briefing', (req, res) => {
  res.json(briefingMessage((req.body && req.body.text || '').trim(), req.body && req.body.user_id));
});
const PORT = process.env.PORT || 3000;
if (require.main === module) app.listen(PORT, () => console.log(`Standup Helper listening on ${PORT}`));
module.exports = app;
