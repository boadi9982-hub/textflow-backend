# TextFlow Backend

Simple Node.js backend for the TextFlow SMS app.

---

## Deploy to Railway (Step by Step)

### Step 1 — Upload to GitHub
1. Go to github.com → New repository → name it `textflow-backend`
2. Click **Add file** → **Upload files**
3. Upload ALL files in this folder
4. Click **Commit changes**

### Step 2 — Deploy on Railway
1. Go to railway.app → sign in with GitHub
2. Click **New Project** → **Deploy from GitHub repo**
3. Select `textflow-backend`
4. Wait for it to deploy (takes about 1 minute)

### Step 3 — Add your Twilio credentials
In Railway → your project → **Variables** tab, add:

```
TWILIO_ACCOUNT_SID    =  ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN     =  your_token_here
TWILIO_PHONE_NUMBER   =  +15550001234
```

Get these from: https://console.twilio.com

### Step 4 — Copy your Railway URL
In Railway → your project → **Settings** → **Domains**
Copy the URL e.g. `https://textflow-backend-production.up.railway.app`

### Step 5 — Paste in the app
Open your TextFlow app → **Settings** → paste the URL → **Save URL** → **Test Connection**

---

## API Endpoints

| Method | URL | What it does |
|--------|-----|--------------|
| GET  | /health | Check if server is running |
| POST | /api/sms/send | Send a single SMS |
| POST | /api/sms/bulk | Send SMS to many people |
