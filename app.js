/**
 * ==========================================================
 * PORTAL CAÍQUE SUPERMERCADOS - ENGINE PRINCIPAL
 * ==========================================================
 * Lógica da Single Page Application (SPA), Roteador, Encarte 
 * de Ofertas, Lista de Compras, Calculadora de Churrasco, 
 * Receitas Interativas, Horário de Funcionamento e Formulários.
 */

// ==========================================
// 1. BANCO DE DADOS DE OFERTAS (REMOVIDO)
// ==========================================

// ==========================================
// 2. BANCO DE DADOS DE RECEITAS (Mock de Alta Fidelidade)
// ==========================================
const RECEITAS_DB = [
  {
    id: 'r1',
    title: 'Nhoque de Batata ao Molho Pomodoro',
    category: 'quentes',
    prepTime: '45 min',
    difficulty: 'Fácil',
    servings: '4 porções',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=500&q=80',
    ingredients: [
      { name: 'Batata Monalisa', qty: '1 kg' },
      { name: 'Farinha de Trigo', qty: '200g' },
      { name: 'Ovo de Galinha', qty: '1 un' },
      { name: 'Tomate Italiano Selecionado Extra', qty: '800g' },
      { name: 'Cebola Roxa Nacional de Primeira', qty: '1 un' },
      { name: 'Queijo Parmesão Ralado', qty: '50g' },
      { name: 'Sal e Azeite de Oliva', qty: 'a gosto' }
    ],
    steps: [
      'Cozinhe as batatas com casca em bastante água até ficarem macias. Descasque-as ainda quentes e esprema.',
      'Deixe esfriar, junte o ovo batido, uma pitada de sal e vá adicionando farinha de trigo aos poucos até dar o ponto de modelar.',
      'Faça rolinhos compridos e corte em pequenos nhoques de cerca de 2cm.',
      'Cozinhe os nhoques em água fervente abundante com sal. Assim que subirem à superfície, retire-os com uma escumadeira.',
      'Refogue a cebola picada em azeite, junte os tomates pelados amassados, ajuste o sal e deixe apurar por 15 minutos.',
      'Misture o molho pomodoro bem quente aos nhoques, polvilhe queijo parmesão ralado por cima e sirva imediatamente.'
    ]
  },
  {
    id: 'r2',
    title: 'Salada Refrescante de Verão',
    category: 'frios',
    prepTime: '15 min',
    difficulty: 'Muito Fácil',
    servings: '2 porções',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80',
    ingredients: [
      { name: 'Folhas de Alface Crespa', qty: '1 maço' },
      { name: 'Tomate Italiano Selecionado Extra', qty: '2 un' },
      { name: 'Cebola Roxa Nacional de Primeira', qty: '1/2 un' },
      { name: 'Uva Sem Semente Thompson', qty: '100g' },
      { name: 'Azeite de Oliva Extra Virgem', qty: '3 colheres de sopa' },
      { name: 'Limão Siciliano', qty: '1 un' },
      { name: 'Queijo Branco em Cubos', qty: '150g' }
    ],
    steps: [
      'Lave e seque muito bem todas as folhas de alface. Rasgue-as grosseiramente com as mãos e coloque em uma travessa.',
      'Corte os tomates italianos em rodelas médias e a cebola roxa em fatias finíssimas.',
      'Corte as uvas thompson ao meio no sentido do comprimento.',
      'Disponha os tomates, a cebola roxa, as uvas e os cubos de queijo branco harmoniosamente por cima das folhas de alface.',
      'Em um potinho separado, emulsione o azeite com o suco do limão siciliano, uma pitada de sal e pimenta-do-reino moída.',
      'Regue toda a salada com o molho emulsionado minutos antes de servir para manter a crocância das folhas.'
    ]
  },
  {
    id: 'r3',
    title: 'Bolo Caseiro Cremoso de Fubá',
    category: 'paes',
    prepTime: '50 min',
    difficulty: 'Fácil',
    servings: '8 porções',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80',
    ingredients: [
      { name: 'Fubá de Milho Mimoso', qty: '2 xícaras' },
      { name: 'Farinha de Trigo', qty: '1 xícara' },
      { name: 'Açúcar Refinado', qty: '2 xícaras' },
      { name: 'Leite Integral Caíque', qty: '3 xícaras' },
      { name: 'Óleo de Soja Refinado', qty: '1/2 xícara' },
      { name: 'Ovos Inteiros', qty: '3 un' },
      { name: 'Fermento em Pó Químico', qty: '1 colher de sopa' }
    ],
    steps: [
      'Pré-aqueça o forno a 180°C e unte uma forma redonda com furo central com óleo e farinha.',
      'No liquidificador, adicione os ovos, o leite integral, o óleo e o açúcar. Bata bem por cerca de 2 minutos.',
      'Acrescente o fubá e a farinha de trigo e bata até obter uma mistura homogênea e bastante líquida.',
      'Por último, adicione o fermento em pó químico e use a função pulsar do liquidificador rapidamente apenas para misturar.',
      'Despeje a massa na forma untada e asse no forno pré-aquecido por 35 a 40 minutos (faça o teste do palito).',
      'Deixe amornar por 10 minutos, desenforme com cuidado e sirva quentinho acompanhado de um bom café torrado moído Caíque.'
    ]
  },
  {
    id: 'r4',
    title: 'Mousse Aerado de Chocolate Belga',
    category: 'sobremesas',
    prepTime: '30 min',
    difficulty: 'Médio',
    servings: '6 porções',
    image: 'https://images.unsplash.com/photo-1541795795328-f073b763494e?auto=format&fit=crop&w=500&q=80',
    ingredients: [
      { name: 'Chocolate Meio Amargo Nobre', qty: '200g' },
      { name: 'Creme de Leite Fresco', qty: '1 lata' },
      { name: 'Claras de Ovo Extra', qty: '3 un' },
      { name: 'Gemas de Ovo (Peneiradas)', qty: '3 un' },
      { name: 'Açúcar Refinado', qty: '3 colheres de sopa' },
      { name: 'Essência de Baunilha', qty: '1 colher de chá' }
    ],
    steps: [
      'Pique o chocolate meio amargo e derreta-o em banho-maria ou no micro-ondas (pausando de 30 em 30 segundos).',
      'Incorpore o creme de leite e a essência de baunilha ao chocolate derretido, mexendo bem até formar um ganache liso. Deixe amornar.',
      'Junte as gemas peneiradas, uma a uma, ao ganache morno, mexendo energicamente.',
      'Bata as claras em neve na batedeira. Quando começarem a firmar, junte o açúcar aos poucos, batendo até obter picos firmes.',
      'Misture delicadamente as claras em neve ao creme de chocolate, fazendo movimentos suaves de baixo para cima para não perder a aeração.',
      'Distribua em taças individuais e leve à geladeira por no mínimo 4 horas antes de servir decorado com raspas de chocolate.'
    ]
  }
];

