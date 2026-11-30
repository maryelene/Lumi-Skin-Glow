export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL;
  const API_SECRET = process.env.API_SECRET || 'LUMI_GLOW_SECRET_2026';

  if (!APPS_SCRIPT_URL) {
    return res.status(503).json({
      ok: false,
      fallback: true,
      error: 'APPS_SCRIPT_URL not configured in Vercel yet.'
    });
  }

  try {
    if (req.method === 'GET') {
      const params = new URLSearchParams(req.query);
      if (params.get('action') === 'admin_orders') {
        params.set('secret', API_SECRET);
      }
      const response = await fetch(`${APPS_SCRIPT_URL}?${params.toString()}`, {
        method: 'GET',
        redirect: 'follow'
      });
      const data = await response.json();
      return res.status(200).json(data);
    }

    if (req.method === 'POST') {
      const payload = { ...req.body, secret: API_SECRET };
      const response = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
        redirect: 'follow'
      });
      const data = await response.json();
      return res.status(200).json(data);
    }

    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
}
