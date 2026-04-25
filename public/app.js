'use strict';

/* ============================================================
   State
   ============================================================ */
let config = { apiKey: '', secret: '', contract: '', sourceAcct: '' };
let transfers = [];

/* ============================================================
   Init
   ============================================================ */
(function init() {
  loadConfig();
})();

/* ============================================================
   Tab Navigation
   ============================================================ */
function showTab(tabName) {
  const tabs = ['home', 'reserve', 'send', 'settings'];
  document.querySelectorAll('.section').forEach(s => s.classList.remove('visible'));
  document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
  document.getElementById(`tab-${tabName}`).classList.add('visible');
  document.querySelectorAll('.tab')[tabs.indexOf(tabName)].classList.add('active');
}

/* ============================================================
   Config — includes sourceAcct
   ============================================================ */
function saveConfig() {
  const apiKey     = document.getElementById('cfg-apikey').value.trim();
  const secret     = document.getElementById('cfg-secret').value.trim();
  const contract   = document.getElementById('cfg-contract').value.trim();
  const sourceAcct = document.getElementById('cfg-source-acct').value.trim();

  if (!apiKey || !secret || !contract) {
    showToast('API Key, Secret and Contract Code are required', 'error');
    return;
  }
  if (!sourceAcct) {
    showToast('Source account number is required', 'error');
    return;
  }

  config = { apiKey, secret, contract, sourceAcct };

  try { localStorage.setItem('monnify_config', JSON.stringify(config)); } catch (_) {}

  /* Reflect in Send tab banner */
  updateSourceBanner(sourceAcct);

  /* Reflect in Settings preview row */
  const previewEl  = document.getElementById('source-acct-preview');
  const previewRow = document.getElementById('source-acct-preview-row');
  if (previewEl)  previewEl.textContent    = sourceAcct;
  if (previewRow) previewRow.style.display = 'flex';

  showToast('Configuration saved!', 'success');
}

function loadConfig() {
  try {
    const stored = localStorage.getItem('monnify_config');
    if (!stored) return;
    const parsed = JSON.parse(stored);
    if (!parsed.apiKey) return;

    config = parsed;

    document.getElementById('cfg-apikey').value   = parsed.apiKey   || '';
    document.getElementById('cfg-secret').value   = parsed.secret   || '';
    document.getElementById('cfg-contract').value = parsed.contract || '';

    const srcEl = document.getElementById('cfg-source-acct');
    if (srcEl) srcEl.value = parsed.sourceAcct || '';

    if (parsed.sourceAcct) {
      updateSourceBanner(parsed.sourceAcct);
      const previewEl  = document.getElementById('source-acct-preview');
      const previewRow = document.getElementById('source-acct-preview-row');
      if (previewEl)  previewEl.textContent    = parsed.sourceAcct;
      if (previewRow) previewRow.style.display = 'flex';
    }
  } catch (_) {}
}

/* Updates the read-only "Sending From" banner on the Send tab */
function updateSourceBanner(acctNumber) {
  const el = document.getElementById('banner-source-acct');
  if (el) el.textContent = acctNumber || 'Not set — configure in Settings';
}

/* ============================================================
   Utilities
   ============================================================ */
function genRef(prefix = 'REF') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
}

function formatNaira(amount) {
  return `₦${Number(amount).toLocaleString('en-NG', { minimumFractionDigits: 2 })}`;
}

function showToast(message, type = '') {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.className   = `toast show ${type}`;
  setTimeout(() => { el.className = 'toast'; }, 3500);
}

function copyAcct() {
// fetch display -acct-num value and assign it to number
  const num = document.getElementById('display-acct-num').textContent;

  if (num && num !== '—') {
    navigator.clipboard?.writeText(num) // main action point.
      .then(() => showToast('Account number copied!', 'success'))
      .catch(() => showToast('Copy failed — please copy manually', 'error'));
  }
}

