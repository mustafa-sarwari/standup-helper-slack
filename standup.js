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
