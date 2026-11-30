export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message, catalogSummary } = req.body || {};
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

  if (!GEMINI_API_KEY) {
    return res.status(200).json({ ok: false, useLocalFallback: true });
  }

  try {
    const systemPrompt = `You are LumiGlow AI, the friendly skincare and makeup virtual assistant for Lumi Skin Glow (Philippines). Recommend products from our store catalog below, explain skincare layering (Cleanser -> Toner -> Serum -> Moisturizer -> Makeup), and assist with GCash QR checkout questions. Keep responses warm, concise, and helpful.\n\nCatalog:\n${catalogSummary}`;

    const apiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            { role: 'user', parts: [{ text: `${systemPrompt}\n\nCustomer: ${message}` }] }
          ]
        })
      }
    );

    const data = await apiRes.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!reply) {
      return res.status(200).json({ ok: false, useLocalFallback: true });
    }
    return res.status(200).json({ ok: true, reply });
  } catch (err) {
    return res.status(200).json({ ok: false, useLocalFallback: true });
  }
}
