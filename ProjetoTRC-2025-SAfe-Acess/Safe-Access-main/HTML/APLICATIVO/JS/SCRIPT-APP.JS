// === ELEMENTOS GERAIS ===
const statusText = document.getElementById('status-text');
const statusPortao = document.getElementById('status-portao');
const notificacoesContainer = document.getElementById('notificacoes');
const listaNotificacoes = document.getElementById('lista-notificacoes');
const filtroTipo = document.getElementById('filtro-tipo');
const notificacoesResumo = document.getElementById('notificacoes-resumo');

// === FUNÇÕES AUXILIARES ===
function iconePorStatus(tipo) {
  switch (tipo) {
    case 'open': return 'bi bi-door-open display-3';
    case 'closed': return 'bi bi-door-closed display-3';
    case 'locked': return 'bi bi-lock display-3';
    default: return 'bi bi-door-closed display-3';
  }
}

function iconePorTipo(tipo) {
  switch (tipo) {
    case 'success': return 'bi-door-open';
    case 'warning': return 'bi-lock';
    case 'danger': return 'bi-exclamation-triangle';
    case 'info': return 'bi-info-circle';
    default: return 'bi-info-circle';
  }
}

function tipoPersonalizado(tipo) {
  switch (tipo) {
    case 'success': return 'aberto';
    case 'danger': return 'fechado';
    case 'warning': return 'travado';
    case 'open': return 'aberto';
    case 'closed': return 'fechado';
    case 'locked': return 'travado';
    default: return tipo;
  }
}

function dataHoraAtual() {
  return new Date().toLocaleString('pt-BR', { hour12: false });
}

// === NOTIFICAÇÕES ===
function salvarNotificacaoLocalStorage(mensagem, tipo) {
  const notificacoes = JSON.parse(localStorage.getItem('notificacoes')) || [];
  notificacoes.push({ mensagem, tipo, data: new Date().toISOString() });
  localStorage.setItem('notificacoes', JSON.stringify(notificacoes));
}

function mostrarAlertaControle(mensagem, tipo = 'info') {
  if (!notificacoesContainer) return;
  const alert = document.createElement('div');
  alert.className = `alert alert-${tipo} alert-dismissible fade show`;
  alert.role = "alert";
  alert.innerHTML = mensagem + `<button type="button" class="btn-close" data-bs-dismiss="alert"></button>`;
  notificacoesContainer.appendChild(alert);
}

function adicionarNotificacaoLista(mensagem, tipo = 'info', data = null) {
  if (!listaNotificacoes) return;
  const tipoCustom = tipoPersonalizado(tipo);
  const li = document.createElement('li');
  li.className = `list-group-item ${tipoCustom}`;
  li.innerHTML = `
    <span><i class="bi ${iconePorTipo(tipo)}"></i> ${mensagem}</span>
    <small>${data ? new Date(data).toLocaleString('pt-BR', { hour12: false }) : dataHoraAtual()}</small>
  `;
  listaNotificacoes.prepend(li);
}

function atualizarResumoControle() {
  if (!notificacoesResumo) return;
  const notificacoes = JSON.parse(localStorage.getItem('notificacoes')) || [];
  notificacoesResumo.innerHTML = '';
  notificacoes
    .slice(-5)
    .reverse()
    .forEach(n => {
      const item = document.createElement('div');
      item.className = `resumo-item ${tipoPersonalizado(n.tipo)}`;
      item.innerHTML = `<i class="bi ${iconePorTipo(n.tipo)}"></i> ${n.mensagem} <small>${new Date(n.data).toLocaleTimeString('pt-BR', { hour12: false })}</small>`;
      notificacoesResumo.appendChild(item);
    });
}

function registrarNotificacao(mensagem, tipo = 'info') {
  mostrarAlertaControle(mensagem, tipo);
  salvarNotificacaoLocalStorage(mensagem, tipo);
  adicionarNotificacaoLista(mensagem, tipo);
  atualizarHistorico();
  atualizarResumoControle();
}

function carregarNotificacoes() {
  const notificacoes = JSON.parse(localStorage.getItem('notificacoes')) || [];
  notificacoes.forEach(n => adicionarNotificacaoLista(n.mensagem, n.tipo, n.data));
  atualizarResumoControle();
}

