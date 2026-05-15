import { db, mapRows } from '../database/db.js'

export async function getUserFavorites(req, res) {
  try {
    const result = await db.execute({
      sql: `SELECT q.*, f.created_at AS saved_at
            FROM   favorites f
            JOIN   quotes    q ON q.id = f.quote_id
            WHERE  f.user_id = ?
            ORDER  BY f.created_at DESC`,
      args: [req.user.id],
    })
    res.json(mapRows(result))
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export async function addFavorite(req, res) {
  try {
    const { quoteId } = req.body
    if (!quoteId) return res.status(400).json({ error: 'quoteId requis' })

    const quoteCheck = await db.execute({ sql: 'SELECT id FROM quotes WHERE id = ?', args: [quoteId] })
    if (quoteCheck.rows.length === 0) return res.status(404).json({ error: 'Citation introuvable' })

    try {
      await db.execute({
        sql:  'INSERT INTO favorites (user_id, quote_id) VALUES (?, ?)',
        args: [req.user.id, quoteId],
      })
    } catch (e) {
      if (e.message.includes('UNIQUE')) return res.status(409).json({ error: 'Déjà dans les favoris' })
      throw e
    }

    res.status(201).json({ message: 'Ajouté aux favoris', quoteId: Number(quoteId) })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export async function removeFavorite(req, res) {
  try {
    const { quoteId } = req.params
    const result = await db.execute({
      sql:  'DELETE FROM favorites WHERE user_id = ? AND quote_id = ?',
      args: [req.user.id, quoteId],
    })

    if (result.rowsAffected === 0) return res.status(404).json({ error: 'Favori introuvable' })

    res.json({ message: 'Retiré des favoris', quoteId: Number(quoteId) })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
