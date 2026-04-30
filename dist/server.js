"use strict";

var _excluded = ["token"],
  _excluded2 = ["token"];
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
var express = require('express');
var cors = require('cors');
var fetch = require('node-fetch');
var crypto = require('crypto');
var path = require('path');
var app = express();
var PORT = 3000;
var BASE_URL = 'https://sandbox.monnify.com';

/*
  Your Monnify Secret Key — used to verify webhook signature (SHA-512 HMAC).
  Set as environment variable:  MONNIFY_WEBHOOK_SECRET=your_secret_key
  Or paste directly below for local testing only.
  Get it from: Monnify Dashboard → Settings → API Keys & Webhooks → Secret Key
*/
var WEBHOOK_SECRET = process.env.MONNIFY_WEBHOOK_SECRET || 'YOUR_MONNIFY_SECRET_KEY';

/* Prevent duplicate webhook processing */
var processedRefs = new Set();
app.use(cors());
app.use(express.json());
app.use(express["static"](path.join(__dirname, 'public')));

/* ============================================================
   SSE — Server-Sent Events
   Browser opens one persistent connection to /api/events and
   receives real-time pushes whenever a webhook arrives.
   ============================================================ */
var sseClients = new Set();
app.get('/api/events', function (req, res) {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  /* Heartbeat every 25 s — keeps the connection alive through proxies/ngrok */
  var heartbeat = setInterval(function () {
    return res.write('event: ping\ndata: {}\n\n');
  }, 25000);
  sseClients.add(res);
  console.log("\uD83D\uDCE1 SSE client connected  (total: ".concat(sseClients.size, ")"));
  req.on('close', function () {
    clearInterval(heartbeat);
    sseClients["delete"](res);
    console.log("\uD83D\uDCE1 SSE client disconnected (total: ".concat(sseClients.size, ")"));
  });
});

/* Push a named event to every connected browser tab */
function broadcast(eventName, payload) {
  var frame = "event: ".concat(eventName, "\ndata: ").concat(JSON.stringify(payload), "\n\n");
  var _iterator = _createForOfIteratorHelper(sseClients),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var client = _step.value;
      client.write(frame);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  console.log("\uD83D\uDCE4 [".concat(eventName, "] \u2192 ").concat(sseClients.size, " client(s)"));
}

/* ============================================================
   WEBHOOK RECEIVER
   Monnify POSTs to this URL when money moves.

   Two separate URL slots on the Monnify dashboard:
     • Transaction Completion  → /api/webhook/collection
     • Disbursement            → /api/webhook/disbursement

   OR use a single URL for both:
     • /api/webhook/monnify    (auto-detects by eventType)

   To expose locally:  npx ngrok http 3000
   Then paste the ngrok URL into Monnify Dashboard → Settings → Webhooks
   ============================================================ */

/* ── Shared middleware: verify signature + deduplicate ── */
function verifyAndDedupe(req, res, next) {
  /* Step 1 — Respond 200 immediately so Monnify doesn't retry */
  res.status(200).json({
    message: 'Webhook received'
  });

  /* Step 2 — Process asynchronously */
  setImmediate(function () {
    try {
      var signature = req.headers['monnify-signature'];
      var body = req.body;

      /* Verify HMAC-SHA512 signature when secret is configured */
      if (signature && WEBHOOK_SECRET !== 'YOUR_MONNIFY_SECRET_KEY') {
        var computed = crypto.createHmac('sha512', WEBHOOK_SECRET).update(JSON.stringify(body)).digest('hex');
        if (computed !== signature) {
          console.warn('⚠️  Signature mismatch — payload rejected');
          return;
        }
      }
      var eventType = body.eventType || 'UNKNOWN';
      var data = body.eventData || {};
      console.log("\n\uD83D\uDD14 Webhook received: ".concat(eventType));
      console.log(JSON.stringify(data, null, 2));

      /* Deduplicate — ignore events already processed */
      var dedupeKey = data.transactionReference || data.reference || "".concat(eventType, "_").concat(Date.now());
      if (processedRefs.has(dedupeKey)) {
        console.log("\u26A0\uFE0F  Duplicate ignored: ".concat(dedupeKey));
        return;
      }
      processedRefs.add(dedupeKey);
      setTimeout(function () {
        return processedRefs["delete"](dedupeKey);
      }, 3600000); /* clean up after 1 hour */

      /* Route to correct parser */
      next({
        eventType: eventType,
        data: data
      });
    } catch (err) {
      console.error('Webhook error:', err.message);
    }
  });
}

