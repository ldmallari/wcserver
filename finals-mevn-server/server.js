import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const envPath = path.join(__dirname, '.env')
console.log('ENV path:', envPath, 'exists:', fs.existsSync(envPath))
dotenv.config({ path: envPath, override: true })
if (!process.env.MONGO_URI) {
  dotenv.config({ path: envPath, override: true, encoding: 'utf8' })
}

const app = express()
app.use(cors())
app.use(express.json())

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/finals_mevn'
console.log('Has MONGO_URI:', Boolean(process.env.MONGO_URI))
console.log('MongoDB target:', mongoUri && mongoUri.startsWith('mongodb+srv://') ? 'Atlas (mongodb+srv)' : mongoUri)

mongoose.connect(mongoUri).then(() => {
  console.log('MongoDB connected')
}).catch((err) => {
  console.error('MongoDB connection error:', err)
})

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: false },
  course: { type: String, required: false }
}, { timestamps: true })

const Student = mongoose.model('Student', studentSchema)

app.get('/student', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 })
    res.json(students)
  } catch (err) {
    console.error('GET /student error:', err)
    res.status(500).json({ message: 'Failed to list students', error: err.message })
  }
})

app.post('/student/add', async (req, res) => {
  try {
    console.log('POST /student/add body:', req.body)
    const created = await Student.create(req.body)
    res.status(201).json(created)
  } catch (e) {
    console.error('POST /student/add error:', e)
    res.status(400).json({ message: e.message })
  }
})

app.get('/student/edit/:id', async (req, res) => {
  try {
    const doc = await Student.findById(req.params.id)
    if (!doc) return res.status(404).json({ message: 'Not found' })
    res.json(doc)
  } catch (e) {
    console.error('GET /student/edit/:id error:', e)
    res.status(400).json({ message: e.message })
  }
})

app.post('/student/update/:id', async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    if (!updated) return res.status(404).json({ message: 'Not found' })
    res.json(updated)
  } catch (e) {
    console.error('POST /student/update/:id error:', e)
    res.status(400).json({ message: e.message })
  }
})

app.delete('/student/delete/:id', async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id)
    if (!deleted) return res.status(404).json({ message: 'Not found' })
    res.json({ ok: true })
  } catch (e) {
    console.error('DELETE /student/delete/:id error:', e)
    res.status(400).json({ message: e.message })
  }
})

const port = process.env.PORT || 4000
app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`)
})


