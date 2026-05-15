import { Router } from 'express'
import { generateCoach } from '../controllers/aiController.js'

const router = Router()

router.post('/coach', generateCoach)

export default router