/* ── Collection webhook (SUCCESSFUL_TRANSACTION) ── */
app.post('/api/webhook/collection', function (req, res) {
  verifyAndDedupe(req, res, function (_ref) {
    var eventType = _ref.eventType,
      data = _ref.data;
    if (eventType !== 'SUCCESSFUL_TRANSACTION') return;
    broadcast('notification', parseCollection(data));
  });
});

/* ── Disbursement webhook (SUCCESSFUL / FAILED / REVERSED) ── */
app.post('/api/webhook/disbursement', function (req, res) {
  verifyAndDedupe(req, res, function (_ref2) {
    var eventType = _ref2.eventType,
      data = _ref2.data;
    var DISBURSEMENT_EVENTS = ['SUCCESSFUL_DISBURSEMENT', 'FAILED_DISBURSEMENT', 'REVERSED_DISBURSEMENT'];
    if (!DISBURSEMENT_EVENTS.includes(eventType)) return;
    broadcast('notification', parseDisbursement(eventType, data));
  });
});

/* ── Single URL that handles both (register this one if you prefer) ── */
app.post('/api/webhook/monnify', function (req, res) {
  verifyAndDedupe(req, res, function (_ref3) {
    var eventType = _ref3.eventType,
      data = _ref3.data;
    if (eventType === 'SUCCESSFUL_TRANSACTION') {
      broadcast('notification', parseCollection(data));
    } else if (['SUCCESSFUL_DISBURSEMENT', 'FAILED_DISBURSEMENT', 'REVERSED_DISBURSEMENT'].includes(eventType)) {
      broadcast('notification', parseDisbursement(eventType, data));
    } else {
      console.log("\u2139\uFE0F  Ignored non-collection/disbursement event: ".concat(eventType));
    }
  });
});

/* ============================================================
   PARSERS
   Map Monnify's raw eventData to a clean notification object
   using the exact field names from the official docs.
   ============================================================ */

/*
  Collection — SUCCESSFUL_TRANSACTION
  Triggered when a customer pays into a reserved account.

  Key fields from Monnify docs:
    amountPaid, totalPayable, settlementAmount, paymentStatus
    transactionReference, paymentReference, paidOn
    customer.name, customer.email
    destinationAccountInformation.accountNumber / bankName
    paymentSourceInformation[0].accountName / accountNumber / bankCode
    product.reference (the accountReference you set), product.type
    paymentMethod (ACCOUNT_TRANSFER | CARD | USSD etc.)
    paymentDescription, currency
*/
function parseCollection(data) {
  var _data$product, _data$product2, _data$customer, _data$customer2;
  var source = Array.isArray(data.paymentSourceInformation) ? data.paymentSourceInformation[0] : data.paymentSourceInformation || {};
  var dest = data.destinationAccountInformation || {};
  return {
    type: 'collection',
    eventType: 'SUCCESSFUL_TRANSACTION',
    status: data.paymentStatus || 'PAID',
    /* Amounts */
    amount: data.amountPaid || 0,
    totalPayable: data.totalPayable || 0,
    settlementAmount: data.settlementAmount || 0,
    currency: data.currency || 'NGN',
    /* References */
    txReference: data.transactionReference || '—',
    payReference: data.paymentReference || '—',
    productRef: ((_data$product = data.product) === null || _data$product === void 0 ? void 0 : _data$product.reference) || '—',
    productType: ((_data$product2 = data.product) === null || _data$product2 === void 0 ? void 0 : _data$product2.type) || '—',
    /* Customer */
    customerName: ((_data$customer = data.customer) === null || _data$customer === void 0 ? void 0 : _data$customer.name) || '—',
    customerEmail: ((_data$customer2 = data.customer) === null || _data$customer2 === void 0 ? void 0 : _data$customer2.email) || '—',
    /* Payment source (who sent the money) */
    senderName: source.accountName || '—',
    senderAccount: source.accountNumber || '—',
    senderBankCode: source.bankCode || '—',
    sessionId: source.sessionId || '—',
    /* Destination (your reserved account) */
    destAccount: dest.accountNumber || '—',
    destBank: dest.bankName || '—',
    destBankCode: dest.bankCode || '—',
    /* Meta */
    paymentMethod: data.paymentMethod || '—',
    description: data.paymentDescription || '—',
    paidOn: data.paidOn || new Date().toISOString()
  };
}