if (filtroTipo) {
  filtroTipo.addEventListener('change', () => {
    const tipoSelecionado = filtroTipo.value;
    Array.from(listaNotificacoes.children).forEach(li => {
      const tipoLi = Array.from(li.classList).find(c => ['aberto','fechado','travado'].includes(c)) || '';
      li.style.display = (tipoSelecionado === 'all' || tipoSelecionado === tipoLi) ? '' : 'none';
    });
  });
}

// === STATUS DO PORTÃO ===
function salvarEstadoPortao(texto, tipo) {
  localStorage.setItem('statusPortao', JSON.stringify({ texto, tipo }));
}

function atualizarCardPortao(texto, tipo) {
  if (!statusText || !statusPortao) return;
  statusText.textContent = texto;
  statusPortao.className = `status-indicator ${tipo}`;
  const icone = statusPortao.querySelector('i');
  if (icone) icone.className = iconePorStatus(tipo);
}

function carregarEstadoPortao() {
  const estadoSalvo = JSON.parse(localStorage.getItem('statusPortao'));
  if (estadoSalvo) {
    atualizarCardPortao(estadoSalvo.texto, estadoSalvo.tipo);
  } else {
    atualizarCardPortao('Fechado', 'closed');
  }
}

// BOTOES 
let sistemaTravado = false;

const abrirBtn = document.getElementById('abrir-btn');
if (abrirBtn) {
  abrirBtn.addEventListener('click', () => {

    fetch('/abrir'); 

    atualizarCardPortao('Aberto', 'open');
    salvarEstadoPortao('Aberto', 'open');
    registrarNotificacao('Portão aberto', 'success');
  });
}

const fecharBtn = document.getElementById('fechar-btn');
if (fecharBtn) {
  fecharBtn.addEventListener('click', () => {

    fetch('/fechar'); 

    atualizarCardPortao('Fechado', 'closed');
    salvarEstadoPortao('Fechado', 'closed');
    registrarNotificacao('Portão fechado', 'danger');
  });
}

const travarBtn = document.getElementById('travar-btn');
if (travarBtn) {
  travarBtn.addEventListener('click', () => {

    if (!sistemaTravado) {

      fetch('/travar'); 

      atualizarCardPortao('Travado', 'locked');
      salvarEstadoPortao('Travado', 'locked');
      registrarNotificacao('Portão travado', 'warning');

      travarBtn.innerHTML = '<i class="bi bi-unlock"></i> Destravar Portão'; // >>> NOVO
      sistemaTravado = true; 

    } else {

      fetch('/destravar'); 

      atualizarCardPortao('Fechado', 'closed');
      salvarEstadoPortao('Fechado', 'closed');
      registrarNotificacao('Portão destravado', 'success');

      travarBtn.innerHTML = '<i class="bi bi-lock"></i> Travar Portão'; // >>> NOVO
      sistemaTravado = false; 
    }

  });
}

// === HISTÓRICO ===
function renderHistoricoCards() {
  const container = document.getElementById('historico-cards');
  if (!container) return;

  const filtroStatus = document.getElementById('filtro-status')?.value || 'todos';
  const filtroData = document.getElementById('filtro-data')?.value || '';
  container.innerHTML = '';

  const notificacoes = JSON.parse(localStorage.getItem('notificacoes')) || [];
  notificacoes
    .sort((a, b) => new Date(b.data) - new Date(a.data))
    .forEach(item => {
      const tipoCustom = tipoPersonalizado(item.tipo);
      const dataItem = new Date(item.data).toISOString().slice(0, 10);

      if ((filtroStatus === 'todos' || filtroStatus === tipoCustom) &&
          (!filtroData || filtroData === dataItem)) {
        const card = document.createElement('article');
        card.className = 'col';
        card.innerHTML = `
          <div class="card historico-card ${tipoCustom}">
            <h5>Evento</h5>
            <p>Mensagem: ${item.mensagem}</p>
            <p>Data: ${new Date(item.data).toLocaleString('pt-BR', { hour12: false })}</p>
            <p>Status: <span class="status-${tipoCustom}">${tipoCustom.toUpperCase()}</span></p>
          </div>
        `;
        container.appendChild(card);
      }
    });
}

function atualizarHistorico() {
  renderHistoricoCards();
  atualizarResumoControle();
}

document.getElementById('filtro-status')?.addEventListener('change', atualizarHistorico);
document.getElementById('filtro-data')?.addEventListener('change', atualizarHistorico);

setInterval(atualizarHistorico, 5000);

// === INICIALIZAÇÃO ===
carregarNotificacoes();
carregarEstadoPortao();
atualizarHistorico();
