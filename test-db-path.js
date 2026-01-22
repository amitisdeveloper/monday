import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs/promises'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const backendDir = path.join(__dirname, 'backend')
const dbDir = path.join(backendDir, 'db')
const complaintsPath = path.join(dbDir, 'complaints.json')

console.log('__dirname:', __dirname)
console.log('backendDir:', backendDir)
console.log('dbDir:', dbDir)
console.log('complaintsPath:', complaintsPath)

try {
  const data = await fs.readFile(complaintsPath, 'utf-8')
  const parsed = JSON.parse(data)
  console.log('File exists and contains', parsed.length, 'complaints')
} catch (error) {
  console.error('Error reading file:', error.message)
}
