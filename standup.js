// Builds the Slack Block Kit message for the /standup slash command.
function standupMessage(note, userName) {
  const who = userName ? `<@${userName}>` : 'team';
  const blocks = [
    { type: 'header', text: { type: 'plain_text', text: 'Daily Standup', emoji: true } },
    { type: 'section', text: { type: 'mrkdwn', text: `Hey ${who} — share your update in this thread:` } },
    { type: 'section', fields: [
      { type: 'mrkdwn', text: '*Yesterday*\nWhat did you finish?' },
      { type: 'mrkdwn', text: '*Today*\nWhat are you working on?' },
      { type: 'mrkdwn', text: '*Blockers*\nAnything in your way?' },
    ]},
  ];
  if (note) blocks.push({ type: 'context', elements: [{ type: 'mrkdwn', text: `Note: ${note}` }] });
  return { response_type: 'in_channel', text: 'Daily Standup — Yesterday / Today / Blockers', blocks };
}
module.exports = { standupMessage };

// Mission 2: intake requests — /request <category> <details>
let intakeCounter = 1000;
function intakeMessage(text, userId) {
  const raw = (text || '').trim();
  const categories = ['help', 'design', 'event', 'bug', 'other'];
  const first = raw.split(/\s+/)[0]?.toLowerCase();
  const category = categories.includes(first) ? first : 'other';
  const details = categories.includes(first) ? raw.slice(first.length).trim() : raw;
  const id = `REQ-${++intakeCounter}`;
  return {
    response_type: 'in_channel',
    text: `New intake request ${id} (${category})`,
    blocks: [
      { type: 'header', text: { type: 'plain_text', text: `Intake Request ${id}`, emoji: true } },
      { type: 'section', fields: [
        { type: 'mrkdwn', text: `*Category*\n${category}` },
        { type: 'mrkdwn', text: `*Requested by*\n<@${userId || 'unknown'}>` },
        { type: 'mrkdwn', text: '*Status*\nNew — awaiting triage' },
        { type: 'mrkdwn', text: '*Priority*\nNormal' },
      ]},
      { type: 'section', text: { type: 'mrkdwn', text: `*Details*\n${details || '(no details provided)'}` } },
      { type: 'context', elements: [{ type: 'mrkdwn', text: 'Triage: react with 👀 when picked up, ✅ when done. Reply in thread with updates.' }] },
    ],
  };
}

// Mission 3: morning briefing — /briefing [focus]
function briefingMessage(focus, userId) {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/Los_Angeles' });
  const blocks = [
    { type: 'header', text: { type: 'plain_text', text: 'Morning Briefing', emoji: true } },
    { type: 'section', text: { type: 'mrkdwn', text: `Good morning <@${userId || 'team'}> — here is your day at a glance for *${today}*.` } },
    { type: 'section', fields: [
      { type: 'mrkdwn', text: '*Top 3 priorities*\n1. \n2. \n3. ' },
      { type: 'mrkdwn', text: '*Calendar*\nCheck today\u2019s meetings and prep notes' },
      { type: 'mrkdwn', text: '*Inbox*\nReply to anything urgent first' },
      { type: 'mrkdwn', text: '*Standup*\nRun /standup when the team is in' },
    ]},
  ];
  if (focus) blocks.push({ type: 'context', elements: [{ type: 'mrkdwn', text: `Today\u2019s focus: ${focus}` }] });
  return { response_type: 'ephemeral', text: `Morning Briefing — ${today}`, blocks };
}
module.exports.intakeMessage = intakeMessage;
module.exports.briefingMessage = briefingMessage;
