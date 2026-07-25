import { getServerSession } from 'next-auth/next'
import { authOptions } from '../auth/[...nextauth]'
import { prisma } from '../../../lib/db'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const session = await getServerSession(req, res, authOptions)
  if (!session?.user?.id) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  const { id } = req.query
  if (!id) {
    return res.status(400).json({ error: 'Feedback id is required' })
  }

  try {
    const upload = await prisma.resumeUpload.findFirst({
      where: {
        id,
        userId: session.user.id,
      },
      include: {
        feedback: {
          orderBy: { createdAt: 'asc' },
        },
      },
    })

    if (!upload) {
      return res.status(404).json({ error: 'Feedback not found' })
    }

    return res.status(200).json({
      id: upload.id,
      originalFilename: upload.originalFilename,
      score: upload.score,
      createdAt: upload.createdAt,
      feedback: upload.feedback,
    })
  } catch (err) {
    console.error('Fetch feedback error:', err)
    return res.status(500).json({ error: err.message || 'Failed to fetch feedback' })
  }
}
