export const getDeepSeekResponse = async (message, history = []) => {
  // history already ends with the new message; fall back to it only when history is empty.
  const source = history.length ? history : [{ role: 'user', content: message }];
  const messages = source.slice(-10).map(({ role, content }) => ({ role, content }));

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.reply) {
    throw new Error(data.error || 'The assistant is unavailable right now.');
  }
  return data.reply;
};