// ==========================================
// 3. ESTADO GLOBAL DA APLICAÇÃO (SPA)
// ==========================================

// ==========================================
// 4. SISTEMA DE ROTAS DA SPA
// ==========================================
const initRouter = () => {
  const navItems = document.querySelectorAll('.nav-list > .nav-item');
  const viewPages = document.querySelectorAll('.view-page');

  const navigateTo = (hash) => {
    // Normalização da rota principal
    let targetView = 'inicio';
    let subCategory = '';

    if (hash.startsWith('#dicas')) {
      targetView = 'dicas';
      subCategory = hash.replace('#dicas-', '');
      if (subCategory === '#dicas') subCategory = 'adega'; // Padrão
    } else if (hash.startsWith('#receitas')) {
      targetView = 'receitas';
      subCategory = hash.replace('#receitas-', '');
      if (subCategory === '#receitas') subCategory = 'todos'; // Padrão
    } else if (hash) {
      targetView = hash.replace('#', '');
    }

    // Validação de segurança de view
    const viewElement = document.getElementById(`view-${targetView}`);
    if (!viewElement) {
      targetView = 'inicio';
    }

    // Toggle active classe nas views da SPA
    viewPages.forEach(page => {
      page.classList.remove('active');
    });
    document.getElementById(`view-${targetView}`).classList.add('active');

    // Atualiza links de navegação no topo
    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('data-view') === targetView) {
        item.classList.add('active');
      }
    });

    // Se estiver navegando para abas internas (Dicas / Receitas)
    if (targetView === 'dicas' && subCategory) {
      switchDicasPane(subCategory);
    } else if (targetView === 'receitas' && subCategory) {
      filterRecipes(subCategory);
    }

    // Fecha menu hambúrguer no mobile após clique
    document.getElementById('main-nav').classList.remove('active');
    document.getElementById('mobile-menu-btn').innerHTML = '<i class="fa-solid fa-bars"></i>';

    // Rola de forma suave ao topo da página ao navegar
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Escuta alteração da rota no navegador
  window.addEventListener('hashchange', () => {
    navigateTo(window.location.hash);
  });

  // Carrega rota inicial
  navigateTo(window.location.hash || '#inicio');
};