function resolveStatusClass(status) {
  if (['SUCCESS', 'COMPLETED'].includes(status)) return 'status-success';
  if (status === 'FAILED')                       return 'status-failed';
  return 'status-pending';
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ============================================================
   Loading State
   ============================================================ */
function setLoading(btnId, panelId, isLoading, responseText = '') {
  const btn   = document.getElementById(btnId);
  const panel = document.getElementById(panelId);
  if (isLoading) {
    btn.disabled      = true;
    btn.innerHTML     = '<span class="spinner"></span> Processing...';
    panel.className   = 'response-panel visible';
    panel.textContent = 'Connecting to Monnify...';
  } else {
    btn.disabled    = false;
    btn.textContent = btnId === 'reserve-btn' ? 'Reserve Account' : 'Send Money';
    if (responseText) {
      panel.className   = 'response-panel visible';
      panel.textContent = responseText;
    }
  }
}

/* ============================================================
   Auth — calls local proxy
   ============================================================ */
async function getAuthToken() {
  const res  = await fetch('/api/auth', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ apiKey: config.apiKey, secret: config.secret }),
  });
  const data = await res.json();
  if (!data.responseBody?.accessToken) {
    throw new Error(data.responseMessage || 'Authentication failed. Check your API credentials.');
  }
  return data.responseBody.accessToken;
}

/* ============================================================
   Reserve Account — calls local proxy
   ============================================================ */

   // main function -1 poewering the app
async function reserveAccount() {
  //identity setting data, and flag error if it's not there
  if (!config.apiKey) {
    showToast('Configure API keys in Settings first', 'error');
    showTab('settings');
    return;
  }
//fetch and store data in the constants.
  const name  = document.getElementById('r-name').value.trim();
  const email = document.getElementById('r-email').value.trim();
  const bvn   = document.getElementById('r-bvn').value.trim();
  const ref   = document.getElementById('r-ref').value.trim() || genRef('ACCT');

  //assign regex to flag data not avaliable

  if (!name || !email || !bvn)        { showToast('Name, email and BVN are required', 'error'); return; }
  if (!/^\S+@\S+\.\S+$/.test(email)) { showToast('Enter a valid email address', 'error'); return; }
  if (!/^\d{11}$/.test(bvn))         { showToast('BVN must be exactly 11 digits', 'error'); return; }

  setLoading('reserve-btn', 'reserve-response', true);

//get api token, post data
  try {
    const token = await getAuthToken();

    const res  = await fetch('/api/reserve-account', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({
        token,
        accountReference:    ref,
        accountName:         name,
        currencyCode:        'NGN',
        contractCode:        config.contract,
        customerEmail:       email,
        bvn,
        customerName:        name,
        getAllAvailableBanks: true,
      }),
    });
    //feteh data send 
    const data = await res.json();
    setLoading('reserve-btn', 'reserve-response', false, JSON.stringify(data, null, 2));

    if (data.requestSuccessful && data.responseBody?.accounts?.length) {
      const acct = data.responseBody.accounts[0];
      document.getElementById('result-acct-num').textContent   = acct.accountNumber;
      document.getElementById('result-acct-bank').textContent  = acct.bankName;
      document.getElementById('result-acct-name').textContent  = acct.accountName;
      document.getElementById('result-ref').textContent        = `Ref: ${ref}`;
      document.getElementById('reserved-result').style.display = 'block';
      document.getElementById('display-acct-num').textContent  = acct.accountNumber;
      document.getElementById('display-acct-bank').textContent = acct.bankName;
      document.getElementById('acct-display').style.display    = 'flex';
      showToast('Virtual account reserved!', 'success');
      addTxItem({
        type:   'in',
        name:   'Account Reserved',
        detail: acct.bankName,
        amount: '—',
        status: 'SUCCESS',
        date:   new Date().toLocaleDateString(),
      });
    } else {
      showToast(data.responseMessage || 'Failed to reserve account', 'error');
    }
  } catch (e) {
    setLoading('reserve-btn', 'reserve-response', false, `Error: ${e.message}`);
    showToast(`Error: ${e.message}`, 'error');
  }
}

/* ============================================================
   Send Money — source account always comes from settings
   ============================================================ */
      // main function 2 poewering the app
