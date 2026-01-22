import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs/promises'

const repoDir = 'd:\\reactapps\\monday\\backend\\src\\repositories\\json\\JsonComplaintRepository.js'
const __dirname = path.dirname(repoDir)
const DB_PATH = path.join(__dirname, '../../db/complaints.json')

console.log('Simulated __dirname from JsonComplaintRepository.js:', __dirname)
console.log('Calculated DB_PATH:', DB_PATH)

try {
  const data = await fs.readFile(DB_PATH, 'utf-8')
  const parsed = JSON.parse(data)
  console.log('File exists and contains', parsed.length, 'complaints')
} catch (error) {
  console.error('Error reading file:', error.message)
}