// ==========================================
// 5. MOTOR DE RENDERIZAÇÃO DE OFERTAS & BUSCA (REMOVIDO)
// ==========================================

// ==========================================
// 6. MOTOR DE RENDERIZAÇÃO DE RECEITAS
// ==========================================
const initRecipes = () => {
  const container = document.getElementById('recipes-container');
  const catButtons = document.querySelectorAll('.receitas-categories .btn-category');

  if (!container) return;

  const buildRecipeCardHTML = (recipe) => `
    <div class="recipe-card" onclick="openRecipeModal('${recipe.id}')" data-category="${recipe.category}">
      <div class="recipe-img-container">
        <img src="${recipe.image}" alt="${recipe.title}" class="recipe-img" loading="lazy">
        <span class="recipe-badge">${recipe.prepTime}</span>
      </div>
      <div class="recipe-info">
        <span class="recipe-difficulty"><i class="fa-solid fa-circle" style="font-size: 0.5rem; color: var(--secondary-color);"></i> ${recipe.difficulty}</span>
        <h4 class="recipe-title">${recipe.title}</h4>
        <div class="recipe-meta">
          <span><i class="fa-solid fa-users"></i> ${recipe.servings}</span>
          <span style="color: var(--primary-color); font-weight: 600;">Ver Receita <i class="fa-solid fa-arrow-right" style="font-size: 0.8rem;"></i></span>
        </div>
      </div>
    </div>
  `;

  // Função global de filtragem
  window.filterRecipes = (cat) => {
    catButtons.forEach(btn => {
      btn.classList.remove('active');
      if (btn.getAttribute('data-recipe-filter') === cat) {
        btn.classList.add('active');
      }
    });

    const filtered = cat === 'todos' ? RECEITAS_DB : RECEITAS_DB.filter(r => r.category === cat);
    container.innerHTML = filtered.map(buildRecipeCardHTML).join('');
  };

  // Eventos das categorias
  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-recipe-filter');
      window.filterRecipes(cat);
    });
  });

  // Inicial
  window.filterRecipes('todos');
};

