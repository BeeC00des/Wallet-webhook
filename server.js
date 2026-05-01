const express = require('express');
const cors    = require('cors');
const fetch   = require('node-fetch');
const crypto  = require('crypto');
const path    = require('path');

const app  = express();
const PORT = 3000;

const BASE_URL = 'https://sandbox.monnify.com';

/*
  Your Monnify Secret Key — used to verify webhook signature (SHA-512 HMAC).
  Set as environment variable:  MONNIFY_WEBHOOK_SECRET=your_secret_key
  Or paste directly below for local testing only.
  Get it from: Monnify Dashboard → Settings → API Keys & Webhooks → Secret Key
*/
const WEBHOOK_SECRET = process.env.MONNIFY_WEBHOOK_SECRET || 'YOUR_MONNIFY_SECRET_KEY';

/* Prevent duplicate webhook processing */
const processedRefs = new Set();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

/* ============================================================
   SSE — Server-Sent Events
   Browser opens one persistent connection to /api/events and
   receives real-time pushes whenever a webhook arrives.
   ============================================================ */
const sseClients = new Set();

app.get('/api/events', (req, res) => {
  res.setHeader('Content-Type',  'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection',    'keep-alive');
  res.flushHeaders();

  /* Heartbeat every 25 s — keeps the connection alive through proxies/ngrok */
  const heartbeat = setInterval(() => res.write('event: ping\ndata: {}\n\n'), 25000);

  sseClients.add(res);
  console.log(`📡 SSE client connected  (total: ${sseClients.size})`);

  req.on('close', () => {
    clearInterval(heartbeat);
    sseClients.delete(res);
    console.log(`📡 SSE client disconnected (total: ${sseClients.size})`);
  });
});

