/* ===================================================================
   DevControl Sites Hub - JavaScript único
   Organização por função e detecção de página atual.
   --------------------------------------------------------------------
   Índice:
     1.  Utilitários gerais
     2.  Detecção de página atual
     3.  Ano automático no footer
     4.  Dados simulados + localStorage (Dashboard)
     5.  Renderização do dashboard
     6.  Busca e filtro de projetos
     7.  Marcar projeto como concluído
     8.  Atalhos do dashboard
     9.  Toggle do menu lateral (mobile)
     10. Toast (feedback visual)
     11. Restaurar dados padrão
     12. Restaurante: filtro de categorias + pedidos via WhatsApp
     13. Inicialização por página
   =================================================================== */

(function () {
  'use strict';

  /* ============== 1. UTILITÁRIOS GERAIS ============== */

  /** Seleciona um elemento com segurança. */
  function $(selector, ctx) {
    return (ctx || document).querySelector(selector);
  }

  /** Seleciona vários elementos com segurança. */
  function $all(selector, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(selector));
  }

  /** Formata valor em Real brasileiro. */
  function formatBRL(value) {
    return 'R$ ' + Number(value).toLocaleString('pt-BR', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  }

  /** Escapa HTML para evitar XSS em inserções dinâmicas. */
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** Garante o ano atual em todos os footers com #year. */
  function autoYear() {
    var yearEls = $all('#year');
    if (!yearEls.length) return;
    var y = new Date().getFullYear();
    yearEls.forEach(function (el) { el.textContent = y; });
  }

  /* ============== 2. DETECÇÃO DE PÁGINA ATUAL ============== */

  /** Retorna a "página atual" baseada no pathname. */
  function getCurrentPage() {
    var path = window.location.pathname.replace(/\/$/, '');
    if (path === '' || path === '/' || path.endsWith('/index.html')) return 'home';
    if (path.endsWith('/dashboard.html') || path === '/dashboard') return 'dashboard';
    if (path.endsWith('/assistencia-tecnica.html') || path === '/assistencia-tecnica') return 'techfix';
    if (path.endsWith('/barbearia.html') || path === '/barbearia') return 'primebarber';
    if (path.endsWith('/restaurante.html') || path === '/restaurante') return 'sabor';
    if (path.endsWith('/loja.html') || path === '/loja') return 'urban';
    if (path.endsWith('/clinica.html') || path === '/clinica') return 'vida';
    return 'unknown';
  }

  /* ============== 4. DADOS SIMULADOS + LOCALSTORAGE ============== */

  var STORAGE_KEY = 'devcontrol_hub_projects_v1';

  /** Dados iniciais fictícios do portfólio. */
  var DEFAULT_PROJECTS = [
    { id: 1, name: 'TechFix Assistência', category: 'Assistência Técnica', status: 'ativo',    value: 1800, url: '/assistencia-tecnica', emoji: '🔧' },
    { id: 2, name: 'Prime Barber',        category: 'Barbearia',          status: 'ativo',    value: 1500, url: '/barbearia',          emoji: '✂️' },
    { id: 3, name: 'Sabor Express',       category: 'Restaurante',        status: 'ativo',    value: 2200, url: '/restaurante',        emoji: '🍽️' },
    { id: 4, name: 'Urban Store',         category: 'Loja Online',        status: 'ativo',    value: 2800, url: '/loja',               emoji: '🛍️' },
    { id: 5, name: 'VidaPlus Clínica',    category: 'Clínica Médica',     status: 'ativo',    value: 2500, url: '/clinica',            emoji: '🏥' },
    { id: 6, name: 'Site Institucional',  category: 'Corporativo',        status: 'pendente', value: 1200, url: '/',                   emoji: '🏢' },
    { id: 7, name: 'Landing Page Promo',  category: 'Marketing',          status: 'pendente', value: 800,  url: '/',                   emoji: '🚀' },
    { id: 8, name: 'Sistema de Agenda',   category: 'Sistema Interno',    status: 'concluido',value: 3500, url: '/dashboard',          emoji: '📅' }
  ];

  /** Carrega os projetos do localStorage; se vazio, inicializa com padrão. */
  function loadProjects() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        saveProjects(DEFAULT_PROJECTS);
        return DEFAULT_PROJECTS.slice();
      }
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        saveProjects(DEFAULT_PROJECTS);
        return DEFAULT_PROJECTS.slice();
      }
      return parsed;
    } catch (err) {
      console.warn('Não foi possível ler localStorage. Usando dados padrão.', err);
      return DEFAULT_PROJECTS.slice();
    }
  }

  /** Salva os projetos no localStorage. */
  function saveProjects(projects) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch (err) {
      console.warn('Não foi possível salvar no localStorage.', err);
    }
  }

  /* ============== 5. RENDERIZAÇÃO DO DASHBOARD ============== */

  /** Retorna os projetos filtrados pela busca e status. */
  function filterProjects(projects, searchTerm, statusFilter) {
    var term = (searchTerm || '').trim().toLowerCase();
    return projects.filter(function (p) {
      var matchesTerm = !term || p.name.toLowerCase().indexOf(term) > -1 || p.category.toLowerCase().indexOf(term) > -1;
      var matchesStatus = !statusFilter || statusFilter === 'all' || p.status === statusFilter;
      return matchesTerm && matchesStatus;
    });
  }

  /** Atualiza os 4 cards de métricas no topo do dashboard. */
  function renderMetrics(projects) {
    var total = projects.length;
    var active = projects.filter(function (p) { return p.status === 'ativo'; }).length;
    var pending = projects.filter(function (p) { return p.status === 'pendente'; }).length;
    var totalValue = projects.reduce(function (sum, p) { return sum + Number(p.value || 0); }, 0);

    setText('#metricTotal', total);
    setText('#metricActive', active);
    setText('#metricPending', pending);
    setText('#metricValue', formatBRL(totalValue));
  }

  /** Helper para setText seguro. */
  function setText(selector, value) {
    var el = $(selector);
    if (el) el.textContent = value;
  }

  /** Mapeia status para label de exibição. */
  function statusLabel(status) {
    if (status === 'ativo') return 'Ativo';
    if (status === 'pendente') return 'Pendente';
    if (status === 'concluido') return 'Concluído';
    return status;
  }

  /** Renderiza a tabela de projetos do dashboard. */
  function renderProjectsTable(projects) {
    var tbody = $('#projectsTableBody');
    var empty = $('#dashEmpty');
    if (!tbody) return;

    var term = ($('#searchInput') && $('#searchInput').value) || '';
    var status = ($('#statusFilter') && $('#statusFilter').value) || 'all';
    var filtered = filterProjects(projects, term, status);

    if (!filtered.length) {
      tbody.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    tbody.innerHTML = filtered.map(function (p) {
      var isDone = p.status === 'concluido';
      var openBtn = '<a class="btn-row" href="' + p.url + '" target="_blank" rel="noopener">Abrir</a>';
      var doneBtn = isDone
        ? '<button class="btn-row btn-row-done is-done" disabled>✓ Concluído</button>'
        : '<button class="btn-row btn-row-done" data-action="done" data-id="' + p.id + '">Marcar concluído</button>';
      return (
        '<tr>' +
          '<td><span class="row-emoji">' + p.emoji + '</span> ' + escapeHTML(p.name) + '</td>' +
          '<td>' + escapeHTML(p.category) + '</td>' +
          '<td><span class="status-pill status-' + p.status + '">' + statusLabel(p.status) + '</span></td>' +
          '<td>' + formatBRL(p.value) + '</td>' +
          '<td><div class="row-actions">' + openBtn + doneBtn + '</div></td>' +
        '</tr>'
      );
    }).join('');
  }

  /* ============== 8. ATALHOS DO DASHBOARD ============== */

  function renderShortcuts(projects) {
    var wrap = $('#dashShortcuts');
    if (!wrap) return;
    var shortcuts = projects.filter(function (p) {
      return p.url && p.url !== '/' && p.url !== '/dashboard';
    });
    wrap.innerHTML = shortcuts.map(function (p) {
      return (
        '<a class="shortcut-card" href="' + p.url + '">' +
          '<span class="sc-emoji">' + p.emoji + '</span>' +
          '<strong>' + escapeHTML(p.name) + '</strong>' +
          '<small>' + escapeHTML(p.category) + '</small>' +
        '</a>'
      );
    }).join('');
  }

  /* ============== 7. MARCAR COMO CONCLUÍDO ============== */

  function markAsDone(projects, id) {
    var updated = projects.map(function (p) {
      if (Number(p.id) === Number(id)) {
        return Object.assign({}, p, { status: 'concluido' });
      }
      return p;
    });
    saveProjects(updated);
    return updated;
  }

  /* ============== 11. RESTAURAR DADOS PADRÃO ============== */

  function resetData() {
    saveProjects(DEFAULT_PROJECTS);
    showToast('Dados restaurados para o padrão.');
    return DEFAULT_PROJECTS.slice();
  }

  /* ============== 10. TOAST ============== */

  var toastTimer = null;
  function showToast(message) {
    var toast = $('#dashToast');
    if (!toast) {
      // fallback caso o toast não exista na página
      console.log('[toast]', message);
      return;
    }
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2600);
  }

  /* ============== 9. TOGGLE MENU LATERAL (MOBILE) ============== */

  function setupDashSidebar() {
    var burger = $('#dashBurger');
    var sidebar = $('#dashSidebar');
    if (!burger || !sidebar) return;

    burger.addEventListener('click', function () {
      sidebar.classList.toggle('open');
    });

    // Fecha o sidebar ao clicar fora (mobile)
    document.addEventListener('click', function (e) {
      if (window.innerWidth > 980) return;
      if (!sidebar.contains(e.target) && !burger.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    });
  }

  /* ============== RELÓGIO DO TOPBAR ============== */

  function setupClock() {
    var el = $('#liveClock');
    if (!el) return;
    function tick() {
      var now = new Date();
      var hh = String(now.getHours()).padStart(2, '0');
      var mm = String(now.getMinutes()).padStart(2, '0');
      el.textContent = hh + ':' + mm;
    }
    tick();
    setInterval(tick, 30000);
  }

  /* ============== DASHBOARD: ORQUESTRAÇÃO ============== */

  function initDashboard() {
    var state = { projects: loadProjects() };

    renderMetrics(state.projects);
    renderProjectsTable(state.projects);
    renderShortcuts(state.projects);
    setupDashSidebar();
    setupClock();

    // Busca
    var searchInput = $('#searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        renderProjectsTable(state.projects);
      });
    }

    // Filtro de status
    var statusFilter = $('#statusFilter');
    if (statusFilter) {
      statusFilter.addEventListener('change', function () {
        renderProjectsTable(state.projects);
      });
    }

    // Marcar como concluído (event delegation)
    var tbody = $('#projectsTableBody');
    if (tbody) {
      tbody.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-action="done"]');
        if (!btn) return;
        var id = btn.getAttribute('data-id');
        state.projects = markAsDone(state.projects, id);
        renderMetrics(state.projects);
        renderProjectsTable(state.projects);
        showToast('Projeto marcado como concluído!');
      });
    }

    // Reset
    var resetBtn = $('#resetDataBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (confirm('Deseja restaurar os dados do dashboard para o padrão?')) {
          state.projects = resetData();
          renderMetrics(state.projects);
          renderProjectsTable(state.projects);
          renderShortcuts(state.projects);
        }
      });
    }
  }

  /* ============== 12. RESTAURANTE: CATEGORIAS + PEDIDOS ============== */

  function initSabor() {
    var catPills = $all('.cat-pill');
    var dishes = $all('#menuGrid .dish-card');
    if (!catPills.length || !dishes.length) return;

    catPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        catPills.forEach(function (p) { p.classList.remove('cat-active'); });
        pill.classList.add('cat-active');
        var cat = pill.getAttribute('data-cat');
        dishes.forEach(function (d) {
          var match = cat === 'all' || d.getAttribute('data-cat') === cat;
          d.classList.toggle('hidden', !match);
        });
      });
    });

    // Botões "Pedir" dos pratos
    $all('.btn-wpp-mini', $('#menuGrid')).forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var dish = btn.getAttribute('data-dish');
        var msg = encodeURIComponent('Olá, quero pedir: ' + dish + ' — vi no cardápio do Sabor Express.');
        window.open('https://wa.me/5500000000000?text=' + msg, '_blank', 'noopener');
        showToast('Abrindo WhatsApp para o pedido: ' + dish);
      });
    });
  }

  /* ============== 13. INICIALIZAÇÃO GERAL ============== */

  function init() {
    autoYear();
    var page = getCurrentPage();

    switch (page) {
      case 'dashboard':
        initDashboard();
        break;
      case 'sabor':
        initSabor();
        // Toast não existe nesta página; criamos um wrapper leve para feedback
        ensureToast();
        break;
      case 'home':
      case 'techfix':
      case 'primebarber':
      case 'urban':
      case 'vida':
        ensureToast();
        break;
      default:
        break;
    }
  }

  /** Cria um elemento de toast dinamicamente em páginas que não o declaram. */
  function ensureToast() {
    if ($('#dashToast')) return;
    var t = document.createElement('div');
    t.id = 'dashToast';
    t.className = 'toast';
    t.setAttribute('role', 'status');
    t.setAttribute('aria-live', 'polite');
    document.body.appendChild(t);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
