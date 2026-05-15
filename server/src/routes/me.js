import { Router } from 'express'
import { authenticate } from '../middleware/authenticate.js'
import {
  getUserFavorites,
  addFavorite,
  removeFavorite,
} from '../controllers/favoritesController.js'

const router = Router()

router.use(authenticate)

router.get('/favorites',              getUserFavorites)
router.post('/favorites',             addFavorite)
router.delete('/favorites/:quoteId',  removeFavorite)

export default router
