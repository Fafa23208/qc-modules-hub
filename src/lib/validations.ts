import { z } from 'zod'

// Auth validations
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  displayName: z.string().min(2, 'Display name must be at least 2 characters').optional(),
})

// Module validations
export const moduleSchema = z.object({
  name: z.string().min(2, 'Module name must be at least 2 characters').max(100),
  kind: z.enum(['BACKEND', 'ANALYSER']),
  shortDesc: z.string().max(200, 'Description must be less than 200 characters').optional(),
  license: z.string().default('MIT'),
  tags: z.array(z.string()).default([]),
  language: z.string().optional(),
  supportedEngines: z.array(z.string()).default([]),
  minQcVersion: z.string().regex(/^\d+\.\d+\.\d+$/, 'Invalid semantic version').optional(),
})

export const moduleVersionSchema = z.object({
  version: z.string().regex(/^\d+\.\d+\.\d+(-[a-zA-Z0-9.-]+)?$/, 'Invalid semantic version'),
  changelogMd: z.string().optional(),
})

// Module TOML validation
export const moduleTomlSchema = z.object({
  name: z.string().min(1, 'Module name is required'),
  kind: z.enum(['backend', 'analyser'], {
    errorMap: () => ({ message: 'Kind must be either "backend" or "analyser"' })
  }),
  version: z.string().regex(/^\d+\.\d+\.\d+(-[a-zA-Z0-9.-]+)?$/, 'Invalid semantic version'),
  license: z.string().default('MIT'),
  language: z.string().optional(),
  supported_engines: z.array(z.string()).optional().default([]),
  min_qc_version: z.string().regex(/^\d+\.\d+\.\d+$/, 'Invalid QC version format').optional(),
  
  entrypoint: z.object({
    file: z.string().min(1, 'Entrypoint file is required'),
    class: z.string().optional(),
    function: z.string().optional(),
  }),
  
  meta: z.object({
    author: z.string().optional(),
    homepage: z.string().url().optional(),
    description: z.string().optional(),
  }).optional(),
  
  dependencies: z.record(z.string()).optional(),
  
  tests: z.object({
    command: z.string().optional(),
  }).optional(),
})

// File upload validations
export const fileUploadSchema = z.object({
  file: z.any().refine((file) => file instanceof File, 'File is required'),
  moduleData: moduleSchema,
  versionData: moduleVersionSchema,
})

// Contact form validation
export const contactSchema = z.object({
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters').max(200),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
})

// Admin validations
export const userUpdateSchema = z.object({
  displayName: z.string().min(2).optional(),
  role: z.enum(['ADMIN', 'MAINTAINER', 'CONTRIBUTOR', 'VIEWER']).optional(),
  banned: z.boolean().optional(),
})

export const releaseSchema = z.object({
  version: z.string().regex(/^\d+\.\d+\.\d+(-[a-zA-Z0-9.-]+)?$/, 'Invalid semantic version'),
  date: z.string().or(z.date()),
  changelogMd: z.string().optional(),
  artifacts: z.array(z.object({
    name: z.string(),
    url: z.string().url(),
    sha256: z.string().length(64, 'Invalid SHA256 hash'),
    size: z.number().positive(),
  })),
  channel: z.enum(['STABLE', 'PRE']).default('STABLE'),
})

// Query parameter validations
export const moduleListQuerySchema = z.object({
  kind: z.enum(['backend', 'analyser']).optional(),
  query: z.string().optional(),
  tags: z.string().optional(), // comma-separated
  engine: z.string().optional(),
  language: z.string().optional(),
  sort: z.enum(['downloads', 'rating', 'updated', 'name']).default('downloads'),
  order: z.enum(['asc', 'desc']).default('desc'),
  page: z.coerce.number().min(1).default(1),
  pageSize: z.coerce.number().min(1).max(100).default(20),
})

export const releaseListQuerySchema = z.object({
  channel: z.enum(['stable', 'pre', 'all']).default('all'),
  page: z.coerce.number().min(1).default(1),
  pageSize: z.coerce.number().min(1).max(50).default(10),
})

// Type exports
export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type ModuleInput = z.infer<typeof moduleSchema>
export type ModuleVersionInput = z.infer<typeof moduleVersionSchema>
export type ModuleTomlInput = z.infer<typeof moduleTomlSchema>
export type ContactInput = z.infer<typeof contactSchema>
export type UserUpdateInput = z.infer<typeof userUpdateSchema>
export type ReleaseInput = z.infer<typeof releaseSchema>
export type ModuleListQuery = z.infer<typeof moduleListQuerySchema>
export type ReleaseListQuery = z.infer<typeof releaseListQuerySchema>
