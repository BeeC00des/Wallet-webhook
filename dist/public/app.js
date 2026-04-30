'use strict';

/* ============================================================
   State
   ============================================================ */
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
var config = {
  apiKey: '',
  secret: '',
  contract: '',
  sourceAcct: ''
};
var transfers = [];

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
  var tabs = ['home', 'reserve', 'send', 'settings'];
  document.querySelectorAll('.section').forEach(function (s) {
    return s.classList.remove('visible');
  });
  document.querySelectorAll('.tab').forEach(function (b) {
    return b.classList.remove('active');
  });
  document.getElementById("tab-".concat(tabName)).classList.add('visible');
  document.querySelectorAll('.tab')[tabs.indexOf(tabName)].classList.add('active');
}

/* ============================================================
   Config — includes sourceAcct
   ============================================================ */
function saveConfig() {
  var apiKey = document.getElementById('cfg-apikey').value.trim();
  var secret = document.getElementById('cfg-secret').value.trim();
  var contract = document.getElementById('cfg-contract').value.trim();
  var sourceAcct = document.getElementById('cfg-source-acct').value.trim();
  if (!apiKey || !secret || !contract) {
    showToast('API Key, Secret and Contract Code are required', 'error');
    return;
  }
  if (!sourceAcct) {
    showToast('Source account number is required', 'error');
    return;
  }
  config = {
    apiKey: apiKey,
    secret: secret,
    contract: contract,
    sourceAcct: sourceAcct
  };
  try {
    localStorage.setItem('monnify_config', JSON.stringify(config));
  } catch (_) {}

  /* Reflect in Send tab banner */
  updateSourceBanner(sourceAcct);

  /* Reflect in Settings preview row */
  var previewEl = document.getElementById('source-acct-preview');
  var previewRow = document.getElementById('source-acct-preview-row');
  if (previewEl) previewEl.textContent = sourceAcct;
  if (previewRow) previewRow.style.display = 'flex';
  showToast('Configuration saved!', 'success');
}
function loadConfig() {
  try {
    var stored = localStorage.getItem('monnify_config');
    if (!stored) return;
    var parsed = JSON.parse(stored);
    if (!parsed.apiKey) return;
    config = parsed;
    document.getElementById('cfg-apikey').value = parsed.apiKey || '';
    document.getElementById('cfg-secret').value = parsed.secret || '';
    document.getElementById('cfg-contract').value = parsed.contract || '';
    var srcEl = document.getElementById('cfg-source-acct');
    if (srcEl) srcEl.value = parsed.sourceAcct || '';
    if (parsed.sourceAcct) {
      updateSourceBanner(parsed.sourceAcct);
      var previewEl = document.getElementById('source-acct-preview');
      var previewRow = document.getElementById('source-acct-preview-row');
      if (previewEl) previewEl.textContent = parsed.sourceAcct;
      if (previewRow) previewRow.style.display = 'flex';
    }
  } catch (_) {}
}

/* Updates the read-only "Sending From" banner on the Send tab */
function updateSourceBanner(acctNumber) {
  var el = document.getElementById('banner-source-acct');
  if (el) el.textContent = acctNumber || 'Not set — configure in Settings';
}

/* ============================================================
   Utilities
   ============================================================ */
function genRef() {
  var prefix = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'REF';
  return "".concat(prefix, "_").concat(Date.now(), "_").concat(Math.random().toString(36).slice(2, 7).toUpperCase());
}
function formatNaira(amount) {
  return "\u20A6".concat(Number(amount).toLocaleString('en-NG', {
    minimumFractionDigits: 2
  }));
}
function showToast(message) {
  var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  var el = document.getElementById('toast');
  el.textContent = message;
  el.className = "toast show ".concat(type);
  setTimeout(function () {
    el.className = 'toast';
  }, 3500);
}
function copyAcct() {
  // fetch display -acct-num value and assign it to number
  var num = document.getElementById('display-acct-num').textContent;
  if (num && num !== '—') {
    var _navigator$clipboard;
    (_navigator$clipboard = navigator.clipboard) === null || _navigator$clipboard === void 0 || _navigator$clipboard.writeText(num) // main action point.
    .then(function () {
      return showToast('Account number copied!', 'success');
    })["catch"](function () {
      return showToast('Copy failed — please copy manually', 'error');
    });
  }
}
function resolveStatusClass(status) {
  if (['SUCCESS', 'COMPLETED'].includes(status)) return 'status-success';
  if (status === 'FAILED') return 'status-failed';
  return 'status-pending';
}
function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* ============================================================
   Loading State
   ============================================================ */
