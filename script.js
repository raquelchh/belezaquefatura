// ================================
// LINKS DE KITS E MATERIAIS
// ================================
const KITS = {
  sobrancelhas: [
    { name: 'Kit básico para design de sobrancelhas', link: 'https://meli.la/1qVMS8q' },
    { name: 'Pinças e acessórios de precisão', link: 'https://meli.la/1VFj17B' },
    { name: 'Henna e materiais para treino', link: 'https://meli.la/26jnkZ7' }
  ],
  cilios: [
    { name: 'Kit de cílios para treino', link: 'https://meli.la/1xoo7cK' },
    { name: 'Pinças para extensão de cílios', link: 'https://meli.la/32whjSL' },
    { name: 'Fios e acessórios para aplicação', link: 'https://meli.la/2FikTy5' }
  ],
  maquiagem: [
    { name: 'Kit de pincéis e esponjas', link: 'https://meli.la/23zwzjp' },
    { name: 'Maleta organizadora de maquiagem', link: 'https://meli.la/1oGUdP1' },
    { name: 'Paleta de maquiagem', link: 'https://meli.la/2TBuP2Q' }
  ],
  manicure: [
    { name: 'Kit completo de manicure para iniciantes', link: 'https://meli.la/31JAu7a' },
    { name: 'Alicate profissional e espátula para unhas', link: 'https://meli.la/1au4C97' },
    { name: 'Kit de esmaltes e acessórios para manicure', link: 'https://meli.la/1CLTn1v' }
  ]
};

const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

function affiliateAnchor(url, label, className = 'button button-primary') {
  if (!url) return `<span class="${className}">${escapeHTML(label)}</span>`;
  return `<a class="${className}" href="${escapeHTML(url)}" target="_blank" rel="sponsored noopener noreferrer">${escapeHTML(label)}</a>`;
}

function renderKit(area) {
  const kitItems = document.querySelector('#kitItems');
  if (!kitItems) return;

  const list = (KITS[area] || []).filter(item => item.link);
  kitItems.innerHTML = list.map(item => `
    <div class="kit-item">
      <div><b>${escapeHTML(item.name)}</b></div>
      ${affiliateAnchor(item.link, 'Ver produto →', 'kit-link')}
    </div>
  `).join('');
}

renderKit('sobrancelhas');

document.querySelectorAll('.kit-tab').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.kit-tab').forEach(tab => {
      tab.classList.remove('active');
      tab.setAttribute('aria-selected', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');
    renderKit(button.dataset.kit);
  });
});

