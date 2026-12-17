// ===== GOOGLE ANALYTICS =====
function registrarEvento(nome, parametros = {}) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', nome, {
      ...parametros,
      transport_type: 'beacon'
    });
  }
}

// Acompanha cliques nos links do site
document.addEventListener('click', function (e) {
  const link = e.target.closest('a[href]');
  if (!link) return;

  const url = link.href;
  const texto = link.innerText.trim().replace(/\s+/g, ' ').slice(0, 100);

  if (url.includes('hotmart.com')) {
    registrarEvento('course_click', {
      item_name: texto,
      link_url: url,
      link_text: texto
    });
  }

  else if (url.includes('meli.la')) {
    registrarEvento('kit_click', {
      item_name: texto,
      link_url: url,
      link_text: texto
    });
  }

  else if (url.includes('wa.me')) {
    registrarEvento('whatsapp_click', {
      link_url: url,
      link_text: texto
    });
  }

  else if (url.includes('instagram.com')) {
    registrarEvento('instagram_click', {
      link_url: url,
      link_text: texto
    });
  }
});

// ===== DADOS: uma única fonte para trilhas, kits e quiz =====
const AREAS = {
  sobrancelhas: {
    nome: 'Sobrancelhas',
    link: 'https://go.hotmart.com/X108541901P?dp=1',
    descricao: 'Pode combinar com quem gosta de precisão, simetria e trabalhos com detalhes.',
    cuidados: ['Estude mapeamento e simetria antes de atender.', 'Aprenda os cuidados de higiene dos instrumentos.', 'Pratique bastante para desenvolver um acabamento consistente.'],
    semana: ['Conheça os materiais básicos da área.', 'Estude os fundamentos do design de sobrancelhas.', 'Pratique as técnicas em materiais de treino.'],
    kit: [
      ['Kit básico para design de sobrancelhas', 'https://meli.la/1qVMS8q'],
      ['Pinças e acessórios de precisão', 'https://meli.la/1VFj17B'],
      ['Henna e materiais para treino', 'https://meli.la/26jnkZ7']
    ]
  },
  cilios: {
    nome: 'Cílios', link: 'https://go.hotmart.com/X108542156P?dp=1',
    descricao: 'Pode combinar com quem gosta de precisão, concentração e procedimentos detalhados.',
    cuidados: ['Estude higiene e segurança antes de praticar.', 'Conheça os diferentes tipos de aplicação.', 'Reserve tempo para desenvolver habilidade e agilidade.'],
    semana: ['Conheça os materiais e suas funções.', 'Estude os cuidados de segurança.', 'Comece a praticar em manequim de treino.'],
    kit: [
      ['Kit de cílios para treino', 'https://meli.la/1xoo7cK'],
      ['Pinças para extensão de cílios', 'https://meli.la/32whjSL'],
      ['Fios e acessórios para aplicação', 'https://meli.la/2FikTy5']
    ]
  },
  maquiagem: {
    nome: 'Maquiagem', link: 'https://go.hotmart.com/L108542089Y?dp=1',
    descricao: 'Pode combinar com quem gosta de criatividade, cores, estilos e transformações.',
    cuidados: ['Monte seu kit aos poucos, sem comprar tudo de uma vez.', 'Pratique diferentes técnicas e tons de pele.', 'Construa um portfólio com fotos dos seus trabalhos.'],
    semana: ['Estude preparação de pele.', 'Conheça os produtos essenciais.', 'Pratique maquiagens e registre os resultados.'],
    kit: [
      ['Kit de pincéis e esponjas', 'https://meli.la/23zwzjp'],
      ['Maleta organizadora de maquiagem', 'https://meli.la/1oGUdP1'],
      ['Paleta de maquiagem', 'https://meli.la/2TBuP2Q']
    ]
  },
  manicure: {
    nome: 'Manicure', link: 'https://go.hotmart.com/I108542127Y?dp=1',
    descricao: 'Pode combinar com quem gosta de trabalhos manuais, cuidado e contato próximo com clientes.',
    cuidados: ['Estude biossegurança, esterilização e descarte.', 'Pratique preparação e esmaltação das unhas.', 'Organize um espaço adequado para trabalhar.'],
    semana: ['Conheça os materiais básicos.', 'Estude higiene e preparação das unhas.', 'Pratique técnicas básicas de esmaltação.'],
    kit: [
      ['Kit completo de manicure para iniciantes', 'https://meli.la/31JAu7a'],
      ['Alicate profissional e espátula para unhas', 'https://meli.la/1au4C97'],
      ['Kit de esmaltes e acessórios para manicure', 'https://meli.la/1CLTn1v']
    ]
  }
};