function setLoading(btnId, panelId, isLoading) {
  var responseText = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
  var btn = document.getElementById(btnId);
  var panel = document.getElementById(panelId);
  if (isLoading) {
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Processing...';
    panel.className = 'response-panel visible';
    panel.textContent = 'Connecting to Monnify...';
  } else {
    btn.disabled = false;
    btn.textContent = btnId === 'reserve-btn' ? 'Reserve Account' : 'Send Money';
    if (responseText) {
      panel.className = 'response-panel visible';
      panel.textContent = responseText;
    }
  }
}

/* ============================================================
   Auth — calls local proxy
   ============================================================ */
function getAuthToken() {
  return _getAuthToken.apply(this, arguments);
}
/* ============================================================
   Reserve Account — calls local proxy
   ============================================================ */
// main function -1 poewering the app
function _getAuthToken() {
  _getAuthToken = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var _data$responseBody;
    var res, data;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          _context.n = 1;
          return fetch('/api/auth', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              apiKey: config.apiKey,
              secret: config.secret
            })
          });
        case 1:
          res = _context.v;
          _context.n = 2;
          return res.json();
        case 2:
          data = _context.v;
          if ((_data$responseBody = data.responseBody) !== null && _data$responseBody !== void 0 && _data$responseBody.accessToken) {
            _context.n = 3;
            break;
          }
          throw new Error(data.responseMessage || 'Authentication failed. Check your API credentials.');
        case 3:
          return _context.a(2, data.responseBody.accessToken);
      }
    }, _callee);
  }));
  return _getAuthToken.apply(this, arguments);
}
function reserveAccount() {
  return _reserveAccount.apply(this, arguments);
}
/* ============================================================
   Send Money — source account always comes from settings
   ============================================================ */
// main function 2 poewering the app
function _reserveAccount() {
  _reserveAccount = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
    var name, email, bvn, ref, _data$responseBody2, token, res, data, acct, _t;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          if (config.apiKey) {
            _context2.n = 1;
            break;
          }
          showToast('Configure API keys in Settings first', 'error');
          showTab('settings');
          return _context2.a(2);
        case 1:
          //fetch and store data in the constants.
          name = document.getElementById('r-name').value.trim();
          email = document.getElementById('r-email').value.trim();
          bvn = document.getElementById('r-bvn').value.trim();
          ref = document.getElementById('r-ref').value.trim() || genRef('ACCT'); //assign regex to flag data not avaliable
          if (!(!name || !email || !bvn)) {
            _context2.n = 2;
            break;
          }
          showToast('Name, email and BVN are required', 'error');
          return _context2.a(2);
        case 2:
          if (/^\S+@\S+\.\S+$/.test(email)) {
            _context2.n = 3;
            break;
          }
          showToast('Enter a valid email address', 'error');
          return _context2.a(2);
        case 3:
          if (/^\d{11}$/.test(bvn)) {
            _context2.n = 4;
            break;
          }
          showToast('BVN must be exactly 11 digits', 'error');
          return _context2.a(2);
        case 4:
          setLoading('reserve-btn', 'reserve-response', true);

          //get api token, post data
          _context2.p = 5;
          _context2.n = 6;
          return getAuthToken();
        case 6:
          token = _context2.v;
          _context2.n = 7;
          return fetch('/api/reserve-account', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              token: token,
              accountReference: ref,
              accountName: name,
              currencyCode: 'NGN',
              contractCode: config.contract,
              customerEmail: email,
              bvn: bvn,
              customerName: name,
              getAllAvailableBanks: true
            })
          });
        case 7:
          res = _context2.v;
          _context2.n = 8;
          return res.json();
        case 8:
          data = _context2.v;
          setLoading('reserve-btn', 'reserve-response', false, JSON.stringify(data, null, 2));
          if (data.requestSuccessful && (_data$responseBody2 = data.responseBody) !== null && _data$responseBody2 !== void 0 && (_data$responseBody2 = _data$responseBody2.accounts) !== null && _data$responseBody2 !== void 0 && _data$responseBody2.length) {
            acct = data.responseBody.accounts[0];
            document.getElementById('result-acct-num').textContent = acct.accountNumber;
            document.getElementById('result-acct-bank').textContent = acct.bankName;
            document.getElementById('result-acct-name').textContent = acct.accountName;
            document.getElementById('result-ref').textContent = "Ref: ".concat(ref);
            document.getElementById('reserved-result').style.display = 'block';
            document.getElementById('display-acct-num').textContent = acct.accountNumber;
            document.getElementById('display-acct-bank').textContent = acct.bankName;
            document.getElementById('acct-display').style.display = 'flex';
            showToast('Virtual account reserved!', 'success');
            addTxItem({
              type: 'in',
              name: 'Account Reserved',
              detail: acct.bankName,
              amount: '—',
              status: 'SUCCESS',
              date: new Date().toLocaleDateString()
            });
          } else {
            showToast(data.responseMessage || 'Failed to reserve account', 'error');
          }
          _context2.n = 10;
          break;
        case 9:
          _context2.p = 9;
          _t = _context2.v;
          setLoading('reserve-btn', 'reserve-response', false, "Error: ".concat(_t.message));
          showToast("Error: ".concat(_t.message), 'error');
        case 10:
          return _context2.a(2);
      }
    }, _callee2, null, [[5, 9]]);
  }));
  return _reserveAccount.apply(this, arguments);
}
function sendMoney() {
  return _sendMoney.apply(this, arguments);
}
/* ============================================================
   Transaction UI
   ============================================================ */
