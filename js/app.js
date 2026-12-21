const CHAVE = 'minhaPastaSaude.v1';

// Campos de "onde foi feito" usados em várias listas
const LOCAL = { id: 'local', rotulo: 'Unidade ou hospital', ex: 'Ex.: UBS Jardim América' };
const PROFISSIONAL = { id: 'profissional', rotulo: 'Profissional', ex: 'Ex.: Dra. Ana Souza' };
const REGISTRO = { id: 'registro', rotulo: 'Registro (CRM/COREN)', ex: 'Ex.: CRM-GO 12345' };
const CAMPOS_ORIGEM = ['local', 'profissional', 'registro'];

// Listas da ficha e seus campos
const SECOES = {
  alergias: { titulo: 'Alergias', campos: [
    { id: 'substancia', rotulo: 'A que você tem alergia?', obrigatorio: true, ex: 'Ex.: Dipirona' },
    { id: 'reacao', rotulo: 'Reação', ex: 'Ex.: Falta de ar' },
    { id: 'gravidade', rotulo: 'Gravidade', tipo: 'select', opcoes: ['Leve', 'Moderada', 'Grave'] },
    LOCAL
  ]},
  medicamentos: { titulo: 'Remédios em uso', campos: [
    { id: 'nome', rotulo: 'Remédio', obrigatorio: true, ex: 'Ex.: Losartana 50 mg' },
    { id: 'posologia', rotulo: 'Como toma', ex: 'Ex.: 1 comprimido de manhã' },
    { id: 'obtencao', rotulo: 'Onde pega o remédio', tipo: 'select',
      opcoes: ['SUS - farmácia da UBS', 'Farmácia Popular', 'Compra por conta própria'] },
    LOCAL, PROFISSIONAL, REGISTRO
  ]},
  condicoes: { titulo: 'Doenças e condições', campos: [
    { id: 'nome', rotulo: 'Condição', obrigatorio: true, ex: 'Ex.: Hipertensão' },
    { id: 'desde', rotulo: 'Desde quando', ex: 'Ex.: 2018' },
    LOCAL, PROFISSIONAL, REGISTRO
  ]},
  cirurgias: { titulo: 'Cirurgias e internações', campos: [
    { id: 'nome', rotulo: 'Procedimento', obrigatorio: true, ex: 'Ex.: Cesárea' },
    { id: 'data', rotulo: 'Quando', ex: 'Ex.: 2021' },
    LOCAL, PROFISSIONAL, REGISTRO
  ]},
  vacinas: { titulo: 'Vacinas', campos: [
    { id: 'nome', rotulo: 'Vacina', obrigatorio: true, ex: 'Ex.: Influenza' },
    { id: 'dose', rotulo: 'Dose', ex: 'Ex.: Dose anual' },
    { id: 'data', rotulo: 'Data', tipo: 'date' },
    LOCAL, PROFISSIONAL, REGISTRO
  ]},
  exames: { titulo: 'Exames recentes', campos: [
    { id: 'nome', rotulo: 'Exame', obrigatorio: true, ex: 'Ex.: Glicemia em jejum' },
    { id: 'resultado', rotulo: 'Resultado', ex: 'Ex.: 92 mg/dL' },
    { id: 'data', rotulo: 'Data', tipo: 'date' },
    LOCAL, PROFISSIONAL, REGISTRO
  ]}
};

// Paciente fictícia para demonstração (todos os nomes e registros são inventados)
const EXEMPLO = {
  paciente: {
    nome: 'Maria da Silveira', nascimento: '1955-03-14', sexo: 'female',
    tipoSanguineo: 'O+', cns: '700000000000000', cidade: 'Goiânia - GO',
    contatoNome: 'Ana Claudia (filha)', contatoTelefone: '(62) 90000-0000'
  },
  alergias: [
    { substancia: 'Dipirona', reacao: 'Inchaço no rosto e falta de ar', gravidade: 'Grave', local: 'Hospital Municipal Salada de Frutas' },
    { substancia: 'Camarão', reacao: 'Coceira na pele', gravidade: 'Leve' }
  ],
  medicamentos: [
    { nome: 'Losartana 50 mg', posologia: '1 comprimido de manhã', obtencao: 'SUS - farmácia da UBS',
      local: 'UBS Jardim Bolinha', profissional: 'Dr. Carlos Laranja', registro: 'CRM-GO 00001' },
    { nome: 'Metformina 850 mg', posologia: '1 comprimido após o almoço e o jantar', obtencao: 'Farmácia Popular',
      local: 'UBS Jardim Bolinha', profissional: 'Dr. Carlos Laranja', registro: 'CRM-GO 00001' }
  ],
  condicoes: [
    { nome: 'Hipertensão', desde: '2010', local: 'UBS Jardim Bolinha', profissional: 'Dr. Carlos Laranja', registro: 'CRM-GO 00001' },
    { nome: 'Diabetes tipo 2', desde: '2015', local: 'UBS Jardim Bolinha', profissional: 'Dra. Beatriz Pessego', registro: 'CRM-GO 00002' }
  ],
  cirurgias: [
    { nome: 'Catarata (olho direito)', data: '2022', local: 'Hospital Municipal Salada de Frutas',
      profissional: 'Dra. Helena Manga', registro: 'CRM-GO 00003' }
  ],
  vacinas: [
    { nome: 'Influenza', dose: 'Dose anual', data: '2026-05-10', local: 'UBS Jardim Bolinha',
      profissional: 'Enf. Paulo Morango', registro: 'COREN-GO 00004' },
    { nome: 'Covid-19', dose: 'Reforço', data: '2026-04-02', local: 'UBS Jardim Bolinha',
      profissional: 'Enf. Paulo Morango', registro: 'COREN-GO 00004' }
  ],
  exames: [
    { nome: 'Hemoglobina glicada', resultado: '6,8%', data: '2026-10-03', local: 'Laboratório Municipal da Azeitona',
      profissional: 'Dra. Beatriz Pessego', registro: 'CRM-GO 00002' },
    { nome: 'Creatinina', resultado: '0,9 mg/dL', data: '2026-10-03', local: 'Laboratório Municipal da Azeitona',
      profissional: 'Dra. Beatriz Pessego', registro: 'CRM-GO 00002' }
  ]
};

const SEXO = { female: 'Feminino', male: 'Masculino', other: 'Outro' };

// Utilidades
const $ = (sel, raiz = document) => raiz.querySelector(sel);
const $$ = (sel, raiz = document) => Array.from(raiz.querySelectorAll(sel));