const KEYS = Object.keys(AREAS);
const REL = 'sponsored noopener noreferrer';
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// ===== KITS =====
function renderKit(key) {
  const list = $('#kitItems');
  if (!list || !AREAS[key]) return;

  list.innerHTML = AREAS[key].kit.map(([nome, link]) => `
    <div class="kit-item">
      <b>${nome}</b>
      <a href="${link}" target="_blank" rel="${REL}">Ver produto →</a>
    </div>
  `).join('');

  $$('.kit-tab').forEach(t => {
    const on = t.dataset.kit === key;
    t.classList.toggle('active', on);
    t.setAttribute('aria-selected', on);
  });
}

$('#kitTabs')?.addEventListener('click', e => {
  const tab = e.target.closest('.kit-tab');
  if (tab) renderKit(tab.dataset.kit);
});

renderKit(KEYS[0]);

// ===== QUIZ =====
const QUESTIONS = [
  ['Quanto você pretende investir para começar?', 'Considere o curso e os materiais.', [
    ['Quero começar com pouco', 'Prefiro investir aos poucos', [3, 1, 0, 2]],
    ['Consigo investir um valor moderado', 'Posso comprar o essencial', [2, 2, 2, 3]],
    ['Posso investir um pouco mais', 'Quero ter mais opções de materiais', [1, 3, 3, 2]]
  ]],
  ['Quanto tempo você tem para estudar e praticar?', 'Pense na sua rotina atual.', [
    ['Até 5 horas por semana', 'Tenho pouco tempo disponível', [3, 0, 3, 2]],
    ['Por volta de 10 horas', 'Consigo separar alguns períodos', [2, 2, 2, 2]],
    ['Tenho bastante tempo', 'Posso me dedicar com frequência', [2, 3, 2, 3]]
  ]],
  ['Onde você imagina trabalhando?', 'Não precisa ser uma decisão definitiva.', [
    ['Na minha própria casa', 'Quero montar meu espaço', [3, 2, 1, 3]],
    ['Na casa das clientes ou em eventos', 'Gosto da ideia de me deslocar', [1, 0, 3, 1]],
    ['Em um salão ou estúdio', 'Quero trabalhar em um espaço profissional', [2, 3, 1, 2]]
  ]],
  ['Qual atividade mais chama sua atenção?', 'Escolha pelo que você realmente gosta.', [
    ['Trabalhar com detalhes pequenos', 'Gosto de precisão e capricho', [3, 3, 1, 1]],
    ['Criar e experimentar', 'Gosto de cores e transformações', [1, 1, 3, 3]],
    ['Conversar e cuidar das clientes', 'Gosto de atendimento e relacionamento', [2, 2, 2, 3]]
  ]],
  ['Quando gostaria de começar a atender?', 'Lembre-se de que toda técnica exige prática.', [
    ['Quero começar o quanto antes', 'Estou animada para dar o primeiro passo', [3, 1, 2, 3]],
    ['Daqui a algumas semanas', 'Quero me preparar primeiro', [2, 2, 3, 2]],
    ['Posso estudar com calma', 'Prefiro desenvolver bem a técnica', [2, 3, 2, 2]]
  ]]
];

