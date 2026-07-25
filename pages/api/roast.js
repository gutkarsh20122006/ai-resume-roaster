import { getServerSession } from 'next-auth/next'
import { authOptions } from './auth/[...nextauth]'
import { prisma } from '../../lib/db'
import { roastResume } from '../../lib/claude'
import { getMockRoast } from '../../lib/mockRoast'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const session = await getServerSession(req, res, authOptions)
  if (!session?.user?.id) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  const { uploadId } = req.body
  if (!uploadId) {
    return res.status(400).json({ error: 'uploadId is required' })
  }

  try {
    const upload = await prisma.resumeUpload.findFirst({
      where: {
        id: uploadId,
        userId: session.user.id,
      },
    })

    if (!upload) {
      return res.status(404).json({ error: 'Upload not found' })
    }

    let result
    try {
      result = await roastResume(upload.extractedText)
    } catch (err) {
      if (process.env.MOCK_ROAST_FALLBACK === 'true') {
        console.warn('Claude roast failed, using mock fallback:', err.message)
        result = getMockRoast()
      } else {
        throw err
      }
    }

    const { score, feedback } = result

    await prisma.$transaction(async (tx) => {
      await tx.resumeUpload.update({
        where: { id: upload.id },
        data: { score },
      })

      await tx.feedback.createMany({
        data: feedback.map((item) => ({
          resumeUploadId: upload.id,
          category: item.category,
          title: item.title,
          body: item.body,
        })),
      })
    })

    const feedbackWithIds = await prisma.feedback.findMany({
      where: { resumeUploadId: upload.id },
      orderBy: { createdAt: 'asc' },
    })

    return res.status(200).json({
      feedbackId: upload.id,
      score,
      feedback: feedbackWithIds,
    })
  } catch (err) {
    console.error('Roast error:', err)
    return res.status(500).json({ error: err.message || 'Failed to generate feedback' })
  }
}
