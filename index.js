require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const twilio  = require('twilio');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Your Twilio credentials from .env ──
const SID   = process.env.TWILIO_ACCOUNT_SID;
const TOKEN = process.env.TWILIO_AUTH_TOKEN;
const FROM  = process.env.TWILIO_PHONE_NUMBER;

const client = twilio(SID, TOKEN);

// ── Middleware ──
app.use(cors());
app.use(express.json());

// ── Health check ──
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    twilio: { configured: !!(SID && TOKEN && FROM) }
  });
});

// ── Send single SMS ──
app.post('/api/sms/send', async (req, res) => {
  const { to, message } = req.body;

  if (!to || !message) {
    return res.json({ success: false, error: 'Phone number and message are required.' });
  }

  try {
    const result = await client.messages.create({
      to:   to,
      from: FROM,
      body: message
    });

    res.json({ success: true, sid: result.sid, status: result.status });

  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});

// ── Send bulk SMS ──
app.post('/api/sms/bulk', async (req, res) => {
  const { recipients, message } = req.body;

  if (!recipients || !message) {
    return res.json({ success: false, error: 'Recipients and message are required.' });
  }

  const sent   = [];
  const failed = [];

  for (const r of recipients) {
    const phone = r.phone || r;
    const name  = r.name  || '';
    const body  = message.replace(/{name}/g, name || 'there');

    try {
      const result = await client.messages.create({ to: phone, from: FROM, body });
      sent.push({ name, phone, sid: result.sid });
    } catch (err) {
      failed.push({ name, phone, error: err.message });
    }

    // Small delay to avoid rate limits
    await new Promise(r => setTimeout(r, 200));
  }

  res.json({
    success: true,
    summary: { total: recipients.length, sent: sent.length, failed: failed.length },
    sent,
    failed
  });
});

// ── Start server ──
app.listen(PORT, () => {
  console.log(`✅ TextFlow backend running on port ${PORT}`);
  if (!SID || !TOKEN || !FROM) {
    console.warn('⚠️  Twilio credentials missing! Add them to your .env file or Railway variables.');
  }
});
