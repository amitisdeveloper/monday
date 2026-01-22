import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { UserRepository } from '../interfaces/UserRepository.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, '../../../db/users.json')

export class JsonUserRepository extends UserRepository {
  constructor() {
    super()
    try {
      const data = fs.readFileSync(DB_PATH, 'utf-8')
      this.data = JSON.parse(data)
    } catch (error) {
      console.error('Error reading users:', error.message)
      this.data = []
    }
  }

  async findByUsername(username) {
    return this.data.find(u => u.username === username) || null
  }

  async findByEmail(email) {
    return this.data.find(u => u.email === email) || null
  }
}