// ==========================================
// 7. MODAL DETALHE DE RECEITA
// ==========================================
window.openRecipeModal = (recipeId) => {
  const modal = document.getElementById('recipe-modal');
  const content = document.getElementById('recipe-modal-content');
  const recipe = RECEITAS_DB.find(r => r.id === recipeId);

  if (!modal || !content || !recipe) return;

  const ingredientsListHTML = recipe.ingredients.map(ing => `
    <li><i class="fa-solid fa-check"></i> <span><strong>${ing.qty}</strong> de ${ing.name}</span></li>
  `).join('');

  const stepsListHTML = recipe.steps.map(step => `
    <li>${step}</li>
  `).join('');

  content.innerHTML = `
    <button class="btn-close-modal" onclick="closeRecipeModal()" title="Fechar"><i class="fa-solid fa-xmark"></i></button>
    <div class="recipe-detail-hero" style="background-image: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.85)), url('${recipe.image}');">
      <div class="recipe-detail-header">
        <span class="recipe-badge" style="position:static; margin-bottom: 0.5rem; display:inline-block;">${recipe.prepTime}</span>
        <h3 class="recipe-detail-title">${recipe.title}</h3>
      </div>
    </div>
    <div class="recipe-detail-body">
      <div class="recipe-ingredients">
        <h4><i class="fa-solid fa-carrot"></i> Ingredientes</h4>
        <ul class="ingredients-list">
          ${ingredientsListHTML}
        </ul>
      </div>
      <div class="recipe-steps">
        <h4><i class="fa-solid fa-utensils"></i> Modo de Preparo</h4>
        <ul class="steps-list">
          ${stepsListHTML}
        </ul>
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.closeRecipeModal = () => {
  const modal = document.getElementById('recipe-modal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
};

// ==========================================
// 8. GERENCIADOR DA LISTA DE COMPRAS (DRAWER) - REMOVIDO
// ==========================================

// ==========================================
// 10. CALCULADORA DE CHURRASCO
// ==========================================
const initBbqCalculator = () => {
  const menInput = document.getElementById('bbq-men');
  const womenInput = document.getElementById('bbq-women');
  const kidsInput = document.getElementById('bbq-kids');
  const resultsContainer = document.getElementById('bbq-results-container');
  const checks = document.querySelectorAll('.bbq-options-checkbox input');

  if (!menInput || !womenInput || !kidsInput || !resultsContainer) return;

  let bbqResultsList = [];

  const calculate = () => {
    const men = parseInt(menInput.value) || 0;
    const women = parseInt(womenInput.value) || 0;
    const kids = parseInt(kidsInput.value) || 0;
    const withAlcohol = document.getElementById('bbq-drinks').checked;
    const withSoftDrinks = document.getElementById('bbq-non-drinks').checked;

    // Fórmulas
    const meatMen = men * 450;       // g
    const meatWomen = women * 350;   // g
    const meatKids = kids * 200;     // g
    const totalMeat = (meatMen + meatWomen + meatKids) / 1000; // kg

    const beerMen = withAlcohol ? men * 3 : 0;     // latas
    const beerWomen = withAlcohol ? women * 2 : 0; // latas
    const totalBeer = beerMen + beerWomen;

    const softMen = withSoftDrinks ? men * 0.5 : 0;       // L
    const softWomen = withSoftDrinks ? women * 0.5 : 0;   // L
    const softKids = withSoftDrinks ? kids * 0.4 : 0;     // L
    const totalSoft = Math.ceil(softMen + softWomen + softKids); // L (garrafas 2L aprox)

    // Acompanhamentos
    const totalBread = Math.ceil((men + women) * 1.5 + kids * 0.8); // unidades pão de alho
    const totalCharcoal = Math.ceil(totalMeat / 2.5); // sacos de carvão

    // Organiza lista
    bbqResultsList = [
      { name: 'Carnes Mistas (Bovina/Frango/Linguiça)', qty: `${totalMeat.toFixed(2)} kg`, rawQty: totalMeat, price: 34.90, category: 'acougue' },
      { name: 'Pão de Alho Caíque Especial', qty: `${totalBread} unidades`, rawQty: totalBread, price: 9.98, category: 'mercearia' },
      { name: 'Carvão Vegetal (Saco 3kg)', qty: `${totalCharcoal} pacotes`, rawQty: totalCharcoal, price: 14.90, category: 'mercearia' }
    ];

    if (totalBeer > 0) {
      bbqResultsList.push({ name: 'Cerveja Duplo Malte (Lata 350ml)', qty: `${totalBeer} latas`, rawQty: totalBeer, price: 3.49, category: 'adega' });
    }

    if (totalSoft > 0) {
      bbqResultsList.push({ name: 'Refrigerante Cola Pet 2L', qty: `${Math.ceil(totalSoft/2)} garrafas`, rawQty: Math.ceil(totalSoft/2), price: 8.90, category: 'mercearia' });
    }

    // Render na tela
    resultsContainer.innerHTML = bbqResultsList.map(item => `
      <div class="bbq-result-row">
        <span>${item.name}</span>
        <span>${item.qty}</span>
      </div>
    `).join('');
  };

  // Event Listeners dos contadores
  document.querySelectorAll('.btn-counter').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const action = btn.getAttribute('data-action');
      const input = document.getElementById(targetId);
      if (!input) return;

      let val = parseInt(input.value) || 0;
      if (action === 'increase') val++;
      if (action === 'decrease' && val > 0) val--;
      
      input.value = val;
      calculate();
    });
  });

  // Checkbox event change
  checks.forEach(check => {
    check.addEventListener('change', calculate);
  });

  // Calculo Inicial
  calculate();
};

// Alternar abas na tela de Dicas
const switchDicasPane = (paneName) => {
  const items = document.querySelectorAll('.dicas-menu-item');
  const panes = document.querySelectorAll('.dicas-content-pane');

  items.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('data-pane') === paneName) {
      item.classList.add('active');
    }
  });

  panes.forEach(pane => {
    pane.classList.remove('active');
  });

  const activePane = document.getElementById(`pane-${paneName}`);
  if (activePane) activePane.classList.add('active');
};

// Eventos de clique nas Dicas
const initDicasMenu = () => {
  const items = document.querySelectorAll('.dicas-menu-item');
  items.forEach(item => {
    item.addEventListener('click', () => {
      const pane = item.getAttribute('data-pane');
      // Muda o hash URL para manter roteador atualizado
      window.location.hash = `#dicas-${pane}`;
    });
  });
};

