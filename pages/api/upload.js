import { getServerSession } from 'next-auth/next'
import formidable from 'formidable'
import fs from 'fs'
import path from 'path'
import { authOptions } from './auth/[...nextauth]'
import { prisma } from '../../lib/db'
import { parsePDF } from '../../lib/pdfParser'

export const config = {
  api: {
    bodyParser: false,
  },
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const session = await getServerSession(req, res, authOptions)
  if (!session?.user?.id) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  const uploadDir = path.join(process.cwd(), 'tmp', 'uploads')
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true })
  }

  const form = formidable({
    uploadDir,
    keepExtensions: true,
    maxFileSize: 5 * 1024 * 1024, // 5 MB
    filter: ({ mimetype }) => {
      return mimetype === 'application/pdf'
    },
  })

  try {
    const [fields, files] = await new Promise((resolve, reject) => {
      form.parse(req, (err, fields, files) => {
        if (err) return reject(err)
        resolve([fields, files])
      })
    })
    const file = files.resume

    if (!file) {
      return res.status(400).json({ error: 'No PDF file uploaded' })
    }

    const extractedText = await parsePDF(file.filepath)

    fs.unlinkSync(file.filepath)

    if (!extractedText.trim()) {
      return res.status(400).json({ error: 'Could not extract text from PDF. It may be scanned or image-based.' })
    }

    const upload = await prisma.resumeUpload.create({
      data: {
        userId: session.user.id,
        originalFilename: file.originalFilename || 'resume.pdf',
        extractedText,
      },
    })

    return res.status(200).json({ uploadId: upload.id })
  } catch (err) {
    console.error('Upload error:', err)
    return res.status(500).json({ error: err.message || 'Failed to process upload' })
  }
}