/* Push a named event to every connected browser tab */
function broadcast(eventName, payload) {
  const frame = `event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const client of sseClients) client.write(frame);
  console.log(`📤 [${eventName}] → ${sseClients.size} client(s)`);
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
  res.status(200).json({ message: 'Webhook received' });

  /* Step 2 — Process asynchronously */
  setImmediate(() => {
    try {
      const signature = req.headers['monnify-signature'];
      const body      = req.body;

      /* Verify HMAC-SHA512 signature when secret is configured */
      if (signature && WEBHOOK_SECRET !== 'YOUR_MONNIFY_SECRET_KEY') {
        const computed = crypto
          .createHmac('sha512', WEBHOOK_SECRET)
          .update(JSON.stringify(body))
          .digest('hex');

        if (computed !== signature) {
          console.warn('⚠️  Signature mismatch — payload rejected');
          return;
        }
      }

      const eventType = body.eventType || 'UNKNOWN';
      const data      = body.eventData || {};

      console.log(`\n🔔 Webhook received: ${eventType}`);
      console.log(JSON.stringify(data, null, 2));

      /* Deduplicate — ignore events already processed */
      const dedupeKey = data.transactionReference || data.reference || `${eventType}_${Date.now()}`;
      if (processedRefs.has(dedupeKey)) {
        console.log(`⚠️  Duplicate ignored: ${dedupeKey}`);
        return;
      }
      processedRefs.add(dedupeKey);
      setTimeout(() => processedRefs.delete(dedupeKey), 3_600_000); /* clean up after 1 hour */

      /* Route to correct parser */
      next({ eventType, data });

    } catch (err) {
      console.error('Webhook error:', err.message);
    }
  });
}

/* ── Collection webhook (SUCCESSFUL_TRANSACTION) ── */
app.post('/api/webhook/collection', (req, res) => {
  verifyAndDedupe(req, res, ({ eventType, data }) => {
    if (eventType !== 'SUCCESSFUL_TRANSACTION') return;
    broadcast('notification', parseCollection(data));
  });
});

/* ── Disbursement webhook (SUCCESSFUL / FAILED / REVERSED) ── */
app.post('/api/webhook/disbursement', (req, res) => {
  verifyAndDedupe(req, res, ({ eventType, data }) => {
    const DISBURSEMENT_EVENTS = ['SUCCESSFUL_DISBURSEMENT', 'FAILED_DISBURSEMENT', 'REVERSED_DISBURSEMENT'];
    if (!DISBURSEMENT_EVENTS.includes(eventType)) return;
    broadcast('notification', parseDisbursement(eventType, data));
  });
});

/* ── Single URL that handles both (register this one if you prefer) ── */
app.post('/api/webhook/monnify', (req, res) => {
  verifyAndDedupe(req, res, ({ eventType, data }) => {
    if (eventType === 'SUCCESSFUL_TRANSACTION') {
      broadcast('notification', parseCollection(data));
    } else if (['SUCCESSFUL_DISBURSEMENT', 'FAILED_DISBURSEMENT', 'REVERSED_DISBURSEMENT'].includes(eventType)) {
      broadcast('notification', parseDisbursement(eventType, data));
    } else {
      console.log(`ℹ️  Ignored non-collection/disbursement event: ${eventType}`);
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
  const source = Array.isArray(data.paymentSourceInformation)
    ? data.paymentSourceInformation[0]
    : data.paymentSourceInformation || {};

  const dest = data.destinationAccountInformation || {};

  return {
    type:             'collection',
    eventType:        'SUCCESSFUL_TRANSACTION',
    status:           data.paymentStatus       || 'PAID',

    /* Amounts */
    amount:           data.amountPaid          || 0,
    totalPayable:     data.totalPayable        || 0,
    settlementAmount: data.settlementAmount    || 0,
    currency:         data.currency            || 'NGN',

    /* References */
    txReference:      data.transactionReference || '—',
    payReference:     data.paymentReference     || '—',
    productRef:       data.product?.reference   || '—',
    productType:      data.product?.type        || '—',

    /* Customer */
    customerName:     data.customer?.name       || '—',
    customerEmail:    data.customer?.email      || '—',

    /* Payment source (who sent the money) */
    senderName:       source.accountName        || '—',
    senderAccount:    source.accountNumber      || '—',
    senderBankCode:   source.bankCode           || '—',
    sessionId:        source.sessionId          || '—',

    /* Destination (your reserved account) */
    destAccount:      dest.accountNumber        || '—',
    destBank:         dest.bankName             || '—',
    destBankCode:     dest.bankCode             || '—',

    /* Meta */
    paymentMethod:    data.paymentMethod        || '—',
    description:      data.paymentDescription   || '—',
    paidOn:           data.paidOn               || new Date().toISOString(),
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
  const STATUS_MAP = {
    SUCCESSFUL_DISBURSEMENT: 'SUCCESS',
    FAILED_DISBURSEMENT:     'FAILED',
    REVERSED_DISBURSEMENT:   'REVERSED',
  };

  return {
    type:        'disbursement',
    eventType,
    status:      STATUS_MAP[eventType] || data.status || '—',

    /* Amounts */
    amount:      data.amount    || 0,
    fee:         data.fee       || 0,
    currency:    data.currency  || 'NGN',

    /* References */
    reference:   data.reference              || data.transactionReference || '—',
    txReference: data.transactionReference   || '—',
    sessionId:   data.sessionId              || '—',

    /* Destination (beneficiary) */
    beneficiary: data.destinationAccountName   || '—',
    destAccount: data.destinationAccountNumber || '—',
    destBank:    data.destinationBankName      || '—',
    destBankCode:data.destinationBankCode      || '—',

    /* Meta */
    narration:   data.narration              || '—',
    reason:      data.transactionDescription || '—',  /* populated on FAILED */
    createdOn:   data.createdOn              || '—',
    completedOn: data.completedOn            || new Date().toISOString(),
  };
}

/* ============================================================
   TEST ENDPOINT
   Simulate a real Monnify webhook without needing ngrok.
   POST /api/webhook/test  { "eventType": "SUCCESSFUL_TRANSACTION" }
   ============================================================ */
app.post('/api/webhook/test', (req, res) => {
  const { eventType = 'SUCCESSFUL_TRANSACTION' } = req.body;

  const MOCKS = {

    /* ── Collection: customer pays into reserved account ── */
    SUCCESSFUL_TRANSACTION: {
      eventType: 'SUCCESSFUL_TRANSACTION',
      eventData: {
        product:              { reference: 'ACCT_REF_001', type: 'RESERVED_ACCOUNT' },
        transactionReference: `MNFY|04|${Date.now()}|000001`,
        paymentReference:     `MNFY|04|${Date.now()}|000001`,
        paidOn:               new Date().toISOString(),
        paymentDescription:   'Payment for wallet top-up',
        amountPaid:           10000,
        totalPayable:         10000,
        settlementAmount:     9980,
        paymentMethod:        'ACCOUNT_TRANSFER',
        currency:             'NGN',
        paymentStatus:        'PAID',
        destinationAccountInformation: {
          bankCode:      '50515',
          bankName:      'Moniepoint MFB',
          accountNumber: '6254727989',
        },
        paymentSourceInformation: [{
          bankCode:      '044',
          amountPaid:    10000,
          accountName:   'John Doe',
          accountNumber: '0123456789',
          sessionId:     `SSN_${Date.now()}`,
        }],
        customer:    { name: 'John Doe', email: 'john@example.com' },
        metaData:    {},
        cardDetails: {},
      },
    },

    /* ── Disbursement: transfer completed successfully ── */
    SUCCESSFUL_DISBURSEMENT: {
      eventType: 'SUCCESSFUL_DISBURSEMENT',
      eventData: {
        amount:                    5000,
        transactionReference:      `MFDS|${Date.now()}`,
        fee:                       10,
        transactionDescription:    'Approved or completed successfully',
        destinationAccountNumber:  '0068687503',
        sessionId:                 `SSN_${Date.now()}`,
        createdOn:                 new Date().toISOString(),
        destinationAccountName:    'Jane Doe',
        reference:                 `TXN_OK_${Date.now()}`,
        destinationBankCode:       '058',
        completedOn:               new Date().toISOString(),
        narration:                 'Payment for services',
        currency:                  'NGN',
        destinationBankName:       'GTBank',
        status:                    'SUCCESS',
      },
    },

    /* ── Disbursement: transfer failed ── */
    FAILED_DISBURSEMENT: {
      eventType: 'FAILED_DISBURSEMENT',
      eventData: {
        amount:                    17100,
        transactionReference:      `MFDS_FAIL_${Date.now()}`,
        fee:                       10,
        transactionDescription:    'You do not have sufficient balance to process this request.',
        destinationAccountNumber:  '8088524531',
        sessionId:                 '',
        createdOn:                 new Date().toISOString(),
        destinationAccountName:    'Test Beneficiary',
        reference:                 `TXN_FAIL_${Date.now()}`,
        destinationBankCode:       '305',
        completedOn:               new Date().toISOString(),
        narration:                 'Test failed transfer',
        currency:                  'NGN',
        destinationBankName:       'OPay',
        status:                    'FAILED',
      },
    },

    /* ── Disbursement: transfer reversed ── */
    REVERSED_DISBURSEMENT: {
      eventType: 'REVERSED_DISBURSEMENT',
      eventData: {
        transactionReference:      `MFDS_REV_${Date.now()}`,
        reference:                 `TXN_REV_${Date.now()}`,
        narration:                 'Fund Transfer',
        currency:                  'NGN',
        amount:                    8500,
        status:                    'REVERSED',
        fee:                       10,
        destinationAccountNumber:  '8088523251',
        destinationAccountName:    'Reversed Beneficiary',
        destinationBankCode:       '305',
        destinationBankName:       'OPay',
        sessionId:                 `SSN_${Date.now()}`,
        createdOn:                 new Date().toISOString(),
        completedOn:               new Date().toISOString(),
      },
    },
  };

  const mock = MOCKS[eventType];
  if (!mock) {
    return res.status(400).json({ error: `Unknown eventType: ${eventType}. Supported: ${Object.keys(MOCKS).join(', ')}` });
  }

  let notification;
  if (eventType === 'SUCCESSFUL_TRANSACTION') {
    notification = parseCollection(mock.eventData);
  } else {
    notification = parseDisbursement(mock.eventType, mock.eventData);
  }

  broadcast('notification', notification);
  res.json({ message: `Test sent: ${eventType}`, notification });
});

/* ============================================================
   API PROXY ROUTES
   ============================================================ */

/* ── Auth ── */
app.post('/api/auth', async (req, res) => {
  try {
    const { apiKey, secret } = req.body;
    const credentials = Buffer.from(`${apiKey}:${secret}`).toString('base64');
    const r = await fetch(`${BASE_URL}/api/v1/auth/login`, {
      method:  'POST',
      headers: { Authorization: `Basic ${credentials}`, 'Content-Type': 'application/json' },
      body:    '{}',
    });
    res.json(await r.json());
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* ── Reserve Account ── */
app.post('/api/reserve-account', async (req, res) => {
  try {
    const { token, ...payload } = req.body;
    const r = await fetch(`${BASE_URL}/api/v2/bank-transfer/reserved-accounts`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body:    JSON.stringify(payload),
    });
    res.json(await r.json());
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* ── Single Disbursement ── */
app.post('/api/disburse', async (req, res) => {
  try {
    const { token, ...payload } = req.body;
    const r = await fetch(`${BASE_URL}/api/v2/disbursements/single`, {
      method:  'POST',
      headers: {
        'Content-Type':    'application/json',
        Authorization:     `Bearer ${token}`,
        'Idempotency-Key': payload.reference,
      },
      body: JSON.stringify(payload),
    });
    res.json(await r.json());
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* ============================================================
   START
   ============================================================ */
app.listen(PORT, "0.0.0.0", () => {
  console.log(`\n✅  MoniWallet running →  http://localhost:${PORT}`);
  console.log(`\n🔔  Webhook URLs (register in Monnify Dashboard → Settings → Webhooks):`);
  console.log(`    Transaction Completion : POST /api/webhook/collection`);
  console.log(`    Disbursement           : POST /api/webhook/disbursement`);
  console.log(`    Combined (either)      : POST /api/webhook/monnify`);
  console.log(`\n🧪  Test locally:`);
  console.log(`    curl -X POST http://localhost:${PORT}/api/webhook/test -H 'Content-Type: application/json' -d '{"eventType":"SUCCESSFUL_TRANSACTION"}'`);
  console.log(`    curl -X POST http://localhost:${PORT}/api/webhook/test -H 'Content-Type: application/json' -d '{"eventType":"SUCCESSFUL_DISBURSEMENT"}'`);
  console.log(`    curl -X POST http://localhost:${PORT}/api/webhook/test -H 'Content-Type: application/json' -d '{"eventType":"FAILED_DISBURSEMENT"}'`);
  console.log(`    curl -X POST http://localhost:${PORT}/api/webhook/test -H 'Content-Type: application/json' -d '{"eventType":"REVERSED_DISBURSEMENT"}'`);
  console.log(`\n📡  Expose publicly:  npx ngrok http ${PORT}\n`);
});