import express from 'express'
import { AuthController } from '../controllers/authController.js'

export function createAuthRoutes(userRepository) {
  const router = express.Router()
  const controller = new AuthController(userRepository)

  router.post('/login', (req, res) => controller.login(req, res))

  return router
}