/*
  Disbursement — SUCCESSFUL_DISBURSEMENT | FAILED_DISBURSEMENT | REVERSED_DISBURSEMENT
  Triggered when a transfer you initiated is completed, fails, or is reversed.

  Key fields from Monnify docs:
    amount, fee, currency, status, narration
    reference, transactionReference, sessionId
    destinationAccountName, destinationAccountNumber
    destinationBankName, destinationBankCode
    transactionDescription (reason on failure)
    createdOn, completedOn
*/
function parseDisbursement(eventType, data) {
  var STATUS_MAP = {
    SUCCESSFUL_DISBURSEMENT: 'SUCCESS',
    FAILED_DISBURSEMENT: 'FAILED',
    REVERSED_DISBURSEMENT: 'REVERSED'
  };
  return {
    type: 'disbursement',
    eventType: eventType,
    status: STATUS_MAP[eventType] || data.status || '—',
    /* Amounts */
    amount: data.amount || 0,
    fee: data.fee || 0,
    currency: data.currency || 'NGN',
    /* References */
    reference: data.reference || data.transactionReference || '—',
    txReference: data.transactionReference || '—',
    sessionId: data.sessionId || '—',
    /* Destination (beneficiary) */
    beneficiary: data.destinationAccountName || '—',
    destAccount: data.destinationAccountNumber || '—',
    destBank: data.destinationBankName || '—',
    destBankCode: data.destinationBankCode || '—',
    /* Meta */
    narration: data.narration || '—',
    reason: data.transactionDescription || '—',
    /* populated on FAILED */
    createdOn: data.createdOn || '—',
    completedOn: data.completedOn || new Date().toISOString()
  };
}

/* ============================================================
   TEST ENDPOINT
   Simulate a real Monnify webhook without needing ngrok.
   POST /api/webhook/test  { "eventType": "SUCCESSFUL_TRANSACTION" }
   ============================================================ */