// Protege contra código digitado nos campos (XSS)
function esc(t) {
  return String(t ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function dataBR(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  return m ? `${m[3]}/${m[2]}/${m[1]}` : (iso || '');
}

function idade(iso) {
  const n = new Date((iso || '') + 'T00:00:00');
  if (isNaN(n)) return '';
  const h = new Date();
  let a = h.getFullYear() - n.getFullYear();
  if (h.getMonth() < n.getMonth() || (h.getMonth() === n.getMonth() && h.getDate() < n.getDate())) a--;
  return a + ' anos';
}

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('mostrar');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('mostrar'), 2400);
}

async function copiar(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    toast('Copiado!');
  } catch (e) {
    window.prompt('Copie o texto abaixo:', texto);
  }
}

// Salvar e carregar (localStorage)
function fichaVazia() {
  const f = { paciente: {} };
  Object.keys(SECOES).forEach(k => (f[k] = []));
  return f;
}

function carregar() {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (bruto) return Object.assign(fichaVazia(), JSON.parse(bruto));
  } catch (e) {}
  return fichaVazia();
}

function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(ficha)); } catch (e) {}
}

let ficha = carregar();

// Navegação entre telas
function rotear() {
  const hash = location.hash.slice(1);

  // Link do QR Code: #v=<dados>
  if (hash.startsWith('v=')) {
    document.body.classList.add('modo-medico');
    $$('.view').forEach(v => v.classList.toggle('ativa', v.id === 'view-medico'));
    renderMedico(hash.slice(2));
    return;
  }
  document.body.classList.remove('modo-medico');

  const tela = hash || 'inicio';
  $$('.view').forEach(v => v.classList.toggle('ativa', v.id === 'view-' + tela));
  $$('#menu a').forEach(a => a.classList.toggle('ativo', a.dataset.view === tela));
  if (tela === 'ficha') { renderFicha(); $('#aviso-exemplo').hidden = !ficha.exemplo; }
  if (tela === 'documentos') renderDocs();
  if (tela === 'compartilhar') renderChecks();
  window.scrollTo(0, 0);
}

// Botão da paciente fictícia (ficha + documentos de exemplo)
$('#btn-exemplo').addEventListener('click', async () => {
  ficha = Object.assign(fichaVazia(), JSON.parse(JSON.stringify(EXEMPLO)), { exemplo: true });
  salvar();
  await criarDocsExemplo();
  toast('Paciente fictícia carregada');
  location.hash = '#ficha';
});

// Começar do zero: apaga a ficha e os documentos deste aparelho
async function apagarTudo() {
  ficha = fichaVazia();
  try { localStorage.removeItem(CHAVE); } catch (e) {}
  try {
    const docs = await docsListar();
    for (const d of docs) await docsApagar(d.id);
  } catch (e) {}
  $('#aviso-exemplo').hidden = true;
  renderFicha();
}

$('#btn-ficha-nova').addEventListener('click', async () => {
  if (!confirm('Apagar a paciente fictícia e os documentos de exemplo para começar a sua ficha?')) return;
  await apagarTudo();
  toast('Pronto! Agora é só preencher os seus dados');
  window.scrollTo(0, 0);
});

$('#btn-apagar-tudo').addEventListener('click', async () => {
  if (!confirm('Apagar TODA a ficha e TODOS os documentos deste aparelho? Isso não pode ser desfeito.')) return;
  await apagarTudo();
  toast('Dados apagados deste aparelho');
  window.scrollTo(0, 0);
});

// Dados pessoais
const formPac = $('#form-paciente');

function preencherPaciente() {
  Array.from(formPac.elements).forEach(el => {
    if (el.name) el.value = ficha.paciente[el.name] || '';
  });
}

formPac.addEventListener('submit', e => {
  e.preventDefault();
  const dados = {};
  Array.from(formPac.elements).forEach(el => { if (el.name) dados[el.name] = el.value.trim(); });
  ficha.paciente = dados;
  salvar();
  toast('Dados pessoais salvos');
});

// Monta o texto de cada item: título, detalhes e "onde foi feito"
function descreverItem(chave, item) {
  const campos = SECOES[chave].campos;
  const det = campos.slice(1)
    .filter(c => !CAMPOS_ORIGEM.includes(c.id))
    .map(c => (c.tipo === 'date' ? dataBR(item[c.id]) : item[c.id]))
    .filter(Boolean).join(' · ');

  let quem = item.profissional || '';
  if (quem && item.registro) quem += ` (${item.registro})`;
  const origem = [item.local, quem].filter(Boolean).join(' · ');

  return { titulo: item[campos[0].id], det, origem };
}

function htmlItem(chave, it) {
  const { titulo, det, origem } = descreverItem(chave, it);
  const selo = it.gravidade === 'Grave' ? '<span class="selo">GRAVE</span>' : '';
  return `<div class="item-titulo">${esc(titulo)}${selo}</div>
    ${det ? `<div class="item-det">${esc(det)}</div>` : ''}
    ${origem ? `<div class="item-det">📍 ${esc(origem)}</div>` : ''}`;
}

function renderFicha() {
  preencherPaciente();
  const area = $('#listas');
  area.innerHTML = '';

  Object.entries(SECOES).forEach(([chave, cfg]) => {
    const itens = ficha[chave];
    const card = document.createElement('div');
    card.className = 'card';

    const lis = itens.map((it, i) => `<li>
        <div>${htmlItem(chave, it)}</div>
        <button class="btn-icone" data-remover="${i}" title="Remover">×</button>
      </li>`).join('');

    const campos = cfg.campos.map(c => c.tipo === 'select'
      ? `<label>${c.rotulo}<select name="${c.id}"><option value="">—</option>
          ${c.opcoes.map(o => `<option>${o}</option>`).join('')}</select></label>`
      : `<label>${c.rotulo}<input name="${c.id}" type="${c.tipo || 'text'}"
          placeholder="${c.ex || ''}" ${c.obrigatorio ? 'required' : ''}></label>`
    ).join('');

    card.innerHTML = `
      <div class="lista-cab">
        <h3>${cfg.titulo} <span class="contador">${itens.length}</span></h3>
        <button class="btn btn-secundario btn-pequeno" data-abrir type="button">+ Adicionar</button>
      </div>
      ${itens.length ? `<ul class="itens">${lis}</ul>` : '<p class="vazio">Nada cadastrado ainda.</p>'}
      <form class="form-item" hidden>
        ${campos}
        <div class="linha-acoes">
          <button class="btn btn-primario btn-pequeno" type="submit">Adicionar</button>
          <button class="btn btn-secundario btn-pequeno" type="button" data-cancelar>Cancelar</button>
        </div>
      </form>`;

    const form = $('form', card);
    $('[data-abrir]', card).addEventListener('click', () => { form.hidden = false; });
    $('[data-cancelar]', card).addEventListener('click', () => { form.reset(); form.hidden = true; });

    form.addEventListener('submit', e => {
      e.preventDefault();
      const novo = {};
      cfg.campos.forEach(c => { novo[c.id] = form.elements[c.id].value.trim(); });
      ficha[chave].push(novo);
      salvar();
      renderFicha();
      toast('Item adicionado');
    });

    $$('[data-remover]', card).forEach(b => b.addEventListener('click', () => {
      ficha[chave].splice(Number(b.dataset.remover), 1);
      salvar();
      renderFicha();
    }));

    area.appendChild(card);
  });
}