function _sendMoney() {
  _sendMoney = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
    var bankSelect, bankCode, bankName, destAcct, name, amount, narration, ref, errors, _data$responseBody3, token, payload, res, data, status, isOk, bal, toastMsg, _t2;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          if (config.apiKey) {
            _context3.n = 1;
            break;
          }
          showToast('Configure API keys in Settings first', 'error');
          showTab('settings');
          return _context3.a(2);
        case 1:
          if (config.sourceAcct) {
            _context3.n = 2;
            break;
          }
          showToast('Set your source account number in Settings first', 'error');
          showTab('settings');
          return _context3.a(2);
        case 2:
          bankSelect = document.getElementById('s-bankcode');
          bankCode = bankSelect.value;
          bankName = bankSelect.options[bankSelect.selectedIndex].text;
          destAcct = document.getElementById('s-acct').value.trim();
          name = document.getElementById('s-name').value.trim();
          amount = parseFloat(document.getElementById('s-amount').value);
          narration = document.getElementById('s-narration').value.trim() || 'Transfer';
          ref = document.getElementById('s-ref').value.trim() || genRef('TXN');
          /* Validation */
          errors = [];
          if (!destAcct) errors.push('Destination account number is required');else if (!/^\d{10}$/.test(destAcct)) errors.push('Destination account must be exactly 10 digits');
          if (!name) errors.push('Beneficiary name is required');
          if (!amount || isNaN(amount)) errors.push('Enter a valid amount');else if (amount < 100) errors.push('Minimum transfer amount is ₦100');
          if (destAcct === config.sourceAcct) errors.push('Source and destination accounts cannot be the same');
          if (!(errors.length > 0)) {
            _context3.n = 3;
            break;
          }
          showToast(errors[0], 'error');
          return _context3.a(2);
        case 3:
          setLoading('send-btn', 'send-response', true);
          _context3.p = 4;
          _context3.n = 5;
          return getAuthToken();
        case 5:
          token = _context3.v;
          payload = {
            token: token,
            amount: amount,
            reference: ref,
            narration: narration,
            destinationBankCode: bankCode,
            destinationAccountNumber: destAcct,
            destinationAccountName: name,
            sourceAccountNumber: config.sourceAcct,
            /* ← always from settings */
            currency: 'NGN'
          };
          _context3.n = 6;
          return fetch('/api/disburse', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          });
        case 6:
          res = _context3.v;
          _context3.n = 7;
          return res.json();
        case 7:
          data = _context3.v;
          setLoading('send-btn', 'send-response', false, JSON.stringify(data, null, 2));
          status = ((_data$responseBody3 = data.responseBody) === null || _data$responseBody3 === void 0 ? void 0 : _data$responseBody3.status) || 'UNKNOWN';
          isOk = data.requestSuccessful || ['SUCCESS', 'COMPLETED', 'PENDING', 'AWAITING_PROCESSING', 'IN_PROGRESS'].includes(status);
          if (isOk) {
            /* Update balance display */
            bal = parseFloat(document.getElementById('display-balance').textContent.replace(/[₦,]/g, '') || 0);
            document.getElementById('display-balance').textContent = formatNaira(bal - amount);

            /* Save to transfer history */
            transfers.unshift({
              ref: ref,
              name: name,
              bankName: bankName,
              sourceAcct: config.sourceAcct,
              destAcct: destAcct,
              amount: amount,
              status: status,
              date: new Date().toLocaleDateString()
            });

            /* Status-specific toast message */
            toastMsg = {
              SUCCESS: 'Transfer successful!',
              COMPLETED: 'Transfer completed!',
              PENDING: 'Transfer pending...',
              AWAITING_PROCESSING: 'Transfer queued, awaiting processing',
              IN_PROGRESS: 'Transfer in progress...',
              PENDING_AUTHORIZATION: 'Awaiting 2FA authorization — check your email'
            }[status] || "Transfer status: ".concat(status);
            showToast(toastMsg, ['SUCCESS', 'COMPLETED'].includes(status) ? 'success' : '');

            /* Add to home transaction list */
            addTxItem({
              type: 'out',
              name: "To ".concat(name),
              detail: "".concat(bankName, " \xB7 ").concat(destAcct),
              amount: formatNaira(amount),
              status: status,
              date: new Date().toLocaleDateString()
            });
            renderSendHistory();

            /* Clear destination fields on definitive success */
            if (['SUCCESS', 'COMPLETED'].includes(status)) {
              ['s-acct', 's-name', 's-amount', 's-narration', 's-ref'].forEach(function (id) {
                document.getElementById(id).value = '';
              });
            }
          } else {
            showToast(data.responseMessage || 'Transfer failed', 'error');
          }
          _context3.n = 9;
          break;
        case 8:
          _context3.p = 8;
          _t2 = _context3.v;
          setLoading('send-btn', 'send-response', false, "Error: ".concat(_t2.message));
          showToast("Error: ".concat(_t2.message), 'error');
        case 9:
          return _context3.a(2);
      }
    }, _callee3, null, [[4, 8]]);
  }));
  return _sendMoney.apply(this, arguments);
}
function addTxItem(_ref) {
  var type = _ref.type,
    name = _ref.name,
    detail = _ref.detail,
    amount = _ref.amount,
    status = _ref.status,
    date = _ref.date;
  var container = document.getElementById('tx-items');
  var emptyEl = container.querySelector('.tx-empty');
  if (emptyEl) emptyEl.remove();
  container.insertAdjacentHTML('afterbegin', "\n    <div class=\"tx-item\">\n      <div class=\"tx-icon ".concat(type, "\">").concat(type === 'in' ? '⬇' : '⬆', "</div>\n      <div class=\"tx-body\">\n        <div class=\"tx-name\">").concat(escapeHtml(name), "</div>\n        <div class=\"tx-date\">").concat(escapeHtml(detail), " \xB7 ").concat(date, "</div>\n      </div>\n      <div>\n        <div class=\"tx-amount ").concat(type, "\">").concat(amount, "</div>\n        <span class=\"status ").concat(resolveStatusClass(status), "\">").concat(escapeHtml(status), "</span>\n      </div>\n    </div>"));
}
function renderSendHistory() {
  document.getElementById('send-history').style.display = 'block';
  document.getElementById('send-tx-items').innerHTML = transfers.map(function (t) {
    return "\n    <div class=\"tx-item\">\n      <div class=\"tx-icon out\">\u2B06</div>\n      <div class=\"tx-body\">\n        <div class=\"tx-name\">".concat(escapeHtml(t.name), "</div>\n        <div class=\"tx-date\">").concat(escapeHtml(t.bankName), " \xB7 ").concat(escapeHtml(t.destAcct), " \xB7 ").concat(t.date, "</div>\n      </div>\n      <div>\n        <div class=\"tx-amount out\">").concat(formatNaira(t.amount), "</div>\n        <span class=\"status ").concat(resolveStatusClass(t.status), "\">").concat(escapeHtml(t.status), "</span>\n      </div>\n    </div>");
  }).join('');
}

