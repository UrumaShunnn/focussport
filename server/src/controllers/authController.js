import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { db, mapRows } from '../database/db.js'

function signToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )
}

export async function register(req, res) {
  try {
    const { email, password } = req.body

    if (!email || !password)       return res.status(400).json({ error: 'Email et mot de passe requis' })
    if (password.length < 8)       return res.status(400).json({ error: 'Mot de passe : 8 caractères minimum' })
    if (!/\S+@\S+\.\S+/.test(email)) return res.status(400).json({ error: 'Email invalide' })

    const existing = await db.execute({ sql: 'SELECT id FROM users WHERE email = ?', args: [email] })
    if (existing.rows.length > 0)  return res.status(409).json({ error: 'Cet email est déjà utilisé' })

    const password_hash = await bcrypt.hash(password, 12)

    await db.execute({
      sql:  'INSERT INTO users (email, password_hash) VALUES (?, ?)',
      args: [email, password_hash],
    })

    const result = await db.execute({ sql: 'SELECT id, email, created_at FROM users WHERE email = ?', args: [email] })
    const user   = mapRows(result)[0]
    const token  = signToken(user)

    res.status(201).json({ token, user: { id: user.id, email: user.email } })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body

    if (!email || !password) return res.status(400).json({ error: 'Email et mot de passe requis' })

    const result = await db.execute({ sql: 'SELECT * FROM users WHERE email = ?', args: [email] })
    if (result.rows.length === 0)  return res.status(401).json({ error: 'Email ou mot de passe incorrect' })

    const user  = mapRows(result)[0]
    const valid = await bcrypt.compare(password, user.password_hash)
    if (!valid) return res.status(401).json({ error: 'Email ou mot de passe incorrect' })

    const token = signToken(user)

    res.json({ token, user: { id: user.id, email: user.email } })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