app.post('/api/webhook/test', function (req, res) {
  var _req$body$eventType = req.body.eventType,
    eventType = _req$body$eventType === void 0 ? 'SUCCESSFUL_TRANSACTION' : _req$body$eventType;
  var MOCKS = {
    /* ── Collection: customer pays into reserved account ── */
    SUCCESSFUL_TRANSACTION: {
      eventType: 'SUCCESSFUL_TRANSACTION',
      eventData: {
        product: {
          reference: 'ACCT_REF_001',
          type: 'RESERVED_ACCOUNT'
        },
        transactionReference: "MNFY|04|".concat(Date.now(), "|000001"),
        paymentReference: "MNFY|04|".concat(Date.now(), "|000001"),
        paidOn: new Date().toISOString(),
        paymentDescription: 'Payment for wallet top-up',
        amountPaid: 10000,
        totalPayable: 10000,
        settlementAmount: 9980,
        paymentMethod: 'ACCOUNT_TRANSFER',
        currency: 'NGN',
        paymentStatus: 'PAID',
        destinationAccountInformation: {
          bankCode: '50515',
          bankName: 'Moniepoint MFB',
          accountNumber: '6254727989'
        },
        paymentSourceInformation: [{
          bankCode: '044',
          amountPaid: 10000,
          accountName: 'John Doe',
          accountNumber: '0123456789',
          sessionId: "SSN_".concat(Date.now())
        }],
        customer: {
          name: 'John Doe',
          email: 'john@example.com'
        },
        metaData: {},
        cardDetails: {}
      }
    },
    /* ── Disbursement: transfer completed successfully ── */
    SUCCESSFUL_DISBURSEMENT: {
      eventType: 'SUCCESSFUL_DISBURSEMENT',
      eventData: {
        amount: 5000,
        transactionReference: "MFDS|".concat(Date.now()),
        fee: 10,
        transactionDescription: 'Approved or completed successfully',
        destinationAccountNumber: '0068687503',
        sessionId: "SSN_".concat(Date.now()),
        createdOn: new Date().toISOString(),
        destinationAccountName: 'Jane Doe',
        reference: "TXN_OK_".concat(Date.now()),
        destinationBankCode: '058',
        completedOn: new Date().toISOString(),
        narration: 'Payment for services',
        currency: 'NGN',
        destinationBankName: 'GTBank',
        status: 'SUCCESS'
      }
    },
    /* ── Disbursement: transfer failed ── */
    FAILED_DISBURSEMENT: {
      eventType: 'FAILED_DISBURSEMENT',
      eventData: {
        amount: 17100,
        transactionReference: "MFDS_FAIL_".concat(Date.now()),
        fee: 10,
        transactionDescription: 'You do not have sufficient balance to process this request.',
        destinationAccountNumber: '8088524531',
        sessionId: '',
        createdOn: new Date().toISOString(),
        destinationAccountName: 'Test Beneficiary',
        reference: "TXN_FAIL_".concat(Date.now()),
        destinationBankCode: '305',
        completedOn: new Date().toISOString(),
        narration: 'Test failed transfer',
        currency: 'NGN',
        destinationBankName: 'OPay',
        status: 'FAILED'
      }
    },
    /* ── Disbursement: transfer reversed ── */
    REVERSED_DISBURSEMENT: {
      eventType: 'REVERSED_DISBURSEMENT',
      eventData: {
        transactionReference: "MFDS_REV_".concat(Date.now()),
        reference: "TXN_REV_".concat(Date.now()),
        narration: 'Fund Transfer',
        currency: 'NGN',
        amount: 8500,
        status: 'REVERSED',
        fee: 10,
        destinationAccountNumber: '8088523251',
        destinationAccountName: 'Reversed Beneficiary',
        destinationBankCode: '305',
        destinationBankName: 'OPay',
        sessionId: "SSN_".concat(Date.now()),
        createdOn: new Date().toISOString(),
        completedOn: new Date().toISOString()
      }
    }
  };
  var mock = MOCKS[eventType];
  if (!mock) {
    return res.status(400).json({
      error: "Unknown eventType: ".concat(eventType, ". Supported: ").concat(Object.keys(MOCKS).join(', '))
    });
  }
  var notification;
  if (eventType === 'SUCCESSFUL_TRANSACTION') {
    notification = parseCollection(mock.eventData);
  } else {
    notification = parseDisbursement(mock.eventType, mock.eventData);
  }
  broadcast('notification', notification);
  res.json({
    message: "Test sent: ".concat(eventType),
    notification: notification
  });
});

/* ============================================================
   API PROXY ROUTES
   ============================================================ */

/* ── Auth ── */
app.post('/api/auth', /*#__PURE__*/function () {
  var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(req, res) {
    var _req$body, apiKey, secret, credentials, r, _t, _t2;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          _context.p = 0;
          _req$body = req.body, apiKey = _req$body.apiKey, secret = _req$body.secret;
          credentials = Buffer.from("".concat(apiKey, ":").concat(secret)).toString('base64');
          _context.n = 1;
          return fetch("".concat(BASE_URL, "/api/v1/auth/login"), {
            method: 'POST',
            headers: {
              Authorization: "Basic ".concat(credentials),
              'Content-Type': 'application/json'
            },
            body: '{}'
          });
        case 1:
          r = _context.v;
          _t = res;
          _context.n = 2;
          return r.json();
        case 2:
          _t.json.call(_t, _context.v);
          _context.n = 4;
          break;
        case 3:
          _context.p = 3;
          _t2 = _context.v;
          res.status(500).json({
            error: _t2.message
          });
        case 4:
          return _context.a(2);
      }
    }, _callee, null, [[0, 3]]);
  }));
  return function (_x, _x2) {
    return _ref4.apply(this, arguments);
  };
}());