/* ============================================================
   SSE — Real-time webhook notifications
   Focused on: Collection (SUCCESSFUL_TRANSACTION)
               Disbursement (SUCCESSFUL / FAILED / REVERSED)
   ============================================================ */
var sseConnection = null;
var unreadCount = 0;
var notifications = [];
function initSSE() {
  if (sseConnection) sseConnection.close();
  sseConnection = new EventSource('/api/events');
  sseConnection.addEventListener('open', function () {
    setSSEStatus('connected', 'Connected — listening for payments & transfers');
  });
  sseConnection.addEventListener('notification', function (e) {
    try {
      handleNotification(JSON.parse(e.data));
    } catch (_) {}
  });
  sseConnection.addEventListener('ping', function () {/* heartbeat — no action needed */});
  sseConnection.addEventListener('error', function () {
    setSSEStatus('disconnected', 'Disconnected — reconnecting...');
  });
}
function setSSEStatus(state, text) {
  var dot = document.getElementById('notif-status-dot');
  var label = document.getElementById('notif-status-text');
  if (dot) dot.className = "notif-status-dot ".concat(state);
  if (label) label.textContent = text;
}

/* ── Handle incoming notification ── */
function handleNotification(n) {
  var _document$getElementB;
  notifications.unshift(n);

  /* Bump unread badge if user is on another tab */
  if (!((_document$getElementB = document.getElementById('tab-notifications')) !== null && _document$getElementB !== void 0 && _document$getElementB.classList.contains('visible'))) {
    unreadCount++;
    updateBadge();
  }

  /* Toast per event */
  var amt = formatNaira(n.amount || 0);
  if (n.eventType === 'SUCCESSFUL_TRANSACTION') {
    showToast("\uD83D\uDCB0 Payment received: ".concat(amt), 'success');
    /* Update home balance display when money comes in */
    updateBalanceFromWebhook(n.amount, 'credit');
  } else if (n.eventType === 'SUCCESSFUL_DISBURSEMENT') {
    showToast("\u2705 Transfer successful: ".concat(amt), 'success');
  } else if (n.eventType === 'FAILED_DISBURSEMENT') {
    showToast("\u274C Transfer failed: ".concat(amt), 'error');
  } else if (n.eventType === 'REVERSED_DISBURSEMENT') {
    showToast("\u21A9\uFE0F Transfer reversed: ".concat(amt), 'error');
    /* Reverse the balance deduction */
    updateBalanceFromWebhook(n.amount, 'credit');
  }
  renderNotifications();
}

