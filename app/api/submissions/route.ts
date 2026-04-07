import { randomUUID } from 'crypto'
import { NextResponse } from 'next/server'
import { catalogSubmissionSchema } from '@/lib/submission-schema'

export async function POST(request: Request) {
  try {
    const payload = await request.json()
    console.log('📝 New submission received:', { 
      artistName: payload.artistName, 
      country: payload.country,
      revenueRange: payload.monthlyRevenueRange 
    })

    const parsed = catalogSubmissionSchema.safeParse(payload)

    if (!parsed.success) {
      console.error('❌ Validation failed:', parsed.error.flatten())
      return NextResponse.json(
        {
          ok: false,
          message: 'Validation failed',
          errors: parsed.error.flatten(),
        },
        { status: 400 }
      )
    }

    const submissionId = `mxc_${randomUUID().slice(0, 8)}`
    const claimToken = randomUUID()
    const submissionTime = new Date().toISOString()

    // Log the successful submission
    console.log('✅ Submission processed successfully:', {
      submissionId,
      artistName: parsed.data.artistName,
      country: parsed.data.country,
      submissionTime,
    })

    // Here you would typically:
    // 1. Store the submission in a database
    // 2. Send confirmation email to the artist
    // 3. Notify your team about the new submission
    // 4. Queue background processing for YouTube/Drive analysis

    // Simulate some processing
    console.log('🔄 Processing catalog submission...', {
      youtubeLinksCount: parsed.data.youtubeLinks.length,
      hasDriveFolder: !!parsed.data.driveFolderUrl,
      revenueRange: parsed.data.monthlyRevenueRange,
      rightsOwnership: parsed.data.rightsOwnership,
    })

    const youtubeApiEnabled = Boolean(process.env.YOUTUBE_API_KEY)
    const driveIntegrationEnabled = Boolean(process.env.GOOGLE_DRIVE_CLIENT_ID)

    return NextResponse.json({
      ok: true,
      submissionId,
      status: 'received',
      submissionTime,
      claim: {
        claimToken,
        expiresInHours: 48,
      },
      integrations: {
        youtubeApiEnabled,
        driveIntegrationEnabled,
      },
      catalog: {
        artistName: parsed.data.artistName,
        revenueRange: parsed.data.monthlyRevenueRange,
        youtubeChannels: parsed.data.youtubeLinks.length,
      },
      nextSteps: [
        'Our acquisitions team will review your catalog profile within 24 hours.',
        'We will analyze your YouTube analytics and streaming data.',
        'You will receive an email with our initial valuation offer.',
        'If accepted, we will proceed with due diligence and legal documentation.',
      ],
    })
  } catch (error) {
    console.error('💥 Server error processing submission:', error)
    return NextResponse.json(
      {
        ok: false,
        message: 'Server error processing submission',
      },
      { status: 500 }
    )
  }
}