async function sendMoney() {
  /* Guard: API config */
  if (!config.apiKey) {
    showToast('Configure API keys in Settings first', 'error');
    showTab('settings');
    return;
  }

  /* Guard: source account must be set in settings */
  if (!config.sourceAcct) {
    showToast('Set your source account number in Settings first', 'error');
    showTab('settings');
    return;
  }

  const bankSelect = document.getElementById('s-bankcode');
  const bankCode   = bankSelect.value;
  const bankName   = bankSelect.options[bankSelect.selectedIndex].text;
  const destAcct   = document.getElementById('s-acct').value.trim();
  const name       = document.getElementById('s-name').value.trim();
  const amount     = parseFloat(document.getElementById('s-amount').value);
  const narration  = document.getElementById('s-narration').value.trim() || 'Transfer';
  const ref        = document.getElementById('s-ref').value.trim() || genRef('TXN');

  /* Validation */
  const errors = [];
  if (!destAcct)                       errors.push('Destination account number is required');
  else if (!/^\d{10}$/.test(destAcct)) errors.push('Destination account must be exactly 10 digits');
  if (!name)                           errors.push('Beneficiary name is required');
  if (!amount || isNaN(amount))        errors.push('Enter a valid amount');
  else if (amount < 100)               errors.push('Minimum transfer amount is ₦100');
  if (destAcct === config.sourceAcct)  errors.push('Source and destination accounts cannot be the same');

  if (errors.length > 0) { showToast(errors[0], 'error'); return; }

  setLoading('send-btn', 'send-response', true);

  try {
    const token = await getAuthToken();

    const payload = {
      token,
      amount,
      reference:                ref,
      narration,
      destinationBankCode:      bankCode,
      destinationAccountNumber: destAcct,
      destinationAccountName:   name,
      sourceAccountNumber:      config.sourceAcct,   /* ← always from settings */
      currency:                 'NGN',
    };

    const res  = await fetch('/api/disburse', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload),
    });
    const data = await res.json();
    setLoading('send-btn', 'send-response', false, JSON.stringify(data, null, 2));

    const status = data.responseBody?.status || 'UNKNOWN';
    const isOk   = data.requestSuccessful ||
      ['SUCCESS', 'COMPLETED', 'PENDING', 'AWAITING_PROCESSING', 'IN_PROGRESS'].includes(status);

    if (isOk) {
      /* Update balance display */
      const bal = parseFloat(
        document.getElementById('display-balance').textContent.replace(/[₦,]/g, '') || 0
      );
      document.getElementById('display-balance').textContent = formatNaira(bal - amount);

      /* Save to transfer history */
      transfers.unshift({
        ref, name, bankName,
        sourceAcct: config.sourceAcct,
        destAcct, amount, status,
        date: new Date().toLocaleDateString(),
      });

      /* Status-specific toast message */
      const toastMsg = {
        SUCCESS:               'Transfer successful!',
        COMPLETED:             'Transfer completed!',
        PENDING:               'Transfer pending...',
        AWAITING_PROCESSING:   'Transfer queued, awaiting processing',
        IN_PROGRESS:           'Transfer in progress...',
        PENDING_AUTHORIZATION: 'Awaiting 2FA authorization — check your email',
      }[status] || `Transfer status: ${status}`;

      showToast(toastMsg, ['SUCCESS', 'COMPLETED'].includes(status) ? 'success' : '');

      /* Add to home transaction list */
      addTxItem({
        type:   'out',
        name:   `To ${name}`,
        detail: `${bankName} · ${destAcct}`,
        amount: formatNaira(amount),
        status,
        date:   new Date().toLocaleDateString(),
      });

      renderSendHistory();

      /* Clear destination fields on definitive success */
      if (['SUCCESS', 'COMPLETED'].includes(status)) {
        ['s-acct', 's-name', 's-amount', 's-narration', 's-ref'].forEach(id => {
          document.getElementById(id).value = '';
        });
      }
    } else {
      showToast(data.responseMessage || 'Transfer failed', 'error');
    }
  } catch (e) {
    setLoading('send-btn', 'send-response', false, `Error: ${e.message}`);
    showToast(`Error: ${e.message}`, 'error');
  }
}

/* ============================================================
   Transaction UI
   ============================================================ */
function addTxItem({ type, name, detail, amount, status, date }) {
  const container = document.getElementById('tx-items');
  const emptyEl   = container.querySelector('.tx-empty');
  if (emptyEl) emptyEl.remove();
  container.insertAdjacentHTML('afterbegin', `
    <div class="tx-item">
      <div class="tx-icon ${type}">${type === 'in' ? '⬇' : '⬆'}</div>
      <div class="tx-body">
        <div class="tx-name">${escapeHtml(name)}</div>
        <div class="tx-date">${escapeHtml(detail)} · ${date}</div>
      </div>
      <div>
        <div class="tx-amount ${type}">${amount}</div>
        <span class="status ${resolveStatusClass(status)}">${escapeHtml(status)}</span>
      </div>
    </div>`);
}