(function quiz() {
  const box = $('#qzBox');
  if (!box) return;

  let step = 0;
  let answers = [];

  const li = arr => arr.map(t => `<li>${t}</li>`).join('');

  function showQuestion() {
    const [title, sub, options] = QUESTIONS[step];

    box.className = 'qz-box';
    box.innerHTML = `
      <div class="qz-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${QUESTIONS.length}" aria-valuenow="${step}">
        <span style="width:${step / QUESTIONS.length * 100}%"></span>
      </div>
      <small class="qz-count">Pergunta ${step + 1} de ${QUESTIONS.length}</small>
      <h3 class="qz-question">${title}</h3>
      <p class="qz-sub">${sub}</p>
      <div class="qz-options">
        ${options.map(([t, d], i) => `
          <button type="button" class="qz-option" data-i="${i}">
            <strong>${t}</strong>
            <small>${d}</small>
          </button>
        `).join('')}
      </div>
      ${step ? '<button type="button" class="qz-back">← Voltar</button>' : ''}
    `;
  }

  function showResult() {
    const score = KEYS.map((_, i) =>
      answers.reduce((sum, a, q) => sum + QUESTIONS[q][2][a][2][i], 0)
    );

    const rank = KEYS.map((k, i) => ({ k, s: score[i] }))
      .sort((a, b) => b.s - a.s);

    const win = AREAS[rank[0].k];
    const second = AREAS[rank[1].k];

    // Registra a conclusão do teste
    registrarEvento('quiz_complete', {
      result_area: win.nome
    });

    box.className = 'qz-box qz-result';

    box.innerHTML = `
      <span class="eyebrow">Seu resultado</span>
      <h3>${win.nome}</h3>
      <p>${win.descricao}</p>

      ${rank[0].s - rank[1].s <= 1
        ? `<p><strong>${second.nome}</strong> também teve uma pontuação próxima. Vale conhecer as duas áreas antes de decidir.</p>`
        : ''
      }

      <h4>Veja sua afinidade com cada área</h4>

      <div class="qz-bars">
        ${rank.map(({ k, s }, i) => `
          <div class="qz-bar${i ? ' secondary' : ''}">
            <span>${AREAS[k].nome}</span>
            <div class="qz-bar-track">
              <span style="width:${s / 15 * 100}%"></span>
            </div>
          </div>
        `).join('')}
      </div>

      <h4>O que vale considerar</h4>
      <ul>${li(win.cuidados)}</ul>

      <h4>Um primeiro plano para sua semana</h4>
      <ol>${li(win.semana)}</ol>

      <div class="qz-actions">
        <a class="qz-btn primary" href="${win.link}" target="_blank" rel="${REL}">
          Conhecer o curso de ${win.nome} →
        </a>
        <button class="qz-btn" type="button" data-act="kit">Ver materiais</button>
        <button class="qz-btn" type="button" data-act="share">Compartilhar resultado</button>
        <button class="qz-btn" type="button" data-act="again">Refazer teste</button>
      </div>

      <p class="qz-note">
        Este teste é uma orientação inicial, sem obrigação. O resultado considera suas respostas e características gerais de cada área. Antes de comprar, confira conteúdo, preço e condições na página oficial do curso.
      </p>
    `;

    box.dataset.win = rank[0].k;
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  box.addEventListener('click', e => {
    const opt = e.target.closest('[data-i]');
    const act = e.target.closest('[data-act]')?.dataset.act;

    if (opt) {
      answers[step++] = +opt.dataset.i;
      step < QUESTIONS.length ? showQuestion() : showResult();
    }

    else if (e.target.closest('.qz-back')) {
      step--;
      showQuestion();
    }

    else if (act === 'again') {
      step = 0;
      answers = [];
      showQuestion();
    }

    else if (act === 'kit') {
      renderKit(box.dataset.win);
      $('#kits').scrollIntoView({ behavior: 'smooth' });
    }

    else if (act === 'share') {
      const texto = `Fiz o teste do Beleza que Fatura e meu resultado foi ${AREAS[box.dataset.win].nome}! Descubra a sua área: ${location.origin}${location.pathname}#teste`;

      registrarEvento('share', {
        content_type: 'quiz_result',
        item_name: AREAS[box.dataset.win].nome
      });

      if (navigator.share) {
        navigator.share({
          title: 'Qual profissão de beleza combina comigo?',
          text: texto
        }).catch(() => {});
      } else {
        window.open(
          'https://wa.me/?text=' + encodeURIComponent(texto),
          '_blank',
          'noopener'
        );
      }
    }
  });

  showQuestion();
})();

// ===== MENU E RODAPÉ =====
const nav = $('#nav');
const toggle = $('#menuToggle');

if (nav && toggle) {
  const setMenu = open => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  };

  toggle.addEventListener('click', () => {
    setMenu(!nav.classList.contains('open'));
  });

  $$('a', nav).forEach(a => {
    a.addEventListener('click', () => setMenu(false));
  });
}

if ($('#year')) {
  $('#year').textContent = new Date().getFullYear();
}