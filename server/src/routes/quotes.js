import { Router } from 'express'
import {
  getAllQuotes,
  getRandomQuote,
  getQuoteById,
  likeQuote,
} from '../controllers/quotesController.js'

const router = Router()

router.get('/',          getAllQuotes)
router.get('/random',    getRandomQuote)   // must be before /:id
router.get('/:id',       getQuoteById)
router.post('/:id/like', likeQuote)

export default router