function renderSendHistory() {
  document.getElementById('send-history').style.display = 'block';
  document.getElementById('send-tx-items').innerHTML = transfers.map(t => `
    <div class="tx-item">
      <div class="tx-icon out">⬆</div>
      <div class="tx-body">
        <div class="tx-name">${escapeHtml(t.name)}</div>
        <div class="tx-date">${escapeHtml(t.bankName)} · ${escapeHtml(t.destAcct)} · ${t.date}</div>
      </div>
      <div>
        <div class="tx-amount out">${formatNaira(t.amount)}</div>
        <span class="status ${resolveStatusClass(t.status)}">${escapeHtml(t.status)}</span>
      </div>
    </div>`).join('');
}


/* ============================================================
   SSE — Real-time webhook notifications
   Focused on: Collection (SUCCESSFUL_TRANSACTION)
               Disbursement (SUCCESSFUL / FAILED / REVERSED)
   ============================================================ */
let sseConnection = null;
let unreadCount   = 0;
let notifications = [];

function initSSE() {
  if (sseConnection) sseConnection.close();
  sseConnection = new EventSource('/api/events');

  sseConnection.addEventListener('open', () => {
    setSSEStatus('connected', 'Connected — listening for payments & transfers');
  });

  sseConnection.addEventListener('notification', (e) => {
    try { handleNotification(JSON.parse(e.data)); } catch (_) {}
  });

  sseConnection.addEventListener('ping', () => { /* heartbeat — no action needed */ });
  
  sseConnection.addEventListener('error', () => {
    setSSEStatus('disconnected', 'Disconnected — reconnecting...');
  });
}

function setSSEStatus(state, text) {
  const dot   = document.getElementById('notif-status-dot');
  const label = document.getElementById('notif-status-text');
  if (dot)   dot.className     = `notif-status-dot ${state}`;
  if (label) label.textContent = text;
}

/* ── Handle incoming notification ── */
function handleNotification(n) {
  notifications.unshift(n);

  /* Bump unread badge if user is on another tab */
  if (!document.getElementById('tab-notifications')?.classList.contains('visible')) {
    unreadCount++;
    updateBadge();
  }

  /* Toast per event */
  const amt = formatNaira(n.amount || 0);
  if (n.eventType === 'SUCCESSFUL_TRANSACTION') {
    showToast(`💰 Payment received: ${amt}`, 'success');
    /* Update home balance display when money comes in */
    updateBalanceFromWebhook(n.amount, 'credit');
  } else if (n.eventType === 'SUCCESSFUL_DISBURSEMENT') {
    showToast(`✅ Transfer successful: ${amt}`, 'success');
  } else if (n.eventType === 'FAILED_DISBURSEMENT') {
    showToast(`❌ Transfer failed: ${amt}`, 'error');
  } else if (n.eventType === 'REVERSED_DISBURSEMENT') {
    showToast(`↩️ Transfer reversed: ${amt}`, 'error');
    /* Reverse the balance deduction */
    updateBalanceFromWebhook(n.amount, 'credit');
  }

  renderNotifications();
}

/* Update home balance display on collection / reversal */
function updateBalanceFromWebhook(amount, direction) {
  const el  = document.getElementById('display-balance');
  const cur = parseFloat(el.textContent.replace(/[₦,]/g, '') || 0);
  el.textContent = direction === 'credit'
    ? formatNaira(cur + amount)
    : formatNaira(cur - amount);
}

function updateBadge() {
  const badge = document.getElementById('notif-badge');
  if (!badge) return;
  badge.style.display = unreadCount > 0 ? 'inline-flex' : 'none';
  badge.textContent   = unreadCount > 99 ? '99+' : String(unreadCount);
}