// Compartilhar: escolha das seções
function renderChecks() {
  const box = $('#checks-secoes');
  if (box.dataset.pronto) return;
  box.innerHTML = Object.entries(SECOES).map(([k, cfg]) =>
    `<label><input type="checkbox" value="${k}" checked> ${cfg.titulo}</label>`
  ).join('');
  box.dataset.pronto = '1';
}

// Campos que vão no QR Code (sem "onde e quem atendeu", o QR fica bem menor)
const camposQR = (k, comOrigem) => SECOES[k].campos.filter(c => comOrigem || !CAMPOS_ORIGEM.includes(c.id));

// Monta o resumo compacto que vai dentro do QR Code
function montarPacote(horas, comOrigem) {
  const p = ficha.paciente;
  const d = { p: { n: p.nome, b: p.nascimento, s: p.sexo, t: p.tipoSanguineo, c: p.cidade, en: p.contatoNome, et: p.contatoTelefone } };
  $$('#checks-secoes input:checked').forEach(i => {
    const k = i.value;
    d[k] = ficha[k].map(it => camposQR(k, comOrigem).map(c => it[c.id] || ''));
  });
  return { exp: Date.now() + horas * 3600 * 1000, o: comOrigem ? 1 : 0, d };
}

let qrAmpliado = '';

$('#btn-ampliar-qr').addEventListener('click', () => {
  $('#visor-titulo').textContent = 'Mostre para o profissional escanear';
  $('#visor-img').src = qrAmpliado;
  $('#visor').classList.add('visor-qr');
  $('#visor').hidden = false;
});

$('#btn-gerar').addEventListener('click', () => {
  if (!ficha.paciente.nome) {
    toast('Preencha seus dados pessoais primeiro');
    location.hash = '#ficha';
    return;
  }

  const pacote = montarPacote(Number($('#sel-validade').value), $('#chk-origem').checked);
  const comprimido = LZString.compressToEncodedURIComponent(JSON.stringify(pacote));
  const link = location.origin + location.pathname + '#v=' + comprimido;

  let qr;
  try {
    qr = qrcode(0, 'L');
    qr.addData(link);
    qr.make();
  } catch (e) {
    alert('A ficha ficou grande demais para um QR Code. Desmarque algumas seções e tente de novo.');
    return;
  }

  // Margem branca de 4 quadradinhos em volta: ajuda a câmera a reconhecer
  $('#qr-imagem').innerHTML = qr.createSvgTag({ cellSize: 6, margin: 4, scalable: true });
  qrAmpliado = qr.createDataURL(12, 4);
  $('#qr-validade').textContent = 'Válido até ' +
    new Date(pacote.exp).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  $('#link-previa').href = link;
  $('#btn-copiar').onclick = () => copiar(link);
  $('#qr-area').hidden = false;
  $('#qr-area').scrollIntoView({ behavior: 'smooth' });
});

// Visão do médico (aberta pelo QR Code)
function renderMedico(codigo) {
  const alvo = $('#medico-conteudo');
  let pac;
  try {
    pac = JSON.parse(LZString.decompressFromEncodedURIComponent(codigo));
    if (!pac || !pac.d || !pac.d.p) throw new Error();
  } catch (e) {
    alvo.innerHTML = '<div class="faixa-medico faixa-expirado">Link incompleto ou danificado. Peça um novo QR Code à paciente.</div>';
    return;
  }

  if (Date.now() > pac.exp) {
    alvo.innerHTML = '<div class="faixa-medico faixa-expirado"><strong>Este QR Code expirou.</strong> Peça um novo à paciente.</div>';
    return;
  }

  const d = pac.d;
  const p = d.p;
  const lista = k => (d[k] || []).map(vals => {
    const o = {};
    camposQR(k, pac.o !== 0).forEach((c, i) => (o[c.id] = vals[i]));
    return o;
  });

  const validade = new Date(pac.exp).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  const info = [
    p.b ? `<span><strong>${esc(dataBR(p.b))}</strong> (${esc(idade(p.b))})</span>` : '',
    p.s ? `<span>${esc(SEXO[p.s] || '')}</span>` : '',
    p.t ? `<span>Tipo sanguíneo: <strong>${esc(p.t)}</strong></span>` : '',
    p.c ? `<span>${esc(p.c)}</span>` : ''
  ].filter(Boolean).join('');

  let html = `
    <div class="faixa-medico">🔒 Resumo compartilhado pela paciente · somente leitura · válido até <strong>${esc(validade)}</strong>.<br>
    Informações declaradas pela paciente. Confirme durante o atendimento.</div>
    <div class="card">
      <h2>${esc(p.n)}</h2>
      <div class="paciente-cab">${info}</div>
      ${p.en || p.et ? `<p class="sub contato-emergencia">Contato de emergência: <strong>${esc(p.en || '')}</strong> ${esc(p.et || '')}</p>` : ''}
    </div>`;

  if ('alergias' in d) {
    const al = lista('alergias');
    html += al.length
      ? `<div class="alerta-alergia"><h3>⚠️ Alergias</h3><ul>${al.map(a =>
          `<li><strong>${esc(a.substancia)}</strong>${a.gravidade === 'Grave' ? '<span class="selo">GRAVE</span>' : a.gravidade ? ` (${esc(a.gravidade.toLowerCase())})` : ''}${a.reacao ? ` — ${esc(a.reacao)}` : ''}${a.local ? `<br><small>📍 ${esc(a.local)}</small>` : ''}</li>`
        ).join('')}</ul></div>`
      : '<div class="card"><h3>Alergias</h3><p class="vazio">Nenhuma alergia informada.</p></div>';
  }

  const blocos = ['medicamentos', 'condicoes', 'cirurgias', 'vacinas', 'exames']
    .filter(k => k in d)
    .map(k => {
      const itens = lista(k);
      const corpo = itens.length
        ? `<ul class="itens">${itens.map(it => `<li><div>${htmlItem(k, it)}</div></li>`).join('')}</ul>`
        : '<p class="vazio">Nada informado.</p>';
      return `<div class="card"><h3>${SECOES[k].titulo}</h3>${corpo}</div>`;
    }).join('');

  html += `<div class="grade-medico">${blocos}</div>`;
  alvo.innerHTML = html;
}

