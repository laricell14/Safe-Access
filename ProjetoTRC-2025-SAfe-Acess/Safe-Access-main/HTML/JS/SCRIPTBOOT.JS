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

  if (msg.includes("oi") || msg.includes("olá") || msg.includes("ola")) reply = "Olá, Eu sou a Mel! Como posso te ajudar hoje?😊";
  if (msg.includes("preço") || msg.includes("preco")) reply = "Os preços você consegue consultar na pagina de produtos!";
  if (msg.includes("contato")) reply = "Você pode nos contatar pelo email: SafeAcess@com.br🫡";
  if (msg.includes("foda") || msg.includes("foda-se") || msg.includes("porra") || msg.includes("caralho")) reply = "Por favor não fale palavras de baixo calão😣";
  if (msg.includes("saudades")) reply = "Eu tambem tenho saudades da mamãe!";
  if (msg.includes("aplicativo") || msg.includes("aplicativos") || msg.includes("baixar") || msg.includes("instalar")) reply = "Você pode instalar o aplicativo pelas lojas virtuais de app!😉";
  if (msg.includes("safe acces") || msg.includes("dog flap")) reply = "Para mais informações acesse a página home!😊";
  if (msg.includes("notificação") || msg.includes("notificacao") || msg.includes("notificação de acesso") || msg.includes("notificacao de acesso")) reply = "Para mais infromações acesse a pagina de notifiações😁!";
  
  setTimeout(() => addMessage(reply, 'bot'), 500);
}