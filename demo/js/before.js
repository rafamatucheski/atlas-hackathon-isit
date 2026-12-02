/* =========================================================
   Antes × Depois — abertura do pitch
   ========================================================= */

const Before = {
  fields: ['Categoria', 'Subcategoria', 'Item de configuração', 'Impacto', 'Urgência', 'Telefone de contato', 'Localização', 'Andar / sala', 'Descrição curta', 'Descrição detalhada', 'Já tentou algo?', 'Anexos'],

  mount() {
    this.render();
    on('view', v => { if (v === 'before') this.play(); });
  },

  render() {
    const old = [
      { n: 12, suf: '', label: 'campos obrigatórios' },
      { n: 8, suf: ' min', label: 'para abrir o chamado' },
      { n: 47, suf: ' min', label: 'até a 1ª resposta' },
      { n: 38, suf: '%', label: 'resolvidos sem chamado' },
    ];
    const neu = [
      { n: 0, suf: '', label: 'formulários' },
      { n: 40, suf: ' s', label: 'para abrir o chamado' },
      { n: 3, suf: ' min', label: 'até a 1ª resposta' },
      { n: 64, suf: '%', label: 'resolvidos sem chamado' },
    ];
    const stat = (s, cls) => `<div class="bf-stat ${cls}"><b data-n="${s.n}" data-suf="${s.suf}">${s.n}${s.suf}</b><span>${s.label}</span></div>`;
    $('#pane-before').innerHTML = `
    <div class="bf">
      <header class="bf-head">
        <img class="wordmark bf-logo l" src="assets/atlas-wordmark.svg" alt="Atlas"><img class="wordmark bf-logo d" src="assets/atlas-wordmark-dark.svg" alt="Atlas">
        <small>Hackathon ${esc(CONFIG.company)}</small>
        <h1>Do formulário <span>à conversa.</span></h1>
        <p>O mesmo problema — <em>“meu Outlook não envia e-mails”</em> — antes e depois do Atlas.</p>
      </header>

      <div class="bf-cols">
        <section class="bf-col old">
          <div class="bf-label"><i></i> Hoje · Portal de serviços</div>
          <div class="bf-win">
            <div class="bf-bar"><span></span><span></span><span></span><em>portal.${esc(CONFIG.company.toLowerCase())}.demo/sp?id=sc_cat_item&amp;sys_id=3f1dd0…</em></div>
            <div class="bf-form">
              <h4>Relatar um problema <small>Todos os campos com * são obrigatórios</small></h4>
              <div class="bf-grid">${this.fields.map((f, i) => `<div class="bf-f" style="--d:${i * 90}ms"><span>${f}${i < 10 ? ' <b>*</b>' : ''}</span><i>${i === 0 ? 'Selecione…' : i === 2 ? '🔍 Pesquisar CMDB…' : ''}</i></div>`).join('')}</div>
              <div class="bf-submit"><span class="bf-err">${ic('alert', 13)} Preencha os campos obrigatórios</span><button tabindex="-1">Enviar</button></div>
            </div>
          </div>
          <ul class="bf-pains">
            <li>${ic('x', 13)} Sai do Teams e procura o portal</li>
            <li>${ic('x', 13)} Não sabe a categoria nem o “item de configuração”</li>
            <li>${ic('x', 13)} O técnico liga de volta para perguntar tudo de novo</li>
          </ul>
          <div class="bf-stats">${old.map(s => stat(s, 'bad')).join('')}</div>
        </section>

        <div class="bf-vs"><span>vs</span></div>

        <section class="bf-col new">
          <div class="bf-label"><i></i> Com o Atlas · Microsoft Teams</div>
          <div class="bf-win bf-chat">
            <div class="bf-chat-h">${nexoAv(26)}<b>Atlas</b><span class="tm-app-tag">App</span></div>
            <div class="bf-msgs">
              <div class="bf-m me" style="--d:200ms"><img src="${SAMPLE_PRINT}" alt=""><p>Meu Outlook não envia e-mails. Aparece esse erro 👆</p></div>
              <div class="bf-m bot" style="--d:900ms">
                <span class="bf-ai">${ic('sparkle', 10)} Gerado por IA</span>
                <b>Li o print: erro 0x800CCC0E.</b>
                <p>1. Confira o modo offline <sup>1</sup> · 2. Teste no navegador <sup>2</sup></p>
                <small>${ic('book', 11)} KB0012389 · Base ServiceNow</small>
              </div>
              <div class="bf-m me" style="--d:1600ms"><p>Pode abrir o chamado.</p></div>
              <div class="bf-m bot tk" style="--d:2300ms">
                <div><span class="ok">${ic('check', 12)}</span><b>INC0010248 aberto</b><span class="prio p2">P2</span></div>
                <small>${ic('team', 11)} 14 colegas com o mesmo problema · já vinculado</small>
                <small>${ic('user', 11)} Mensageria já recebeu todo o contexto</small>
              </div>
            </div>
          </div>
          <ul class="bf-pains good">
            <li>${ic('check', 13)} Pede ajuda onde já trabalha</li>
            <li>${ic('check', 13)} A IA lê o print e preenche tudo sozinha</li>
            <li>${ic('check', 13)} O técnico começa sabendo o que fazer</li>
          </ul>
          <div class="bf-stats">${neu.map(s => stat(s, 'good')).join('')}</div>
        </section>
      </div>

      <footer class="bf-foot">
        <button class="btn primary bf-go">${ic('play', 14)} Ver ao vivo</button>
        <span>ou aperte <kbd>A</kbd> para a apresentação automática</span>
      </footer>
    </div>`;
    $('.bf-go').onclick = () => S.auto ? null : App.setView('teams');
  },

  play() {
    const root = $('.bf');
    if (!root) return;
    root.classList.remove('is-play'); void root.offsetWidth; root.classList.add('is-play');
    $$('.bf-stat b', root).forEach(b => {
      const n = +b.dataset.n, suf = b.dataset.suf, t0 = performance.now(), dur = 1400;
      const step = t => {
        const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        b.textContent = Math.round(n * e) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  },
};
