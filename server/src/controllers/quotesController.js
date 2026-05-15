import { db, mapRows } from '../database/db.js'

export async function getAllQuotes(req, res) {
  try {
    const { category, sport, search, limit = '20', page = '1' } = req.query

    const pageNum  = Math.max(1, parseInt(page, 10))
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10)))
    const offset   = (pageNum - 1) * limitNum

    const conditions = ['1=1']
    const args = []

    if (category) { conditions.push('category = ?'); args.push(category) }
    if (sport)    { conditions.push('sport = ?');    args.push(sport) }
    if (search)   {
      conditions.push('(text LIKE ? OR author LIKE ?)')
      args.push(`%${search}%`, `%${search}%`)
    }

    const where = conditions.join(' AND ')

    const countRes = await db.execute({
      sql:  `SELECT COUNT(*) as total FROM quotes WHERE ${where}`,
      args,
    })
    const total = Number(countRes.rows[0][0])

    const dataRes = await db.execute({
      sql:  `SELECT * FROM quotes WHERE ${where} ORDER BY id LIMIT ? OFFSET ?`,
      args: [...args, limitNum, offset],
    })

    res.json({
      data:       mapRows(dataRes),
      total,
      page:       pageNum,
      totalPages: Math.ceil(total / limitNum),
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export async function getRandomQuote(_req, res) {
  try {
    const result = await db.execute('SELECT * FROM quotes ORDER BY RANDOM() LIMIT 1')
    if (result.rows.length === 0) return res.status(404).json({ error: 'No quotes found' })
    res.json(mapRows(result)[0])
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export async function getQuoteById(req, res) {
  try {
    const { id } = req.params
    const result = await db.execute({ sql: 'SELECT * FROM quotes WHERE id = ?', args: [id] })
    if (result.rows.length === 0) return res.status(404).json({ error: 'Quote not found' })
    res.json(mapRows(result)[0])
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export async function likeQuote(req, res) {
  try {
    const { id } = req.params
    const check = await db.execute({ sql: 'SELECT id FROM quotes WHERE id = ?', args: [id] })
    if (check.rows.length === 0) return res.status(404).json({ error: 'Quote not found' })

    await db.execute({ sql: 'UPDATE quotes SET likes = likes + 1 WHERE id = ?', args: [id] })

    const updated = await db.execute({ sql: 'SELECT * FROM quotes WHERE id = ?', args: [id] })
    res.json(mapRows(updated)[0])
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