/* ── Reserve Account ── */
app.post('/api/reserve-account', /*#__PURE__*/function () {
  var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(req, res) {
    var _req$body2, token, payload, r, _t3, _t4;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          _context2.p = 0;
          _req$body2 = req.body, token = _req$body2.token, payload = _objectWithoutProperties(_req$body2, _excluded);
          _context2.n = 1;
          return fetch("".concat(BASE_URL, "/api/v2/bank-transfer/reserved-accounts"), {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: "Bearer ".concat(token)
            },
            body: JSON.stringify(payload)
          });
        case 1:
          r = _context2.v;
          _t3 = res;
          _context2.n = 2;
          return r.json();
        case 2:
          _t3.json.call(_t3, _context2.v);
          _context2.n = 4;
          break;
        case 3:
          _context2.p = 3;
          _t4 = _context2.v;
          res.status(500).json({
            error: _t4.message
          });
        case 4:
          return _context2.a(2);
      }
    }, _callee2, null, [[0, 3]]);
  }));
  return function (_x3, _x4) {
    return _ref5.apply(this, arguments);
  };
}());

/* ── Single Disbursement ── */
app.post('/api/disburse', /*#__PURE__*/function () {
  var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(req, res) {
    var _req$body3, token, payload, r, _t5, _t6;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          _context3.p = 0;
          _req$body3 = req.body, token = _req$body3.token, payload = _objectWithoutProperties(_req$body3, _excluded2);
          _context3.n = 1;
          return fetch("".concat(BASE_URL, "/api/v2/disbursements/single"), {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: "Bearer ".concat(token),
              'Idempotency-Key': payload.reference
            },
            body: JSON.stringify(payload)
          });
        case 1:
          r = _context3.v;
          _t5 = res;
          _context3.n = 2;
          return r.json();
        case 2:
          _t5.json.call(_t5, _context3.v);
          _context3.n = 4;
          break;
        case 3:
          _context3.p = 3;
          _t6 = _context3.v;
          res.status(500).json({
            error: _t6.message
          });
        case 4:
          return _context3.a(2);
      }
    }, _callee3, null, [[0, 3]]);
  }));
  return function (_x5, _x6) {
    return _ref6.apply(this, arguments);
  };
}());

/* ============================================================
   START
   ============================================================ */
app.listen(PORT, function () {
  console.log("\n\u2705  MoniWallet running \u2192  http://localhost:".concat(PORT));
  console.log("\n\uD83D\uDD14  Webhook URLs (register in Monnify Dashboard \u2192 Settings \u2192 Webhooks):");
  console.log("    Transaction Completion : POST /api/webhook/collection");
  console.log("    Disbursement           : POST /api/webhook/disbursement");
  console.log("    Combined (either)      : POST /api/webhook/monnify");
  console.log("\n\uD83E\uDDEA  Test locally:");
  console.log("    curl -X POST http://localhost:".concat(PORT, "/api/webhook/test -H 'Content-Type: application/json' -d '{\"eventType\":\"SUCCESSFUL_TRANSACTION\"}'"));
  console.log("    curl -X POST http://localhost:".concat(PORT, "/api/webhook/test -H 'Content-Type: application/json' -d '{\"eventType\":\"SUCCESSFUL_DISBURSEMENT\"}'"));
  console.log("    curl -X POST http://localhost:".concat(PORT, "/api/webhook/test -H 'Content-Type: application/json' -d '{\"eventType\":\"FAILED_DISBURSEMENT\"}'"));
  console.log("    curl -X POST http://localhost:".concat(PORT, "/api/webhook/test -H 'Content-Type: application/json' -d '{\"eventType\":\"REVERSED_DISBURSEMENT\"}'"));
  console.log("\n\uD83D\uDCE1  Expose publicly:  npx ngrok http ".concat(PORT, "\n"));
});