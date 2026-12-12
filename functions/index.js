/**
 * Server-side Firebase Cloud Function proxy for Gemini API.
 * Keeps GEMINI_API_KEY strictly on the server (never exposed to browser code).
 * If GEMINI_API_KEY is absent or unavailable, the frontend automatically
 * uses deterministic local extraction and normalization engines.
 */
export async function hcxAiProxy(req, res) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      fallback: true,
      message: 'GEMINI_API_KEY not configured on server; using deterministic local engine.',
    });
  }

  try {
    const { mode, text, canonicalSkills } = req.body || {};
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Input text is required.' });
    }

    const systemPrompt =
      mode === 'project'
        ? `Extract structured project requirements from the plain-English brief. Return JSON with name, description, durationWeeks, priority, startWithinDays, roles (array of { title, headcount, minAvailability, requiredSkills: [{ name, minProficiency, required }] }). Use canonical skills where possible: ${(canonicalSkills || []).join(', ')}. Never fabricate unsupported requirements.`
        : `Extract verified skills from the work text. Return JSON array of { rawSkill, normalizedSkill, estimatedProficiency (Beginner|Intermediate|Advanced|Expert|null), evidenceSource, confidence (0-1), originalPhrase }. Only extract skills explicitly supported by the text. Map to canonical names: ${(canonicalSkills || []).join(', ')}.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: `${systemPrompt}\n\nINPUT:\n${text}` }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.1 },
        }),
      }
    );

    if (!response.ok) {
      return res.status(502).json({ fallback: true, error: 'Upstream Gemini API error' });
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    return res.status(200).json({ fallback: false, result: JSON.parse(rawText) });
  } catch (err) {
    return res.status(500).json({ fallback: true, error: err.message });
  }
}