// ==========================================
// 11. LOCALIZADOR DE LOJAS & HORÁRIOS DINA
// ==========================================
const initStoresLocator = () => {
  const cards = document.querySelectorAll('.store-card');
  const iframe = document.getElementById('gmaps-iframe');

  const STORE_MAP_QUERIES = {
    samambaia208: 'QN 208 Conjunto A, Lotes 02 - Samambaia Norte, DF',
    samambaia610: 'QS 610 Conjunto A, Lotes 01 - Samambaia Norte, DF',
    samambaiasul: 'QS 111 Conjunto A, Lotes 01 - Samambaia Sul, DF',
    ceilandia: 'EQNO 05/07 BL A LOJA 01/05 - Ceilândia, DF',
    riacho: 'RF QD SUL 14 LOTE D LOJAS 53 A 56 - Riacho Fundo I, DF',
    sobradinho: 'QUADRA 08 COMERCIO LOCAL 20 LOJAS 01/04 - Sobradinho, DF'
  };

  const checkStatus = () => {
    const now = new Date();
    const day = now.getDay(); // 0 = Domingo, 1 = Segunda...
    const hour = now.getHours();
    const minute = now.getMinutes();
    const currentMinutes = hour * 60 + minute;

    let isOpen = false;

    if (day === 0) { // Domingo e Feriados
      // 08:00 (480 min) às 20:00 (1200 min)
      if (currentMinutes >= 480 && currentMinutes < 1200) isOpen = true;
    } else { // Segunda a Sábado
      // 07:00 (420 min) às 22:00 (1320 min)
      if (currentMinutes >= 420 && currentMinutes < 1320) isOpen = true;
    }

    const setStatus = (id) => {
      const badge = document.getElementById(`status-${id}`);
      if (!badge) return;

      if (isOpen) {
        badge.innerText = 'Aberto Agora';
        badge.className = 'store-status-badge open';
      } else {
        badge.innerText = 'Fechado no momento';
        badge.className = 'store-status-badge closed';
      }
    };

    setStatus('samambaia208');
    setStatus('samambaia610');
    setStatus('samambaiasul');
    setStatus('ceilandia');
    setStatus('riacho');
    setStatus('sobradinho');
  };

  // Eventos de clique nas lojas para atualizar o Google Maps real
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-store-id');
      
      // Destacar o card selecionado
      cards.forEach(c => c.style.borderColor = '');
      card.style.borderColor = 'var(--secondary-color)';

      // Atualizar o iframe do mapa
      if (iframe && STORE_MAP_QUERIES[id]) {
        iframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(STORE_MAP_QUERIES[id])}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
      }
    });
  });

  // Destaque inicial na primeira loja
  if (cards.length > 0) {
    cards[0].style.borderColor = 'var(--secondary-color)';
  }

  checkStatus();
  // Atualiza a cada 1 minuto
  setInterval(checkStatus, 60000);
};

// ==========================================
// 12. SISTEMA DE TOAST E VALIDAÇÃO DE FORMS
// ==========================================
window.showToast = (message) => {
  const toast = document.getElementById('alert-toast');
  const toastMsg = document.getElementById('alert-toast-message');

  if (!toast || !toastMsg) return;

  toastMsg.innerHTML = message;
  toast.classList.add('active');

  setTimeout(() => {
    toast.classList.remove('active');
  }, 3000);
};

