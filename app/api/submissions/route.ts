import { randomUUID } from 'crypto'
import { NextResponse } from 'next/server'
import { catalogSubmissionSchema } from '@/lib/submission-schema'

const AIRTABLE_API_BASE_URL = 'https://api.airtable.com/v0'

function getAirtableConfig() {
  return {
    token: process.env.AIRTABLE_API_KEY ?? process.env.AIRTABLE_TOKEN,
    baseId: process.env.AIRTABLE_BASE_ID,
    tableName: process.env.AIRTABLE_TABLE_NAME,
  }
}

function getMissingAirtableVars() {
  const config = getAirtableConfig()
  const missing: string[] = []

  if (!config.token) missing.push('AIRTABLE_API_KEY (or AIRTABLE_TOKEN)')
  if (!config.baseId) missing.push('AIRTABLE_BASE_ID')
  if (!config.tableName) missing.push('AIRTABLE_TABLE_NAME')

  return missing
}

async function createAirtableLead(params: {
  submissionId: string
  claimToken: string
  submissionTime: string
  payload: ReturnType<typeof catalogSubmissionSchema.parse>
}) {
  const { submissionId, claimToken, submissionTime, payload } = params
  const config = getAirtableConfig()

  const response = await fetch(
    `${AIRTABLE_API_BASE_URL}/${config.baseId}/${encodeURIComponent(config.tableName ?? '')}`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        records: [
          {
            fields: {
              'Submission ID': submissionId,
              'Submission Time': submissionTime,
              'Claim Token': claimToken,
              'Artist Name': payload.artistName,
              Country: payload.country,
              'Preferred Language': payload.preferredLanguage,
              'Monthly Revenue Range': payload.monthlyRevenueRange,
              'Rights Ownership': payload.rightsOwnership,
              'YouTube Links': payload.youtubeLinks.join('\n'),
              'Spotify URL': payload.spotifyUrl || '',
              'Apple Music URL': payload.appleMusicUrl || '',
              'TikTok URL': payload.tiktokUrl || '',
              'Drive Folder URL': payload.driveFolderUrl || '',
              Notes: payload.notes || '',
              'Accepted Terms': payload.acceptsTerms ? 'yes' : 'no',
              'Wants Account': payload.wantsAccount ? 'yes' : 'no',
            },
          },
        ],
        typecast: true,
      }),
    }
  )

  if (!response.ok) {
    const airtableError = await response.text()
    throw new Error(`Airtable create record failed (${response.status}): ${airtableError}`)
  }

  return response.json()
}

export async function POST(request: Request) {
  try {
    const missingAirtableVars = getMissingAirtableVars()

    if (missingAirtableVars.length > 0) {
      console.error('❌ Airtable environment is not configured:', missingAirtableVars)
      return NextResponse.json(
        {
          ok: false,
          message: `Airtable is not configured. Missing: ${missingAirtableVars.join(', ')}`,
        },
        { status: 503 }
      )
    }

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

    await createAirtableLead({
      submissionId,
      claimToken,
      submissionTime,
      payload: parsed.data,
    })

    // Log the successful submission
    console.log('✅ Submission processed successfully:', {
      submissionId,
      artistName: parsed.data.artistName,
      country: parsed.data.country,
      submissionTime,
    })

    // Optional next steps:
    // 1. Send confirmation email to the artist
    // 2. Notify your team about the new submission
    // 3. Queue background processing for YouTube/Drive analysis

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
        airtableEnabled: true,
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
