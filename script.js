const form = document.querySelector('form');
const input = document.querySelector('input');
const chat = document.querySelector('#chat');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  chat.innerHTML += `<div class="user">🧑‍💬 ${userMessage}</div>`;
  input.value = '';

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMessage })
    });

    const data = await res.json();
    if (res.ok) {
      chat.innerHTML += `<div class="ai">🤖 ${data.reply}</div>`;
    } else {
      chat.innerHTML += `<div class="error">⚠️ ${data.error}</div>`;
    }
  } catch (err) {
    chat.innerHTML += `<div class="error">⚠️ Error contacting server</div>`;
    console.error(err);
  }

  chat.scrollTop = chat.scrollHeight;
});