const initFormSubmissions = () => {
  const formCard = document.getElementById('frmCadastroCard');
  const formContact = document.getElementById('frmContato');
  const formCareers = document.getElementById('frmCareers');
  const formNews = document.getElementById('frmNewsletter');

  const buildSuccessScreen = (title, message) => `
    <div class="form-success-overlay">
      <div class="success-icon-animated">
        <i class="fa-solid fa-circle-check"></i>
      </div>
      <h3 style="font-size: 1.8rem; color: var(--primary-color); margin-bottom: 1rem;">${title}</h3>
      <p style="color: var(--text-muted); font-size: 1rem; margin-bottom: 2rem;">${message}</p>
      <button class="btn btn-primary" onclick="window.location.reload()">Voltar ao Início</button>
    </div>
  `;

  // Formulário Solicitação de Cartão (Multi-step)
  if (formCard) {
    const nextBtns = document.querySelectorAll('.btn-next-step');
    const prevBtns = document.querySelectorAll('.btn-prev-step');
    const stepPanes = document.querySelectorAll('.form-step-pane');
    const nodes = document.querySelectorAll('.step-indicator-node');

    const updateStep = (step) => {
      stepPanes.forEach(p => p.classList.remove('active'));
      document.getElementById(`pane-step${step}`).classList.add('active');

      nodes.forEach((node, idx) => {
        node.classList.remove('active', 'completed');
        if (idx + 1 < step) {
          node.classList.add('completed');
        } else if (idx + 1 === step) {
          node.classList.add('active');
        }
      });
    };

    nextBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const current = parseInt(btn.getAttribute('data-current'));
        
        // Simulação básica de validação do step corrente
        const inputs = document.getElementById(`pane-step${current}`).querySelectorAll('input, select');
        let valid = true;
        
        inputs.forEach(input => {
          if (input.hasAttribute('required') && !input.value) {
            valid = false;
            input.style.borderColor = 'red';
          } else {
            input.style.borderColor = '';
          }
        });

        if (valid) {
          updateStep(current + 1);
        } else {
          showToast('<i class="fa-solid fa-triangle-exclamation"></i> Preencha todos os campos obrigatórios (*)');
        }
      });
    });

    prevBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const current = parseInt(btn.getAttribute('data-current'));
        updateStep(current - 1);
      });
    });

    formCard.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const parentCard = document.getElementById('credit-card-form-card');
      parentCard.innerHTML = buildSuccessScreen(
        'Solicitação Recebida!',
        'Parabéns! Sua solicitação do <strong>Cartão Caíque</strong> foi enviada e está <strong>PRÉ-APROVADA</strong> com limite inicial sugerido de <strong>R$ 800,00</strong>. Em breve, enviaremos um SMS de confirmação para liberação física em qualquer uma das nossas lojas!'
      );
      showToast('<i class="fa-solid fa-circle-check"></i> Cartão solicitado com sucesso!');
    });
  }

  // Fale Conosco
  if (formContact) {
    formContact.addEventListener('submit', (e) => {
      e.preventDefault();
      const parentCard = document.getElementById('contact-form-card');
      parentCard.innerHTML = buildSuccessScreen(
        'Mensagem Enviada!',
        'Recebemos sua mensagem! Agradecemos o seu contato e daremos retorno ao e-mail informado em até 48 horas úteis.'
      );
      showToast('<i class="fa-solid fa-paper-plane"></i> Mensagem enviada!');
    });
  }

  // Trabalhe Conosco
  if (formCareers) {
    formCareers.addEventListener('submit', (e) => {
      e.preventDefault();
      const parentCard = document.getElementById('careers-form-card');
      parentCard.innerHTML = buildSuccessScreen(
        'Currículo Cadastrado!',
        'Seu currículo foi anexado ao nosso banco de talentos! Entraremos em contato caso surjam vagas compatíveis com sua área de interesse.'
      );
      showToast('<i class="fa-solid fa-file-arrow-up"></i> Currículo cadastrado!');
    });
  }

  // Newsletter
  if (formNews) {
    formNews.addEventListener('submit', (e) => {
      e.preventDefault();
      formNews.innerHTML = `
        <div style="color: #4CAF50; font-weight: 700; text-align: center; padding: 0.5rem 0;">
          <i class="fa-solid fa-circle-check"></i> E-mail cadastrado com sucesso!
        </div>
      `;
      showToast('<i class="fa-solid fa-envelope-circle-check"></i> Inscrição na newsletter confirmada!');
    });
  }
};

