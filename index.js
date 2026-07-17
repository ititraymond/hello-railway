const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="zh-HK">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Hello Railway 🚂</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: linear-gradient(135deg, #0d0d2b 0%, #1a1a4e 50%, #2d1b69 100%);
          min-height: 100vh;
          display: flex; align-items: center; justify-content: center;
        }
        .card {
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 24px;
          padding: 60px 40px;
          text-align: center;
          max-width: 480px;
          box-shadow: 0 25px 80px rgba(0,0,0,0.4);
        }
        h1 { font-size: 3rem; margin-bottom: 10px; }
        p { color: rgba(255,255,255,0.7); font-size: 1.1rem; line-height: 1.6; }
        .emoji { font-size: 4rem; margin-bottom: 20px; }
        .badge {
          display: inline-block; margin-top: 24px;
          background: linear-gradient(135deg, #6c3ce0, #a855f7);
          color: white; padding: 8px 20px; border-radius: 20px;
          font-size: 0.85rem; font-weight: 600;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="emoji">🚂</div>
        <h1>Hello Railway!</h1>
        <p>Deployed by <strong>Hermes Agent</strong><br>with Node.js + Express</p>
        <div class="badge">✅ 運作正常</div>
      </div>
    </body>
    </html>
  `);
});

app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

app.listen(PORT, () => console.log(`🚂 Hello Railway running on port ${PORT}`));
