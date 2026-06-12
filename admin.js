(function () {
  const STATE = {
    token: sessionStorage.getItem('admin_token') || '',
    leads: [],
    total: 0,
    pages: 1,
    page: 1,
    limit: 15,
    search: '',
    deleted: 'active',
    sortBy: 'createdAt',
    sortDir: 'desc',
    loading: false,
  };

  const $ = (id) => document.getElementById(id);
  const el = {
    loginContainer: $('login-container'),
    dashboardContainer: $('dashboard-container'),
    loginForm: $('login-form'),
    loginError: $('login-error'),
    loginBtn: $('login-btn'),
    username: $('username'),
    password: $('password'),
    togglePw: $('toggle-pw'),
    logoutBtn: $('logout-btn'),
    refreshBtn: $('refresh-btn'),
    searchInput: $('search-input'),
    filterDeleted: $('filter-deleted'),
    tableHead: $('table-head'),
    tableBody: $('table-body'),
    emptyState: $('empty-state'),
    errorState: $('error-state'),
    errorMessage: $('error-message'),
    retryBtn: $('retry-btn'),
    prevPage: $('prev-page'),
    nextPage: $('next-page'),
    pageInfo: $('page-info'),
    tableCount: $('table-count'),
    statTotal: $('stat-total'),
    statMonth: $('stat-month'),
    statActive: $('stat-active'),
    statDeleted: $('stat-deleted'),
    modal: $('confirm-modal'),
    modalTitle: $('modal-title'),
    modalText: $('modal-text'),
    modalConfirm: $('modal-confirm'),
    modalCancel: $('modal-cancel'),
  };

  let pendingAction = null;

  /* ========== HELPERS ========== */
  function show(dom) { dom.classList.remove('hidden'); }
  function hide(dom) { dom.classList.add('hidden'); }

  function loading(btn, isLoading) {
    btn.disabled = isLoading;
    btn.innerHTML = isLoading ? '<i class="fas fa-spinner fa-spin"></i> Loading...' : btn.dataset.orig;
  }

  function esc(str) {
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }

  function snack(msg) {
    const old = document.querySelector('.snackbar');
    if (old) old.remove();
    const s = document.createElement('div');
    s.className = 'snackbar';
    s.textContent = msg;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 2500);
  }

  function formatDate(iso) {
    if (!iso || iso === '0' || iso === 'FALSE' || iso === 'TRUE') return '—';
    try {
      const d = new Date(iso);
      if (isNaN(d.getTime())) return iso;
      return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch { return iso; }
  }

  function formatCurrency(v) {
    const n = Number(v);
    return isNaN(n) ? (v || '—') : '₹' + n.toLocaleString('en-IN');
  }

  function cellValue(key, val) {
    if (key === 'createdAt') return formatDate(val);
    if (key === 'loanAmount') return formatCurrency(val);
    if (key === 'bankConsent') return val === 'TRUE' ? '<span class="badge badge-yes">Yes</span>' : '<span class="badge badge-no">No</span>';
    if (key === 'deleted') return val === 'TRUE' ? '<span class="badge badge-del">Deleted</span>' : '<span class="badge badge-act">Active</span>';
    return esc(val);
  }

  /* ========== AUTH ========== */
  function setToken(t) { STATE.token = t; sessionStorage.setItem('admin_token', t); }
  function clearToken() { STATE.token = ''; sessionStorage.removeItem('admin_token'); }
  function authHeaders() { return { 'Authorization': 'Bearer ' + STATE.token, 'Content-Type': 'application/json' }; }

  async function api(url, opts = {}) {
    const res = await fetch(url, { ...opts, headers: { ...authHeaders(), ...opts.headers } });
    if (res.status === 401) { clearToken(); showLogin(); throw new Error('Session expired'); }
    return res;
  }

  /* ========== LOGIN ========== */
  function showLogin() {
    show(el.loginContainer);
    hide(el.dashboardContainer);
  }

  function showDashboard() {
    hide(el.loginContainer);
    show(el.dashboardContainer);
  }

  async function handleLogin(e) {
    e.preventDefault();
    const user = el.username.value.trim();
    const pass = el.password.value;
    if (!user || !pass) return;
    loading(el.loginBtn, true);
    hide(el.loginError);
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: user, password: pass }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setToken(data.token);
        showDashboard();
        await loadAll();
      } else {
        el.loginError.textContent = data.message || 'Invalid credentials';
        show(el.loginError);
      }
    } catch {
      el.loginError.textContent = 'Connection error. Please try again.';
      show(el.loginError);
    } finally {
      loading(el.loginBtn, false);
    }
  }

  function handleLogout() {
    clearToken();
    showLogin();
    el.loginForm.reset();
  }

  /* ========== DATA LOADING ========== */
  async function loadAll() {
    STATE.loading = true;
    try {
      await Promise.all([loadStats(), loadLeads()]);
    } catch (e) {
      if (e.message !== 'Session expired') {
        el.errorMessage.textContent = e.message;
        show(el.errorState);
      }
    } finally {
      STATE.loading = false;
    }
  }

  async function loadStats() {
    const res = await api('/api/leads/stats');
    const d = await res.json();
    el.statTotal.textContent = d.total;
    el.statMonth.textContent = d.thisMonth;
    el.statActive.textContent = d.active;
    el.statDeleted.textContent = d.deleted;
  }

  async function loadLeads() {
    const params = new URLSearchParams({
      page: STATE.page,
      limit: STATE.limit,
      sortBy: STATE.sortBy,
      sortDir: STATE.sortDir,
    });
    if (STATE.search) params.set('search', STATE.search);
    if (STATE.deleted) params.set('deleted', STATE.deleted);

    el.tableHead.innerHTML = '<tr><td colspan="100" class="loading-msg">Loading...</td></tr>';
    el.tableBody.innerHTML = '';
    hide(el.emptyState);
    hide(el.errorState);

    const res = await api('/api/leads?' + params.toString());
    const d = await res.json();
    STATE.leads = d.leads || [];
    STATE.total = d.total || 0;
    STATE.pages = d.pages || 1;

    renderTable();
    updatePagination();
    el.tableCount.textContent = STATE.total + ' entries';
  }

  /* ========== RENDER TABLE ========== */
  function renderTable() {
    const leads = STATE.leads;
    if (!leads.length) {
      el.tableHead.innerHTML = '';
      el.tableBody.innerHTML = '';
      show(el.emptyState);
      return;
    }
    hide(el.emptyState);

    const exclude = new Set(['_id', 'deleted']);
    const keys = Object.keys(leads[0]).filter(k => !exclude.has(k));

    el.tableHead.innerHTML = '<tr>' + keys.map(k => '<th>' + esc(humanLabel(k)) + '</th>').join('') + '<th>Status</th><th>Actions</th></tr>';

    el.tableBody.innerHTML = leads.map(lead => {
      const isDel = lead.deleted === 'TRUE';
      return '<tr class="' + (isDel ? 'deleted-row' : '') + '">'
        + keys.map(k => '<td>' + cellValue(k, lead[k]) + '</td>').join('')
        + '<td>' + cellValue('deleted', lead.deleted) + '</td>'
        + '<td class="action-cell">'
        + (isDel
            ? '<button class="btn btn-sm btn-restore" data-action="restore" data-id="' + lead._id + '"><i class="fas fa-undo"></i> Restore</button>'
            : '<button class="btn btn-sm btn-delete" data-action="delete" data-id="' + lead._id + '"><i class="fas fa-trash"></i> Delete</button>')
        + '</td>'
        + '</tr>';
    }).join('');
  }

  function humanLabel(key) {
    return key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
  }

  /* ========== PAGINATION ========== */
  function updatePagination() {
    el.pageInfo.textContent = 'Page ' + STATE.page + ' of ' + STATE.pages;
    el.prevPage.disabled = STATE.page <= 1;
    el.nextPage.disabled = STATE.page >= STATE.pages;
  }

  function goToPage(p) {
    if (p < 1 || p > STATE.pages || STATE.loading) return;
    STATE.page = p;
    loadLeads().catch(() => {});
  }

  /* ========== DELETE / RESTORE ========== */
  function confirmAction(action, id, name) {
    pendingAction = { action, id };
    if (action === 'delete') {
      el.modalTitle.textContent = 'Delete Application';
      el.modalText.textContent = 'Are you sure you want to delete ' + (name ? esc(name) : 'this application') + '?';
      el.modalConfirm.innerHTML = '<i class="fas fa-trash"></i> Delete';
      el.modalConfirm.className = 'btn btn-danger';
    } else {
      el.modalTitle.textContent = 'Restore Application';
      el.modalText.textContent = 'Restore ' + (name ? esc(name) : 'this application') + '?';
      el.modalConfirm.innerHTML = '<i class="fas fa-undo"></i> Restore';
      el.modalConfirm.className = 'btn btn-primary';
    }
    show(el.modal);
  }

  async function executeAction() {
    if (!pendingAction) return;
    const { action, id } = pendingAction;
    pendingAction = null;
    hide(el.modal);

    try {
      let url;
      if (action === 'delete') url = '/api/leads/' + id;
      else url = '/api/leads/' + id + '/restore';

      const method = action === 'delete' ? 'DELETE' : 'PATCH';
      const res = await api(url, { method });
      if (!res.ok) throw new Error('Failed');
      snack(action === 'delete' ? 'Application deleted' : 'Application restored');
      await loadAll();
    } catch (e) {
      snack('Error: ' + e.message);
    }
  }

  /* ========== EVENT DELEGATION ========== */
  el.tableBody.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;
    const row = btn.closest('tr');
    const name = row ? (row.cells[0] ? row.cells[0].textContent.trim() : '') : '';
    confirmAction(action, id, name);
  });

  /* ========== SEARCH ========== */
  let searchTimer;
  el.searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      STATE.search = el.searchInput.value.trim();
      STATE.page = 1;
      loadLeads().catch(() => {});
    }, 350);
  });

  el.filterDeleted.addEventListener('change', () => {
    STATE.deleted = el.filterDeleted.value;
    STATE.page = 1;
    loadLeads().catch(() => {});
  });

  el.prevPage.addEventListener('click', () => goToPage(STATE.page - 1));
  el.nextPage.addEventListener('click', () => goToPage(STATE.page + 1));
  el.refreshBtn.addEventListener('click', () => loadAll().catch(() => {}));
  el.retryBtn.addEventListener('click', () => loadAll().catch(() => {}));

  /* ========== MODAL ========== */
  el.modalConfirm.addEventListener('click', executeAction);
  el.modalCancel.addEventListener('click', () => { hide(el.modal); pendingAction = null; });
  el.modal.addEventListener('click', (e) => { if (e.target === el.modal) { hide(el.modal); pendingAction = null; } });

  /* ========== PASSWORD TOGGLE ========== */
  el.togglePw.addEventListener('click', () => {
    const inp = el.password;
    const icon = el.togglePw.querySelector('i');
    if (inp.type === 'password') {
      inp.type = 'text';
      icon.className = 'fas fa-eye-slash';
    } else {
      inp.type = 'password';
      icon.className = 'fas fa-eye';
    }
  });

  /* ========== INIT ========== */
  el.loginForm.addEventListener('submit', handleLogin);
  el.logoutBtn.addEventListener('click', handleLogout);

  if (STATE.token) {
    showDashboard();
    loadAll().catch(() => {});
  } else {
    showLogin();
  }
})();