// Mudei de cidade: pedido de cópia do prontuário
$('#form-mudanca').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target.elements;
  const p = ficha.paciente;
  const nome = p.nome || '____________________________';
  const nasc = p.nascimento ? dataBR(p.nascimento) : '___/___/______';
  const cns = p.cns || '_______________________';
  const periodo = f.periodo.value.trim();
  const cidadeNova = f.cidadeNova.value.trim();
  const hoje = new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });

  const texto =
`À Direção da ${f.unidade.value.trim()}
${f.cidadeAntiga.value.trim()}

Assunto: Solicitação de cópia do prontuário

Eu, ${nome}, nascida(o) em ${nasc}, Cartão Nacional de Saúde nº ${cns}, venho solicitar a cópia integral do meu prontuário${periodo ? `, referente aos atendimentos realizados no período de ${periodo}` : ''}, incluindo registros de consultas, exames, vacinas, prescrições e encaminhamentos.

Estou me mudando para ${cidadeNova} e preciso dessas informações para continuar meu cuidado na nova unidade de saúde.

A solicitação tem por base o direito de acesso aos próprios dados previsto no art. 18 da Lei nº 13.709/2018 (Lei Geral de Proteção de Dados) e o art. 88 do Código de Ética Médica.

Peço, se possível, que a cópia seja fornecida em formato digital.

${cidadeNova.split('-')[0].trim()}, ${hoje}.


_____________________________________
${nome}
${p.contatoTelefone ? 'Telefone para contato: ' + p.contatoTelefone : ''}`;

  $('#carta').textContent = texto;
  $('#carta').hidden = false;
  $('#carta-acoes').hidden = false;
  $('#btn-copiar-carta').onclick = () => copiar(texto);
  $('#carta').scrollIntoView({ behavior: 'smooth' });
});

$('#btn-imprimir').addEventListener('click', () => window.print());

// Meus documentos: fotos e PDFs guardados no navegador (IndexedDB)
const TIPOS_DOC = {
  receita: { rotulo: 'Receitas', nome: 'Receita', icone: '💊' },
  prontuario: { rotulo: 'Prontuários', nome: 'Prontuário', icone: '📋' },
  exame: { rotulo: 'Exames', nome: 'Exame ou laudo', icone: '🧪' },
  vacina: { rotulo: 'Vacinas', nome: 'Cartão de vacina', icone: '💉' },
  outro: { rotulo: 'Outros', nome: 'Outro', icone: '📄' }
};
let filtroDocs = 'todos';

// Aceita também os documentos salvos na versão anterior (tipo escrito por extenso)
function tipoDoc(d) {
  if (TIPOS_DOC[d.tipo]) return d.tipo;
  const t = (d.tipo || '').toLowerCase();
  if (t.startsWith('receita')) return 'receita';
  if (t.startsWith('prontu')) return 'prontuario';
  if (t.startsWith('exame')) return 'exame';
  if (t.includes('vacina')) return 'vacina';
  return 'outro';
}

