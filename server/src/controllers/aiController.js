import Anthropic from '@anthropic-ai/sdk'

const SYSTEM_PROMPT = `Tu es un coach sportif d'élite, direct et motivant. \
En 3 phrases maximum, donne un message de feu adapté \
au sport, à l'humeur et à l'objectif fournis. \
Termine par une citation d'un grand champion de ce sport.`

export async function generateCoach(req, res) {
  const { sport, mood, goal } = req.body

  if (!sport || mood == null || !goal?.trim()) {
    return res.status(400).json({ error: 'sport, mood et goal sont requis' })
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(503).json({ error: 'Clé API Anthropic non configurée (ANTHROPIC_API_KEY)' })
  }

  // Server-Sent Events
  res.setHeader('Content-Type',  'text/event-stream; charset=utf-8')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection',    'keep-alive')
  res.setHeader('X-Accel-Buffering', 'no')  // désactive le buffer nginx
  res.flushHeaders()

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

  try {
    const stream = client.messages.stream({
      model:      'claude-haiku-4-5-20251001',
      max_tokens: 350,
      system:     SYSTEM_PROMPT,
      messages: [{
        role:    'user',
        content: `Sport : ${sport}\nHumeur : ${mood}/10\nObjectif du jour : ${goal}`,
      }],
    })

    for await (const event of stream) {
      if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
        res.write(`data: ${JSON.stringify({ text: event.delta.text })}\n\n`)
      }
    }

    res.write('data: [DONE]\n\n')
  } catch (err) {
    res.write(`data: ${JSON.stringify({ error: err.message })}\n\n`)
  } finally {
    res.end()
  }
}
