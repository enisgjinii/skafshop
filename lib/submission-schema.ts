import { z } from 'zod'

export const youtubeUrlSchema = z
  .string()
  .trim()
  .url('Must be a valid URL')
  .refine((url) => /youtube\.com|youtu\.be/i.test(url), 'Must be a YouTube URL')

export const optionalUrlSchema = z
  .string()
  .trim()
  .url('Must be a valid URL')
  .optional()
  .or(z.literal(''))

export const catalogSubmissionSchema = z.object({
  artistName: z.string().trim().min(2, 'Artist or company name is required'),
  country: z.string().trim().min(2, 'Country is required'),
  preferredLanguage: z.enum(['en', 'de', 'sq']),
  monthlyRevenueRange: z.enum(['0-1k', '1k-5k', '5k-20k', '20k+']),
  rightsOwnership: z.enum(['full', 'partial', 'admin-only']),
  youtubeLinks: z.array(youtubeUrlSchema).min(1, 'At least one YouTube link is required').max(5),
  spotifyUrl: optionalUrlSchema,
  appleMusicUrl: optionalUrlSchema,
  tiktokUrl: optionalUrlSchema,
  driveFolderUrl: z
    .string()
    .trim()
    .url('Must be a valid URL')
    .refine((url) => /drive\.google\.com/i.test(url), 'Must be a Google Drive URL')
    .optional()
    .or(z.literal('')),
  notes: z.string().trim().max(2500, 'Notes can be up to 2500 characters').optional().or(z.literal('')),
  acceptsTerms: z.boolean().refine((value) => value, 'You must accept the terms'),
  wantsAccount: z.boolean().optional().default(false),
})

export type CatalogSubmissionInput = z.infer<typeof catalogSubmissionSchema>