function abrirBanco() {
  return new Promise((ok, erro) => {
    const req = indexedDB.open('minhaPastaSaudeDocs', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('docs', { keyPath: 'id', autoIncrement: true });
    req.onsuccess = () => ok(req.result);
    req.onerror = () => erro(req.error);
  });
}

async function docsOperar(modo, acao) {
  const banco = await abrirBanco();
  return new Promise((ok, erro) => {
    const tx = banco.transaction('docs', modo);
    const req = acao(tx.objectStore('docs'));
    tx.oncomplete = () => ok(req && req.result);
    tx.onerror = () => erro(tx.error);
  });
}

const docsListar = () => docsOperar('readonly', s => s.getAll());
const docsGuardar = doc => docsOperar('readwrite', s => s.add(doc));
const docsApagar = id => docsOperar('readwrite', s => s.delete(id));

// Dias até a receita vencer (negativo = vencida)
function diasAte(iso) {
  if (!iso) return null;
  const hoje = new Date(new Date().toLocaleDateString('sv-SE') + 'T00:00:00');
  return Math.round((new Date(iso + 'T00:00:00') - hoje) / 86400000);
}

function tagValidade(d) {
  const dias = diasAte(d.validade);
  if (dias === null) return '';
  if (dias < 0) return `<span class="validade-tag validade-vencida">❌ Vencida desde ${esc(dataBR(d.validade))}</span>`;
  if (dias === 0) return '<span class="validade-tag validade-alerta">⚠️ Vence hoje</span>';
  if (dias <= 7) return `<span class="validade-tag validade-alerta">⚠️ Vence em ${dias} dia${dias > 1 ? 's' : ''}</span>`;
  return `<span class="validade-tag validade-ok">✅ Válida até ${esc(dataBR(d.validade))}</span>`;
}

function htmlDoc(d) {
  const tipo = TIPOS_DOC[tipoDoc(d)];
  const det = [tipo.nome, dataBR(d.data)].filter(Boolean).join(' · ');
  const onde = [d.unidade, d.cidade].filter(Boolean).join(' · ');
  return `<li class="doc">
    <div class="doc-icone">${tipo.icone}</div>
    <div class="doc-corpo">
      <div class="item-titulo">${esc(d.titulo)}</div>
      <div class="item-det">${esc(det)}</div>
      ${d.remedio ? `<div class="item-det">💊 ${esc(d.remedio)}</div>` : ''}
      ${onde ? `<div class="item-det">📍 ${esc(onde)}</div>` : ''}
      ${tipoDoc(d) === 'receita' ? tagValidade(d) : ''}
      <div class="doc-acoes">
        <button class="btn btn-secundario btn-pequeno" data-ver-doc="${d.id}" type="button">🔍 ${tipoDoc(d) === 'receita' ? 'Mostrar na farmácia' : 'Ver em tela cheia'}</button>
        <button class="btn-icone" data-apagar-doc="${d.id}" title="Remover">×</button>
      </div>
    </div>
  </li>`;
}

// Prontuários agrupados por cidade, do mais recente para o mais antigo
function htmlLinhaDoTempo(docs) {
  const grupos = {};
  docs.forEach(d => {
    const cidade = d.cidade || 'Cidade não informada';
    (grupos[cidade] = grupos[cidade] || []).push(d);
  });
  const recente = lista => lista.reduce((m, d) => (d.data > m ? d.data : m), '');
  return `<div class="linha-tempo">${Object.entries(grupos)
    .sort((a, b) => recente(b[1]).localeCompare(recente(a[1])))
    .map(([cidade, lista]) => {
      const periodo = lista.map(d => d.periodo).find(Boolean);
      lista.sort((a, b) => (b.data || '').localeCompare(a.data || ''));
      return `<div class="grupo-cidade card">
        <h3>📍 ${esc(cidade)}</h3>
        ${periodo ? `<div class="periodo">${esc(periodo)}</div>` : ''}
        <ul class="itens">${lista.map(htmlDoc).join('')}</ul>
      </div>`;
    }).join('')}</div>`;
}

async function renderDocs() {
  let docs = [];
  try { docs = await docsListar(); } catch (e) {}

  // Filtros com a quantidade de cada tipo
  const conta = k => docs.filter(d => k === 'todos' || tipoDoc(d) === k).length;
  $('#filtros-docs').innerHTML = [['todos', { rotulo: 'Todos', icone: '' }], ...Object.entries(TIPOS_DOC)]
    .filter(([k]) => k !== 'outro' || conta('outro'))
    .map(([k, t]) => `<button class="filtro ${filtroDocs === k ? 'ativo' : ''}" data-filtro="${k}" type="button">
      ${t.icone} ${t.rotulo} <span class="n">(${conta(k)})</span></button>`).join('');
  $$('[data-filtro]').forEach(b => b.addEventListener('click', () => { filtroDocs = b.dataset.filtro; renderDocs(); }));

  const lista = docs
    .filter(d => filtroDocs === 'todos' || tipoDoc(d) === filtroDocs)
    .sort((a, b) => (b.data || '').localeCompare(a.data || ''));

  let html;
  if (!lista.length) {
    html = '<div class="card"><p class="vazio">Nenhum documento aqui ainda. Toque em "+ Adicionar documento".</p></div>';
  } else if (filtroDocs === 'prontuario') {
    html = htmlLinhaDoTempo(lista);
  } else if (filtroDocs === 'receita') {
    // Receitas que vencem primeiro aparecem no topo
    lista.sort((a, b) => (a.validade || '9999').localeCompare(b.validade || '9999'));
    html = `<div class="card"><ul class="itens">${lista.map(htmlDoc).join('')}</ul></div>`;
  } else {
    html = `<div class="card"><ul class="itens">${lista.map(htmlDoc).join('')}</ul></div>`;
  }
  $('#docs-lista').innerHTML = html;

  $$('[data-ver-doc]').forEach(b => b.addEventListener('click', () => {
    verDocumento(docs.find(d => d.id === Number(b.dataset.verDoc)));
  }));

  $$('[data-apagar-doc]').forEach(b => b.addEventListener('click', async () => {
    if (!confirm('Remover este documento?')) return;
    await docsApagar(Number(b.dataset.apagarDoc));
    renderDocs();
  }));
}

// Tela cheia: imagens abrem no visor; PDFs abrem em outra aba
function verDocumento(doc) {
  const url = URL.createObjectURL(doc.blob);
  if (!doc.mime.startsWith('image/')) { window.open(url, '_blank'); return; }
  $('#visor-titulo').textContent = doc.titulo;
  $('#visor-img').src = url;
  $('#visor').hidden = false;
}

$('#visor-fechar').addEventListener('click', () => {
  $('#visor').hidden = true;
  $('#visor').classList.remove('visor-qr');
  $('#visor-img').src = '';
});

// Formulário de documento: mostra os campos certos para cada tipo
const formDoc = $('#form-doc');

function ajustarCamposDoc() {
  const tipo = formDoc.elements.tipo.value;
  formDoc.classList.toggle('so-receita', tipo === 'receita');
  formDoc.classList.toggle('so-prontuario', tipo === 'prontuario');
}

function abrirFormDoc(tipo) {
  formDoc.reset();
  formDoc.elements.remedio.innerHTML = '<option value="">—</option>' +
    ficha.medicamentos.map(m => `<option>${esc(m.nome)}</option>`).join('');
  formDoc.elements.tipo.value = tipo || (filtroDocs !== 'todos' ? filtroDocs : 'receita');
  formDoc.elements.data.value = new Date().toLocaleDateString('sv-SE');
  ajustarCamposDoc();
  formDoc.hidden = false;
  formDoc.scrollIntoView({ behavior: 'smooth' });
}

formDoc.elements.tipo.addEventListener('change', ajustarCamposDoc);
$('#btn-abrir-doc').addEventListener('click', () => abrirFormDoc());
$('#btn-cancelar-doc').addEventListener('click', () => { formDoc.reset(); formDoc.hidden = true; });

// Atalho para arquivar o prontuário recebido do posto (por e-mail, WhatsApp etc.)
$('#btn-arquivar-prontuario').addEventListener('click', () => {
  abrirFormDoc('prontuario');
  formDoc.elements.titulo.value = 'Prontuário recebido do posto';
  formDoc.elements.cidade.value = ficha.paciente.cidade || '';
  formDoc.elements.arquivo.click();
});

formDoc.addEventListener('submit', async e => {
  e.preventDefault();
  const f = formDoc.elements;
  const arquivo = f.arquivo.files[0];
  if (!arquivo) return;
  if (arquivo.size > 15 * 1024 * 1024) {
    alert('Arquivo muito grande. Escolha um de até 15 MB.');
    return;
  }
  const tipo = f.tipo.value;
  try {
    await docsGuardar({
      tipo, titulo: f.titulo.value.trim(), data: f.data.value, unidade: f.unidade.value.trim(),
      remedio: tipo === 'receita' ? f.remedio.value : '',
      validade: tipo === 'receita' ? f.validade.value : '',
      cidade: tipo === 'prontuario' ? f.cidade.value.trim() : '',
      periodo: tipo === 'prontuario' ? f.periodo.value.trim() : '',
      nomeArquivo: arquivo.name, mime: arquivo.type || 'application/octet-stream', blob: arquivo
    });
    formDoc.reset();
    formDoc.hidden = true;
    filtroDocs = tipo;
    renderDocs();
    toast('Documento guardado');
  } catch (err) {
    alert('Não foi possível guardar o documento neste navegador.');
  }
});

// Documentos fictícios para a demonstração (imagens desenhadas na hora)
function imagemFicticia(linhas) {
  return new Promise(ok => {
    const c = document.createElement('canvas');
    c.width = 900; c.height = 1200;
    const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = '#5B3E96'; g.fillRect(0, 0, c.width, 14);
    g.fillStyle = '#222';
    linhas.forEach((t, i) => {
      g.font = i === 0 ? 'bold 40px sans-serif' : '30px sans-serif';
      g.fillText(t, 60, 110 + i * 60);
    });
    g.fillStyle = '#C62828'; g.font = 'bold 30px sans-serif';
    g.fillText('DOCUMENTO FICTÍCIO - DEMONSTRAÇÃO', 60, 1140);
    c.toBlob(ok, 'image/png');
  });
}

async function criarDocsExemplo() {
  const hoje = new Date();
  const emDias = n => new Date(hoje.getTime() + n * 86400000).toLocaleDateString('sv-SE');
  const exemplos = [
    { tipo: 'prontuario', titulo: 'Prontuário UBS Parque Caju', unidade: 'UBS Parque Caju', cidade: 'Fortaleza - CE', periodo: '2010 a 2016', data: '2016-02-10' },
    { tipo: 'prontuario', titulo: 'Prontuário UBS Vila Abacaxi', unidade: 'UBS Vila Abacaxi', cidade: 'Palmas - TO', periodo: '2016 a 2021', data: '2021-06-15' },
    { tipo: 'prontuario', titulo: 'Prontuário UBS Jardim Bolinha', unidade: 'UBS Jardim Bolinha', cidade: 'Goiânia - GO', periodo: '2021 até hoje', data: '2026-11-20' },
    { tipo: 'receita', titulo: 'Receita Losartana', unidade: 'UBS Jardim Bolinha', remedio: 'Losartana 50 mg', data: emDias(-25), validade: emDias(5) },
    { tipo: 'receita', titulo: 'Receita Metformina', unidade: 'UBS Jardim Bolinha', remedio: 'Metformina 850 mg', data: emDias(-10), validade: emDias(80) },
    { tipo: 'exame', titulo: 'Hemoglobina glicada', unidade: 'Laboratório Municipal da Azeitona', data: '2026-10-03' },
    { tipo: 'vacina', titulo: 'Cartão de vacina', unidade: 'UBS Jardim Bolinha', data: '2026-05-10' }
  ];
  try {
    const atuais = await docsListar();
    for (const d of atuais.filter(d => d.exemplo)) await docsApagar(d.id);
    for (const d of exemplos) {
      const blob = await imagemFicticia([d.titulo, d.unidade, d.cidade || '', 'Paciente: ' + EXEMPLO.paciente.nome,
        d.remedio ? d.remedio + ' - uso contínuo' : '', 'Data: ' + dataBR(d.data)].filter(Boolean));
      await docsGuardar({ ...d, exemplo: true, nomeArquivo: 'exemplo.png', mime: 'image/png', blob });
    }
  } catch (e) {}
}

// Imprimir minha ficha
$('#btn-imprimir-ficha').addEventListener('click', async () => {
  const p = ficha.paciente;
  if (!p.nome) { toast('Preencha seus dados pessoais primeiro'); return; }

  let docs = [];
  try { docs = await docsListar(); } catch (e) {}

  const dados = [
    p.nascimento ? `Nascimento: ${dataBR(p.nascimento)} (${idade(p.nascimento)})` : '',
    p.sexo ? `Sexo: ${SEXO[p.sexo]}` : '',
    p.tipoSanguineo ? `Tipo sanguíneo: ${p.tipoSanguineo}` : '',
    p.cns ? `Cartão SUS: ${p.cns}` : '',
    p.cidade ? `Cidade: ${p.cidade}` : '',
    p.contatoNome || p.contatoTelefone ? `Contato de emergência: ${p.contatoNome || ''} ${p.contatoTelefone || ''}` : ''
  ].filter(Boolean).map(t => `<li>${esc(t)}</li>`).join('');

  const secoes = Object.entries(SECOES).map(([k, cfg]) => {
    const itens = ficha[k];
    const corpo = itens.length
      ? `<ul>${itens.map(it => `<li>${htmlItem(k, it)}</li>`).join('')}</ul>`
      : '<p>Nada informado.</p>';
    return `<section class="${k === 'alergias' ? 'imp-alergias' : ''}"><h2>${cfg.titulo}</h2>${corpo}</section>`;
  }).join('');

  const listaDocs = docs.length
    ? `<section><h2>Documentos guardados no aparelho</h2><ul>${docs.map(d =>
        `<li>${esc(d.titulo)} (${esc([TIPOS_DOC[tipoDoc(d)].nome, d.unidade, d.cidade, dataBR(d.data)].filter(Boolean).join(', '))})</li>`).join('')}</ul></section>`
    : '';

  $('#impressao').innerHTML = `
    <h1>Ficha de saúde: ${esc(p.nome)}</h1>
    <ul class="imp-dados">${dados}</ul>
    ${secoes}
    ${listaDocs}
    <p class="imp-rodape">Gerado em ${new Date().toLocaleDateString('pt-BR')} pela Minha Pasta de Saúde.
    Informações declaradas pela paciente. Confirme durante o atendimento.</p>`;

  document.body.classList.add('imprimindo-ficha');
  window.print();
});

window.addEventListener('afterprint', () => document.body.classList.remove('imprimindo-ficha'));

// Exportar no padrão HL7 FHIR R4 (o mesmo padrão usado pela RNDS)
function novoId() {
  return (crypto.randomUUID && crypto.randomUUID()) ||
    'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = (Math.random() * 16) | 0;
      return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });
}