/* ── Render notification list ── */
function renderNotifications() {
  const container = document.getElementById('notif-list');
  if (!container) return;
  if (notifications.length === 0) {
    container.innerHTML = `<div class="tx-empty" style="padding:2rem;text-align:center;font-size:13px;color:var(--text-muted)">No notifications yet — waiting for webhook events</div>`;
    return;
  }
  container.innerHTML = notifications.map(buildNotifCard).join('');
}

/* ── Card config ── */
const CARD_CFG = {
  SUCCESSFUL_TRANSACTION:  { card: 'collection',  badge: 'badge-collection',   label: 'Payment In',        amtClass: 'credit' },
  SUCCESSFUL_DISBURSEMENT: { card: 'disbursement', badge: 'badge-disbursement', label: 'Transfer Sent',     amtClass: 'debit'  },
  FAILED_DISBURSEMENT:     { card: 'failed',       badge: 'badge-failed',       label: 'Transfer Failed',   amtClass: ''       },
  REVERSED_DISBURSEMENT:   { card: 'failed',       badge: 'badge-failed',       label: 'Transfer Reversed', amtClass: ''       },
};

function buildNotifCard(n) {
  const cfg    = CARD_CFG[n.eventType] || { card: 'unknown', badge: 'badge-unknown', label: 'Event', amtClass: '' };
  const time   = (() => { try { return new Date(n.paidOn || n.completedOn || Date.now()).toLocaleString(); } catch(_) { return 'Just now'; } })();
  const amount = formatNaira(n.amount || 0);
  const details = n.type === 'collection'
    ? buildCollectionDetails(n)
    : buildDisbursementDetails(n);

  return `
    <div class="notif-card ${cfg.card}">
      <div class="notif-card-header">
        <span class="notif-type-badge ${cfg.badge}">${cfg.label}</span>
        <span class="notif-time">${time}</span>
      </div>
      <div class="notif-amount ${cfg.amtClass}">${amount}</div>
      <div class="notif-details">${details}</div>
    </div>`;
}

function row(label, value) {
  return `<div class="notif-detail-row">
    <span class="notif-detail-label">${label}</span>
    <span class="notif-detail-value">${escapeHtml(String(value || '—'))}</span>
  </div>`;
}
function fullRow(label, value) {
  return `<div class="notif-detail-row" style="grid-column:1/-1">
    <span class="notif-detail-label">${label}</span>
    <span class="notif-detail-value">${escapeHtml(String(value || '—'))}</span>
  </div>`;
}

/* Collection: customer paid into your reserved account */
function buildCollectionDetails(n) {
  return (
    row('Customer',       n.customerName)  +
    row('Email',          n.customerEmail) +
    row('Sender Account', n.senderAccount) +
    row('Sender Name',    n.senderName)    +
    row('Dest Account',   n.destAccount)   +
    row('Dest Bank',      n.destBank)      +
    row('Payment Method', n.paymentMethod) +
    row('Settled Amount', formatNaira(n.settlementAmount)) +
    row('Product Type',   n.productType)   +
    fullRow('Tx Reference',  n.txReference)
  );
}

/* Disbursement: transfer you sent out */
function buildDisbursementDetails(n) {
  return (
    row('Beneficiary',  n.beneficiary)  +
    row('Account',      n.destAccount)  +
    row('Bank',         n.destBank)     +
    row('Fee',          formatNaira(n.fee)) +
    row('Narration',    n.narration)    +
    row('Created',      n.createdOn)    +
    row('Completed',    n.completedOn)  +
    fullRow('Reference', n.reference)   +
    (n.reason && n.reason !== '—' ? fullRow('Reason', n.reason) : '')
  );
}

function clearNotifications() {
  notifications = [];
  unreadCount   = 0;
  updateBadge();
  renderNotifications();
}

/* Clear badge when user opens the Notifications tab */
const origShowTab = showTab;
window.showTab = function(tabName) {
  origShowTab(tabName);
  if (tabName === 'notifications') { unreadCount = 0; updateBadge(); }
};

/* ── Test helpers — simulate any supported event ── */
async function sendTestNotification(eventType = 'SUCCESSFUL_TRANSACTION') {
  try {
    const res = await fetch('/api/webhook/test', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ eventType }),
    });
    if (!res.ok) showToast('Test request failed', 'error');
  } catch (e) {
    showToast('Test error: ' + e.message, 'error');
  }
}

/* Start SSE on page load */
initSSE();