/* Update home balance display on collection / reversal */
function updateBalanceFromWebhook(amount, direction) {
  var el = document.getElementById('display-balance');
  var cur = parseFloat(el.textContent.replace(/[₦,]/g, '') || 0);
  el.textContent = direction === 'credit' ? formatNaira(cur + amount) : formatNaira(cur - amount);
}
function updateBadge() {
  var badge = document.getElementById('notif-badge');
  if (!badge) return;
  badge.style.display = unreadCount > 0 ? 'inline-flex' : 'none';
  badge.textContent = unreadCount > 99 ? '99+' : String(unreadCount);
}

/* ── Render notification list ── */
function renderNotifications() {
  var container = document.getElementById('notif-list');
  if (!container) return;
  if (notifications.length === 0) {
    container.innerHTML = "<div class=\"tx-empty\" style=\"padding:2rem;text-align:center;font-size:13px;color:var(--text-muted)\">No notifications yet \u2014 waiting for webhook events</div>";
    return;
  }
  container.innerHTML = notifications.map(buildNotifCard).join('');
}

/* ── Card config ── */
var CARD_CFG = {
  SUCCESSFUL_TRANSACTION: {
    card: 'collection',
    badge: 'badge-collection',
    label: 'Payment In',
    amtClass: 'credit'
  },
  SUCCESSFUL_DISBURSEMENT: {
    card: 'disbursement',
    badge: 'badge-disbursement',
    label: 'Transfer Sent',
    amtClass: 'debit'
  },
  FAILED_DISBURSEMENT: {
    card: 'failed',
    badge: 'badge-failed',
    label: 'Transfer Failed',
    amtClass: ''
  },
  REVERSED_DISBURSEMENT: {
    card: 'failed',
    badge: 'badge-failed',
    label: 'Transfer Reversed',
    amtClass: ''
  }
};
function buildNotifCard(n) {
  var cfg = CARD_CFG[n.eventType] || {
    card: 'unknown',
    badge: 'badge-unknown',
    label: 'Event',
    amtClass: ''
  };
  var time = function () {
    try {
      return new Date(n.paidOn || n.completedOn || Date.now()).toLocaleString();
    } catch (_) {
      return 'Just now';
    }
  }();
  var amount = formatNaira(n.amount || 0);
  var details = n.type === 'collection' ? buildCollectionDetails(n) : buildDisbursementDetails(n);
  return "\n    <div class=\"notif-card ".concat(cfg.card, "\">\n      <div class=\"notif-card-header\">\n        <span class=\"notif-type-badge ").concat(cfg.badge, "\">").concat(cfg.label, "</span>\n        <span class=\"notif-time\">").concat(time, "</span>\n      </div>\n      <div class=\"notif-amount ").concat(cfg.amtClass, "\">").concat(amount, "</div>\n      <div class=\"notif-details\">").concat(details, "</div>\n    </div>");
}
function row(label, value) {
  return "<div class=\"notif-detail-row\">\n    <span class=\"notif-detail-label\">".concat(label, "</span>\n    <span class=\"notif-detail-value\">").concat(escapeHtml(String(value || '—')), "</span>\n  </div>");
}
function fullRow(label, value) {
  return "<div class=\"notif-detail-row\" style=\"grid-column:1/-1\">\n    <span class=\"notif-detail-label\">".concat(label, "</span>\n    <span class=\"notif-detail-value\">").concat(escapeHtml(String(value || '—')), "</span>\n  </div>");
}

