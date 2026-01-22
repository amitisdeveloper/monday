export class AuthController {
  constructor(userRepository) {
    this.userRepository = userRepository
  }

  async login(req, res) {
    try {
      const { username, password } = req.body

      if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' })
      }

      const user = await this.userRepository.findByUsername(username)

      if (!user) {
        return res.status(401).json({ error: 'Invalid username or password' })
      }

      if (user.password !== password) {
        return res.status(401).json({ error: 'Invalid username or password' })
      }

      const { password: _, ...userWithoutPassword } = user
      res.json({ success: true, user: userWithoutPassword })
    } catch (error) {
      console.error('Error during login:', error)
      res.status(500).json({ error: 'Login failed' })
    }
  }
}
