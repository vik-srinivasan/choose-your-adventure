const API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-sonnet-4-20250514';

export async function callClaude(systemPrompt, messages) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error('Missing VITE_ANTHROPIC_API_KEY environment variable. Check your .env file.');
  }

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 1024,
        system: systemPrompt,
        messages: messages,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`API request failed (${response.status}): ${errorBody}`);
    }

    const data = await response.json();

    if (!data.content || data.content.length === 0) {
      throw new Error('Empty response from Claude API');
    }

    return data.content[0].text;
  } catch (error) {
    if (error.message.includes('API request failed')) {
      throw error;
    }
    throw new Error(`Failed to connect to Claude API: ${error.message}`);
  }
}