// ================================
// QUIZ: QUAL ÁREA COMBINA COM VOCÊ
// ================================
(function initBeautyQuiz() {
  const box = document.getElementById('qzBox');
  if (!box) return;

  const AREAS = {
    sobrancelhas: {
      nome: 'Sobrancelhas',
      link: 'https://go.hotmart.com/X108541901P?dp=1',
      descricao: 'Pode combinar com quem gosta de precisão, simetria e trabalhos com detalhes.',
      cuidados: [
        'Estude mapeamento e simetria antes de atender.',
        'Aprenda os cuidados de higiene dos instrumentos.',
        'Pratique bastante para desenvolver um acabamento consistente.'
      ],
      semana: [
        'Conheça os materiais básicos da área.',
        'Estude os fundamentos do design de sobrancelhas.',
        'Pratique as técnicas em materiais de treino.'
      ]
    },
    cilios: {
      nome: 'Cílios',
      link: 'https://go.hotmart.com/X108542156P?dp=1',
      descricao: 'Pode combinar com quem gosta de precisão, concentração e procedimentos detalhados.',
      cuidados: [
        'Estude higiene e segurança antes de praticar.',
        'Conheça os diferentes tipos de aplicação.',
        'Reserve tempo para desenvolver habilidade e agilidade.'
      ],
      semana: [
        'Conheça os materiais e suas funções.',
        'Estude os cuidados de segurança.',
        'Comece a praticar em manequim de treino.'
      ]
    },
    maquiagem: {
      nome: 'Maquiagem',
      link: 'https://go.hotmart.com/L108542089Y?dp=1',
      descricao: 'Pode combinar com quem gosta de criatividade, cores, estilos e transformações.',
      cuidados: [
        'Monte seu kit aos poucos, sem comprar tudo de uma vez.',
        'Pratique diferentes técnicas e tons de pele.',
        'Construa um portfólio com fotos dos seus trabalhos.'
      ],
      semana: [
        'Estude preparação de pele.',
        'Conheça os produtos essenciais.',
        'Pratique maquiagens e registre os resultados.'
      ]
    },
    manicure: {
      nome: 'Manicure',
      link: 'https://go.hotmart.com/I108542127Y?dp=1',
      descricao: 'Pode combinar com quem gosta de trabalhos manuais, cuidado e contato próximo com clientes.',
      cuidados: [
        'Estude biossegurança, esterilização e descarte.',
        'Pratique preparação e esmaltação das unhas.',
        'Organize um espaço adequado para trabalhar.'
      ],
      semana: [
        'Conheça os materiais básicos.',
        'Estude higiene e preparação das unhas.',
        'Pratique técnicas básicas de esmaltação.'
      ]
    }
  };

  const QUESTIONS = [
    {
      title: 'Quanto você pretende investir para começar?',
      subtitle: 'Considere o curso e os materiais.',
      options: [
        { title: 'Quero começar com pouco', detail: 'Prefiro investir aos poucos', scores: { sobrancelhas: 3, manicure: 2, cilios: 1, maquiagem: 0 } },
        { title: 'Consigo investir um valor moderado', detail: 'Posso comprar o essencial', scores: { sobrancelhas: 2, manicure: 3, cilios: 2, maquiagem: 2 } },
        { title: 'Posso investir um pouco mais', detail: 'Quero ter mais opções de materiais', scores: { sobrancelhas: 1, manicure: 2, cilios: 3, maquiagem: 3 } }
      ]
    },
    {
      title: 'Quanto tempo você tem para estudar e praticar?',
      subtitle: 'Pense na sua rotina atual.',
      options: [
        { title: 'Até 5 horas por semana', detail: 'Tenho pouco tempo disponível', scores: { sobrancelhas: 3, maquiagem: 3, manicure: 2, cilios: 0 } },
        { title: 'Por volta de 10 horas', detail: 'Consigo separar alguns períodos', scores: { sobrancelhas: 2, manicure: 2, maquiagem: 2, cilios: 2 } },
        { title: 'Tenho bastante tempo', detail: 'Posso me dedicar com frequência', scores: { cilios: 3, manicure: 3, maquiagem: 2, sobrancelhas: 2 } }
      ]
    },
    {
      title: 'Onde você imagina trabalhando?',
      subtitle: 'Não precisa ser uma decisão definitiva.',
      options: [
        { title: 'Na minha própria casa', detail: 'Quero montar meu espaço', scores: { manicure: 3, sobrancelhas: 3, cilios: 2, maquiagem: 1 } },
        { title: 'Na casa das clientes ou em eventos', detail: 'Gosto da ideia de me deslocar', scores: { maquiagem: 3, manicure: 1, sobrancelhas: 1, cilios: 0 } },
        { title: 'Em um salão ou estúdio', detail: 'Quero trabalhar em um espaço profissional', scores: { cilios: 3, sobrancelhas: 2, manicure: 2, maquiagem: 1 } }
      ]
    },
    {
      title: 'Qual atividade mais chama sua atenção?',
      subtitle: 'Escolha pelo que você realmente gosta.',
      options: [
        { title: 'Trabalhar com detalhes pequenos', detail: 'Gosto de precisão e capricho', scores: { cilios: 3, sobrancelhas: 3, manicure: 1, maquiagem: 1 } },
        { title: 'Criar e experimentar', detail: 'Gosto de cores e transformações', scores: { maquiagem: 3, manicure: 3, sobrancelhas: 1, cilios: 1 } },
        { title: 'Conversar e cuidar das clientes', detail: 'Gosto de atendimento e relacionamento', scores: { manicure: 3, cilios: 2, sobrancelhas: 2, maquiagem: 2 } }
      ]
    },
    {
      title: 'Quando gostaria de começar a atender?',
      subtitle: 'Lembre-se de que toda técnica exige prática.',
      options: [
        { title: 'Quero começar o quanto antes', detail: 'Estou animada para dar o primeiro passo', scores: { sobrancelhas: 3, manicure: 3, maquiagem: 2, cilios: 1 } },
        { title: 'Daqui a algumas semanas', detail: 'Quero me preparar primeiro', scores: { sobrancelhas: 2, manicure: 2, maquiagem: 3, cilios: 2 } },
        { title: 'Posso estudar com calma', detail: 'Prefiro desenvolver bem a técnica', scores: { cilios: 3, maquiagem: 2, manicure: 2, sobrancelhas: 2 } }
      ]
    }
  ];

  let step = 0;
  let answers = [];

  function showQuestion() {
    const question = QUESTIONS[step];
    box.className = 'qz-box';
    box.innerHTML = `
      <div class="qz-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${QUESTIONS.length}" aria-valuenow="${step}">
        <span style="width:${(step / QUESTIONS.length) * 100}%"></span>
      </div>
      <small class="qz-count">Pergunta ${step + 1} de ${QUESTIONS.length}</small>
      <h3 class="qz-question">${escapeHTML(question.title)}</h3>
      <p class="qz-sub">${escapeHTML(question.subtitle)}</p>
      <div class="qz-options">
        ${question.options.map((option, index) => `
          <button type="button" class="qz-option" data-option="${index}">
            <strong>${escapeHTML(option.title)}</strong>
            <small>${escapeHTML(option.detail)}</small>
          </button>
        `).join('')}
      </div>
      ${step > 0 ? '<button type="button" class="qz-back" id="qzBack">← Voltar</button>' : ''}
    `;

    box.querySelectorAll('[data-option]').forEach(button => {
      button.addEventListener('click', () => {
        answers[step] = Number(button.dataset.option);
        step += 1;
        if (step < QUESTIONS.length) showQuestion();
        else showResult();
      });
    });

    const backButton = document.getElementById('qzBack');
    if (backButton) {
      backButton.addEventListener('click', () => {
        step -= 1;
        showQuestion();
      });
    }
  }

  function showResult() {
    const scores = { sobrancelhas: 0, cilios: 0, maquiagem: 0, manicure: 0 };

    answers.forEach((answer, index) => {
      const points = QUESTIONS[index].options[answer].scores;
      Object.keys(points).forEach(area => { scores[area] += points[area]; });
    });

    const ranking = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);
    const winnerKey = ranking[0];
    const winner = AREAS[winnerKey];
    const runnerUp = AREAS[ranking[1]];
    const closeResult = scores[ranking[0]] - scores[ranking[1]] <= 1;

    const bars = ranking.map((area, index) => `
      <div class="qz-bar ${index ? 'secondary' : ''}">
        <span>${AREAS[area].nome}</span>
        <div class="qz-bar-track">
          <span style="width:${(scores[area] / 15) * 100}%"></span>
        </div>
      </div>
    `).join('');

    box.className = 'qz-box qz-result';
    box.innerHTML = `
      <span class="eyebrow">SEU RESULTADO</span>
      <h3>${winner.nome}</h3>
      <p>${escapeHTML(winner.descricao)}</p>
      ${closeResult ? `<p><strong>${runnerUp.nome}</strong> também teve uma pontuação próxima. Vale conhecer as duas áreas antes de decidir.</p>` : ''}
      <h4>Veja sua afinidade com cada área</h4>
      <div class="qz-bars">${bars}</div>
      <h4>O que vale considerar</h4>
      <ul>${winner.cuidados.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>
      <h4>Um primeiro plano para sua semana</h4>
      <ol>${winner.semana.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ol>
      <div class="qz-actions">
        <a class="qz-btn primary" href="${winner.link}" target="_blank" rel="sponsored noopener noreferrer">Conhecer o curso de ${winner.nome} →</a>
        <button class="qz-btn secondary" type="button" id="qzKit">Ver materiais</button>
        <button class="qz-btn secondary" type="button" id="qzShare">Compartilhar resultado</button>
        <button class="qz-btn secondary" type="button" id="qzAgain">Refazer teste</button>
      </div>
      <p class="qz-note">Este teste é uma orientação inicial com intenção em ajudar, sem obrigação. O resultado considera suas respostas e características gerais de cada área. Antes de comprar, confira conteúdo, preço e condições na página oficial do curso.</p>
    `;

    document.getElementById('qzAgain').addEventListener('click', () => {
      step = 0;
      answers = [];
      showQuestion();
    });

    document.getElementById('qzKit').addEventListener('click', () => {
      const tab = document.querySelector(`.kit-tab[data-kit="${winnerKey}"]`);
      if (tab) tab.click();
      document.getElementById('kits')?.scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('qzShare').addEventListener('click', () => {
      const message = `Fiz o teste do Beleza que Fatura e meu resultado foi ${winner.nome}! Descubra a sua área: ${location.origin}${location.pathname}#teste`;
      if (navigator.share) {
        navigator.share({ title: 'Qual profissão de beleza combina comigo?', text: message }).catch(() => {});
      } else {
        window.open('https://wa.me/?text=' + encodeURIComponent(message), '_blank', 'noopener');
      }
    });

    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  showQuestion();
})();

// ================================
// MENU, CABEÇALHO E ANO DO RODAPÉ
// ================================
const menuToggle = document.querySelector('#menuToggle');
const nav = document.querySelector('#nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const header = document.querySelector('#header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

