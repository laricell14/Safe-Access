const chatIcon = document.getElementById('chat-icon');
const chatBox = document.getElementById('chat-box');
const chatClose = document.getElementById('chat-close');
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');

chatIcon.addEventListener('click', () => {
  chatBox.style.display = 'flex';
});

chatClose.addEventListener('click', () => {
  chatBox.style.display = 'none';
});

chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && chatInput.value.trim() !== '') {
    const userMessage = chatInput.value;
    addMessage(userMessage, 'user');
    chatInput.value = '';
    botReply(userMessage);
  }
});

function addMessage(message, sender) {
  const msgDiv = document.createElement('div');
  msgDiv.classList.add('message', sender);
  msgDiv.textContent = message;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Aqui você define respostas básicas do bot
function botReply(userMessage) {
  let reply = "Desculpe, não entendi 😅";
  const msg = userMessage.toLowerCase();

  if (msg.includes("oi") || msg.includes("olá") || msg.includes("ola")) reply = "Olá! Como posso te ajudar hoje?";
  if (msg.includes("preço") || msg.includes("preco")) reply = "Os preços estão na página de produtos!";
  if (msg.includes("contato")) reply = "Você pode nos contatar pelo email: SafeAcess@com.br";
  
  setTimeout(() => addMessage(reply, 'bot'), 500);
}