// Quem atendeu e onde, no formato FHIR
function quemAtendeu(it) {
  if (!it.profissional) return undefined;
  return { display: it.registro ? `${it.profissional} (${it.registro})` : it.profissional };
}
const ondeFoi = it => (it.local ? { display: it.local } : undefined);

function gerarFHIR() {
  const p = ficha.paciente;
  const pacId = novoId();
  const ref = { reference: 'urn:uuid:' + pacId };
  const entradas = [];
  const add = (recurso, id = novoId()) =>
    entradas.push({ fullUrl: 'urn:uuid:' + id, resource: JSON.parse(JSON.stringify({ id, ...recurso })) });

  add({
    resourceType: 'Patient',
    name: [{ text: p.nome }],
    identifier: p.cns ? [{ system: 'http://www.saude.gov.br/fhir/r4/NamingSystem/cns', value: p.cns }] : undefined,
    birthDate: p.nascimento || undefined,
    gender: p.sexo || undefined,
    address: p.cidade ? [{ text: p.cidade }] : undefined,
    contact: p.contatoNome || p.contatoTelefone ? [{
      name: { text: p.contatoNome || '' },
      telecom: p.contatoTelefone ? [{ system: 'phone', value: p.contatoTelefone }] : undefined
    }] : undefined
  }, pacId);

  if (p.tipoSanguineo) {
    add({
      resourceType: 'Observation', status: 'final', subject: ref,
      code: { coding: [{ system: 'http://loinc.org', code: '882-1', display: 'ABO and Rh group' }], text: 'Tipo sanguíneo' },
      valueString: p.tipoSanguineo
    });
  }

  const gravidade = { Leve: 'low', Moderada: 'low', Grave: 'high' };
  ficha.alergias.forEach(a => add({
    resourceType: 'AllergyIntolerance', patient: ref,
    code: { text: a.substancia },
    criticality: gravidade[a.gravidade],
    reaction: a.reacao ? [{ manifestation: [{ text: a.reacao }] }] : undefined,
    note: a.local ? [{ text: 'Registrada em: ' + a.local }] : undefined
  }));

  ficha.medicamentos.forEach(m => add({
    resourceType: 'MedicationStatement', status: 'active', subject: ref,
    medicationCodeableConcept: { text: m.nome },
    dosage: m.posologia ? [{ text: m.posologia }] : undefined,
    informationSource: quemAtendeu(m),
    note: m.obtencao || m.local
      ? [m.obtencao && 'Obtenção: ' + m.obtencao, m.local && 'Prescrito em: ' + m.local]
          .filter(Boolean).map(text => ({ text }))
      : undefined
  }));

  ficha.condicoes.forEach(c => add({
    resourceType: 'Condition', subject: ref,
    code: { text: c.nome },
    onsetString: c.desde || undefined,
    recorder: quemAtendeu(c),
    note: c.local ? [{ text: 'Diagnóstico em: ' + c.local }] : undefined
  }));

  ficha.cirurgias.forEach(c => add({
    resourceType: 'Procedure', status: 'completed', subject: ref,
    code: { text: c.nome },
    performedString: c.data || undefined,
    performer: quemAtendeu(c) ? [{ actor: quemAtendeu(c) }] : undefined,
    location: ondeFoi(c)
  }));

  ficha.vacinas.forEach(v => add({
    resourceType: 'Immunization', status: 'completed', patient: ref,
    vaccineCode: { text: v.nome },
    occurrenceDateTime: v.data || undefined,
    occurrenceString: v.data ? undefined : 'Data não informada',
    protocolApplied: v.dose ? [{ doseNumberString: v.dose }] : undefined,
    performer: quemAtendeu(v) ? [{ actor: quemAtendeu(v) }] : undefined,
    location: ondeFoi(v)
  }));

  ficha.exames.forEach(x => add({
    resourceType: 'Observation', status: 'final', subject: ref,
    category: [{ coding: [{ system: 'http://terminology.hl7.org/CodeSystem/observation-category', code: 'laboratory' }] }],
    code: { text: x.nome },
    valueString: x.resultado || undefined,
    effectiveDateTime: x.data || undefined,
    performer: quemAtendeu(x) ? [quemAtendeu(x)] : undefined,
    note: x.local ? [{ text: 'Realizado em: ' + x.local }] : undefined
  }));

  return { resourceType: 'Bundle', type: 'collection', timestamp: new Date().toISOString(), entry: entradas };
}