/* Collection: customer paid into your reserved account */
function buildCollectionDetails(n) {
  return row('Customer', n.customerName) + row('Email', n.customerEmail) + row('Sender Account', n.senderAccount) + row('Sender Name', n.senderName) + row('Dest Account', n.destAccount) + row('Dest Bank', n.destBank) + row('Payment Method', n.paymentMethod) + row('Settled Amount', formatNaira(n.settlementAmount)) + row('Product Type', n.productType) + fullRow('Tx Reference', n.txReference);
}

/* Disbursement: transfer you sent out */
function buildDisbursementDetails(n) {
  return row('Beneficiary', n.beneficiary) + row('Account', n.destAccount) + row('Bank', n.destBank) + row('Fee', formatNaira(n.fee)) + row('Narration', n.narration) + row('Created', n.createdOn) + row('Completed', n.completedOn) + fullRow('Reference', n.reference) + (n.reason && n.reason !== '—' ? fullRow('Reason', n.reason) : '');
}
function clearNotifications() {
  notifications = [];
  unreadCount = 0;
  updateBadge();
  renderNotifications();
}

/* Clear badge when user opens the Notifications tab */
var origShowTab = showTab;
window.showTab = function (tabName) {
  origShowTab(tabName);
  if (tabName === 'notifications') {
    unreadCount = 0;
    updateBadge();
  }
};

/* ── Test helpers — simulate any supported event ── */
function sendTestNotification() {
  return _sendTestNotification.apply(this, arguments);
}
/* Start SSE on page load */
function _sendTestNotification() {
  _sendTestNotification = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
    var eventType,
      res,
      _args4 = arguments,
      _t3;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          eventType = _args4.length > 0 && _args4[0] !== undefined ? _args4[0] : 'SUCCESSFUL_TRANSACTION';
          _context4.p = 1;
          _context4.n = 2;
          return fetch('/api/webhook/test', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              eventType: eventType
            })
          });
        case 2:
          res = _context4.v;
          if (!res.ok) showToast('Test request failed', 'error');
          _context4.n = 4;
          break;
        case 3:
          _context4.p = 3;
          _t3 = _context4.v;
          showToast('Test error: ' + _t3.message, 'error');
        case 4:
          return _context4.a(2);
      }
    }, _callee4, null, [[1, 3]]);
  }));
  return _sendTestNotification.apply(this, arguments);
}
initSSE();