// ==========================================
// 13. MENU RESPONSIVO MOBILE
// ==========================================
const initMobileMenu = () => {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');
  const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

  if (toggleBtn && mainNav) {
    toggleBtn.addEventListener('click', () => {
      const isActive = mainNav.classList.toggle('active');
      toggleBtn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
      toggleBtn.innerHTML = isActive
        ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });
  }

  // Suporte a teclado (Tab, Enter, Esc) nos dropdowns — Acessibilidade
  dropdownToggles.forEach(toggle => {
    const link = toggle.querySelector('.nav-link');
    const dropdown = toggle.querySelector('.nav-dropdown');
    if (!link || !dropdown) return;

    // Mobile: toggle via clique
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        toggle.classList.toggle('active-dropdown');
      }
    });

    // Desktop: abre dropdown ao receber foco via teclado
    link.addEventListener('focus', () => {
      if (window.innerWidth > 768) {
        dropdown.style.opacity = '1';
        dropdown.style.visibility = 'visible';
        dropdown.style.transform = 'translateY(0)';
      }
    });

    // Fecha dropdown quando foco sai do grupo
    toggle.addEventListener('focusout', (e) => {
      if (!toggle.contains(e.relatedTarget)) {
        dropdown.style.opacity = '';
        dropdown.style.visibility = '';
        dropdown.style.transform = '';
      }
    });

    // Esc fecha o dropdown
    toggle.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        dropdown.style.opacity = '';
        dropdown.style.visibility = '';
        dropdown.style.transform = '';
        link.focus();
      }
    });
  });
};

// ==========================================
// 14. SISTEMA DE ENCARTE DIGITAL CONFIGURÁVEL
// ==========================================
let FLYER_IMAGES = [];
try {
  FLYER_IMAGES = JSON.parse(localStorage.getItem('caique_flyer_images'));
} catch (e) {}
if (!FLYER_IMAGES || !Array.isArray(FLYER_IMAGES) || FLYER_IMAGES.length === 0) {
  FLYER_IMAGES = ['assets/flyer_page_1.png', 'assets/flyer_page_2.png'];
}

let FLYER_PDF_URL = localStorage.getItem('caique_flyer_pdf') || '';
let tempConfigImages = [...FLYER_IMAGES];

const renderFlyer = () => {
  const container = document.getElementById('flyer-view-container');
  if (!container) return;

  container.innerHTML = FLYER_IMAGES.map((img, index) => `
    <div class="flyer-page-wrapper">
      <img src="${img}" alt="Página do Encarte ${index + 1}" class="flyer-page-img" loading="lazy">
    </div>
  `).join('');
};

// ==========================================
// 14. SISTEMA DE TOGGLE DE ENCARTE (REMOVIDO)
// ==========================================

const getBase64FromUrl = async (url) => {
  if (url.startsWith('data:')) return url;
  const response = await fetch(url);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

const downloadFlyerPDF = async () => {
  if (FLYER_PDF_URL) {
    window.open(FLYER_PDF_URL, '_blank');
    return;
  }

  const btn = document.getElementById('btn-download-pdf');
  if (!btn) return;
  const originalText = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Carregando...';
  btn.disabled = true;

  // Lazy load jsPDF apenas quando necessario
  if (!window.jspdf) {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  if (!window.jspdf) {
    showToast('<i class="fa-solid fa-circle-exclamation"></i> jsPDF não carregado. Verifique sua conexão.');
    btn.innerHTML = originalText;
    btn.disabled = false;
    return;
  }

  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Gerando PDF...';

  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    for (let i = 0; i < FLYER_IMAGES.length; i++) {
      if (i > 0) doc.addPage();
      const base64 = await getBase64FromUrl(FLYER_IMAGES[i]);
      doc.addImage(base64, 'JPEG', 0, 0, pageWidth, pageHeight);
    }
    doc.save('encarte-caique.pdf');
    showToast('<i class="fa-solid fa-circle-check"></i> Encarte em PDF baixado com sucesso!');
  } catch (e) {
    console.error(e);
    showToast('<i class="fa-solid fa-circle-exclamation"></i> Erro ao compilar PDF. Tente configurar um link direto no Painel.');
  } finally {
    btn.innerHTML = originalText;
    btn.disabled = false;
  }
};

const initPdfDownloadButton = () => {
  const btn = document.getElementById('btn-download-pdf');
  if (btn) {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      downloadFlyerPDF();
    });
  }
};