$('#btn-fhir').addEventListener('click', () => {
  if (!ficha.paciente.nome) { toast('Preencha seus dados pessoais primeiro'); return; }
  const arquivo = new Blob([JSON.stringify(gerarFHIR(), null, 2)], { type: 'application/fhir+json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(arquivo);
  link.download = 'minha-ficha-fhir.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  toast('Arquivo FHIR gerado');
});

// Ler documento com a câmera (OCR com Tesseract.js, roda no próprio aparelho)
const OCR_SCRIPT = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
let ocrFoto = null;
let ocrItens = [];

function carregarOCR() {
  if (window.Tesseract) return Promise.resolve();
  return new Promise((ok, erro) => {
    const s = document.createElement('script');
    s.src = OCR_SCRIPT;
    s.onload = ok;
    s.onerror = () => erro(new Error('Não foi possível carregar o leitor. Verifique a internet.'));
    document.head.appendChild(s);
  });
}

function ocrMostrarStatus(texto) {
  $('#ocr-status').hidden = !texto;
  $('#ocr-status').textContent = texto || '';
}

// Procura informações de saúde no texto lido
function analisarTexto(texto) {
  const itens = [];
  const linhas = texto.split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(l => l.length > 2);
  const dataIso = t => {
    const m = /(\d{2})[\/.-](\d{2})[\/.-](\d{4})/.exec(t);
    return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
  };

  // Onde e quem atendeu (vale para os itens do documento)
  const linhaLocal = linhas.find(l => /\b(UBS|Unidade B[áa]sica|Hospital|Posto de Sa[úu]de|Laborat[óo]rio|Cl[íi]nica|Policl[íi]nica)\b/i.test(l));
  const local = linhaLocal ? linhaLocal.replace(/^(local|unidade)\s*[:\-]\s*/i, '') : '';
  const mProf = /\b(Dra?\.?|Enf\.?|Enfermeir[oa])\s+([A-ZÀ-Ú][\wÀ-ú]+(?:\s+(?!CRM|COREN)[A-ZÀ-Ú][\wÀ-ú]+){0,3})/.exec(texto);
  const profissional = mProf ? `${mProf[1]} ${mProf[2]}`.trim() : '';
  const mReg = /\b(CRM|COREN)\s*[-\/]?\s*([A-Z]{2})?\s*[-:nº°.]*\s*(\d{3,7})/i.exec(texto);
  const registro = mReg ? `${mReg[1].toUpperCase()}${mReg[2] ? '-' + mReg[2].toUpperCase() : ''} ${mReg[3]}` : '';
  const origem = { local, profissional, registro };

  // Dados pessoais
  const mNome = /\b(?:nome|paciente)\s*(?:do paciente)?\s*[:\-]\s*([A-ZÀ-Úa-zà-ú][A-Za-zÀ-ú ]{4,60})/i.exec(texto);
  if (mNome) itens.push({ tipo: 'paciente', campo: 'nome', rotulo: 'Nome', valor: mNome[1].trim() });

  const mNasc = /nasc\w*[^\d\n]{0,20}(\d{2}[\/.-]\d{2}[\/.-]\d{4})/i.exec(texto);
  if (mNasc) itens.push({ tipo: 'paciente', campo: 'nascimento', rotulo: 'Nascimento', valor: dataIso(mNasc[1]), mostrar: mNasc[1] });

  const mCns = /\b(\d{3}\s?\d{4}\s?\d{4}\s?\d{4})\b/.exec(texto);
  if (mCns) itens.push({ tipo: 'paciente', campo: 'cns', rotulo: 'Cartão SUS', valor: mCns[1].replace(/\s/g, '') });

  const mSangue = /\b(A|B|AB|O)\s?(\+|-|positivo|negativo)/i.exec(texto);
  if (mSangue && /sangu|abo|rh/i.test(texto)) {
    const sinal = /\+|positivo/i.test(mSangue[2]) ? '+' : '-';
    itens.push({ tipo: 'paciente', campo: 'tipoSanguineo', rotulo: 'Tipo sanguíneo', valor: mSangue[1].toUpperCase() + sinal });
  }

  linhas.forEach(l => {
    // Alergias
    const mAl = /alerg\w*\s*(?:a|à|ao|:|-)?\s*[:\-]?\s*(.{3,60})/i.exec(l);
    if (mAl && !/nega|sem alerg|nenhuma/i.test(l)) {
      mAl[1].split(/,| e /).map(s => s.trim()).filter(s => s.length > 2).forEach(s =>
        itens.push({ tipo: 'alergias', dados: { substancia: s, gravidade: '', reacao: '', local } }));
      return;
    }

    // Vacinas
    if (/vacina|influenza|covid|hepatite|t[ée]tano|\bdt\b|febre amarela|tr[íi]plice|pneumo|hpv|bcg|meningo/i.test(l)) {
      const dose = (/(\d+\s*[ªa°o]?\s*dose|refor[çc]o|dose [úu]nica|dose anual)/i.exec(l) || [''])[0];
      const nome = l.replace(/(\d{2}[\/.-]\d{2}[\/.-]\d{4}).*/, '').replace(/^vacinas?\s*[:\-]?\s*/i, '')
        .replace(dose, '').trim();
      if (nome.length > 2) itens.push({ tipo: 'vacinas', dados: { nome, dose, data: dataIso(l), ...origem } });
      return;
    }

    // Exames
    if (/glicemia|hemoglobina|colesterol|triglic|creatinina|hemograma|\btsh\b|ureia|[áa]cido [úu]rico|vitamina|ferritina|hdl|ldl/i.test(l)) {
      const m = /^(.*?)[\s:\-]+([\d.,]+\s*(?:mg\/dl|g\/dl|%|mui\/l|ng\/ml|u\/l|mmol\/l)?)/i.exec(l);
      const nomeExame = (m ? m[1] : l).replace(/^exames?\s*[:\-]?\s*/i, '').trim();
      itens.push({ tipo: 'exames', dados: { nome: nomeExame, resultado: m ? m[2].trim() : '', data: dataIso(l), ...origem } });
      return;
    }

    // Remédios (linhas com dose: mg, ml, comprimido...)
    const mRem = /^(?:\d+[.)\-]\s*)?(.+?\b\d+(?:[.,]\d+)?\s?(?:mg|mcg|ml|g|ui)\b)(.*)$/i.exec(l);
    if (mRem) {
      const posologia = mRem[2].replace(/^[\s,\-–:]+/, '').trim();
      itens.push({ tipo: 'medicamentos', dados: { nome: mRem[1].trim(), posologia, obtencao: '', ...origem } });
    }
  });

  return itens;
}

function textoSugestao(it) {
  if (it.tipo === 'paciente') return { tipo: it.rotulo, texto: it.mostrar || it.valor };
  const { titulo, det, origem } = descreverItem(it.tipo, it.dados);
  return { tipo: SECOES[it.tipo].titulo, texto: [titulo, det, origem].filter(Boolean).join(' · ') };
}

function renderSugestoes() {
  $('#ocr-sugestoes').innerHTML = ocrItens.length
    ? ocrItens.map((it, i) => {
        const s = textoSugestao(it);
        return `<li><label class="sugestao"><input type="checkbox" data-sugestao="${i}" checked>
          <span><span class="sugestao-tipo">${esc(s.tipo)}</span>${esc(s.texto)}</span></label></li>`;
      }).join('')
    : '<li class="vazio sem-borda">Não reconhecemos nenhuma informação automaticamente. Você pode conferir o texto lido abaixo e cadastrar manualmente.</li>';
}

$('#ocr-foto').addEventListener('change', async e => {
  ocrFoto = e.target.files[0];
  e.target.value = '';
  if (!ocrFoto) return;
  $('#ocr-resultado').hidden = true;

  try {
    ocrMostrarStatus('Preparando o leitor... (na primeira vez pode demorar um pouco)');
    await carregarOCR();
    const leitor = await Tesseract.createWorker('por', 1, {
      logger: m => {
        if (m.status === 'recognizing text') ocrMostrarStatus(`Lendo o documento... ${Math.round(m.progress * 100)}%`);
      }
    });
    const { data } = await leitor.recognize(ocrFoto);
    await leitor.terminate();

    $('#ocr-texto').textContent = data.text;
    ocrItens = analisarTexto(data.text);
    renderSugestoes();
    ocrMostrarStatus('');
    $('#ocr-resultado').hidden = false;
    $('#ocr-resultado').scrollIntoView({ behavior: 'smooth' });
  } catch (err) {
    ocrMostrarStatus('Não foi possível ler o documento. ' + (err.message || ''));
  }
});

$('#ocr-adicionar').addEventListener('click', async () => {
  const marcados = $$('[data-sugestao]:checked').map(c => ocrItens[Number(c.dataset.sugestao)]);
  marcados.forEach(it => {
    if (it.tipo === 'paciente') ficha.paciente[it.campo] = it.valor;
    else ficha[it.tipo].push(it.dados);
  });
  salvar();

  if ($('#ocr-guardar').checked && ocrFoto) {
    try {
      await docsGuardar({
        titulo: 'Documento lido em ' + new Date().toLocaleDateString('pt-BR'),
        tipo: ocrItens.some(it => it.tipo === 'medicamentos') ? 'receita' : 'outro',
        unidade: (marcados.find(it => it.dados && it.dados.local) || { dados: {} }).dados.local || '',
        data: new Date().toLocaleDateString('sv-SE'), nomeArquivo: ocrFoto.name,
        mime: ocrFoto.type || 'image/jpeg', blob: ocrFoto
      });
    } catch (e) {}
  }

  $('#ocr-resultado').hidden = true;
  ocrItens = [];
  ocrFoto = null;
  renderFicha();
  renderDocs();
  toast(`${marcados.length} informação(ões) adicionada(s) à ficha`);
});

$('#ocr-cancelar').addEventListener('click', () => {
  $('#ocr-resultado').hidden = true;
  ocrItens = [];
  ocrFoto = null;
});

window.addEventListener('hashchange', rotear);
rotear();