const renderConfigPreviews = () => {
  const container = document.getElementById('cfg-preview-container');
  if (!container) return;

  container.innerHTML = tempConfigImages.map((img, idx) => `
    <div class="cfg-preview-item" style="background-image: url('${img}');">
      <button type="button" class="cfg-preview-delete" onclick="removeConfigPage(${idx})"><i class="fa-solid fa-trash-can"></i></button>
    </div>
  `).join('');
};

window.removeConfigPage = (idx) => {
  tempConfigImages.splice(idx, 1);
  renderConfigPreviews();
};

const compressImage = (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const maxW = 1200;
        const maxH = 1600;
        let w = img.width;
        let h = img.height;
        if (w > maxW) {
          h = (maxW / w) * h;
          w = maxW;
        }
        if (h > maxH) {
          w = (maxH / h) * w;
          h = maxH;
        }
        canvas.width = w;
        canvas.height = h;
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.65));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
};

const initConfigPanel = () => {
  const form = document.getElementById('frmConfigOfertas');
  const inputPdf = document.getElementById('cfg-pdf-url');
  const inputImages = document.getElementById('cfg-flyer-images');
  const btnReset = document.getElementById('btn-reset-config');

  if (!form) return;

  if (inputPdf) inputPdf.value = FLYER_PDF_URL;
  tempConfigImages = [...FLYER_IMAGES];
  renderConfigPreviews();

  if (inputImages) {
    inputImages.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files);
      showToast('<i class="fa-solid fa-spinner fa-spin"></i> Processando imagens...');
      for (let file of files) {
        const compressed = await compressImage(file);
        tempConfigImages.push(compressed);
      }
      renderConfigPreviews();
      inputImages.value = '';
      showToast('<i class="fa-solid fa-circle-check"></i> Imagens carregadas.');
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (tempConfigImages.length === 0) {
      showToast('<i class="fa-solid fa-circle-exclamation"></i> Adicione pelo menos uma imagem.');
      return;
    }

    FLYER_IMAGES = [...tempConfigImages];
    FLYER_PDF_URL = inputPdf.value.trim();

    localStorage.setItem('caique_flyer_images', JSON.stringify(FLYER_IMAGES));
    localStorage.setItem('caique_flyer_pdf', FLYER_PDF_URL);

    renderFlyer();
    showToast('<i class="fa-solid fa-circle-check"></i> Painel atualizado!');
    window.location.hash = '#ofertas';
  });

  if (btnReset) {
    btnReset.addEventListener('click', () => {
      if (confirm('Deseja realmente restaurar as ofertas padrão?')) {
        localStorage.removeItem('caique_flyer_images');
        localStorage.removeItem('caique_flyer_pdf');
        
        FLYER_IMAGES = ['assets/flyer_page_1.png', 'assets/flyer_page_2.png'];
        FLYER_PDF_URL = '';
        tempConfigImages = [...FLYER_IMAGES];
        
        if (inputPdf) inputPdf.value = '';
        renderConfigPreviews();
        renderFlyer();
        
        showToast('<i class="fa-solid fa-circle-check"></i> Encarte restaurado para o padrão.');
        window.location.hash = '#ofertas';
      }
    });
  }
};

// ==========================================
// INICIALIZAÇÃO GERAL DO SITE
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initRouter();
  initRecipes();
  initBbqCalculator();
  initDicasMenu();
  initStoresLocator();
  initFormSubmissions();
  initMobileMenu();

  renderFlyer();
  initPdfDownloadButton();
  initConfigPanel();

  // Ajustes de navegação adicionais
  const logoLink = document.getElementById('main-logo-link');
  if (logoLink) {
    logoLink.addEventListener('click', () => {
      window.location.hash = '#inicio';
    });
  }

  // Alternância do botão Exibir Mais no Institucional
  const btnAboutToggle = document.getElementById('btn-about-toggle');
  const aboutReadmore = document.getElementById('about-readmore');
  if (btnAboutToggle && aboutReadmore) {
    btnAboutToggle.addEventListener('click', () => {
      if (aboutReadmore.style.display === 'none') {
        aboutReadmore.style.display = 'block';
        btnAboutToggle.innerHTML = '<i class="fa-solid fa-minus"></i> Ocultar';
      } else {
        aboutReadmore.style.display = 'none';
        btnAboutToggle.innerHTML = '<i class="fa-solid fa-plus"></i> Exibir Mais';
      }
    });
  }
});

