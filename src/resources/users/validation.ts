import { z } from 'zod'

// Shared rule: trimmed, lowercased, valid email address
const email = z
  .string({ required_error: 'email is required', invalid_type_error: 'email must be a string' })
  .trim()
  .toLowerCase()
  .email('email must be a valid email address')

// Letters from any language (ç, ğ, ı, ö, ş, ü ...), single spaces, hyphens and apostrophes between them
const personName = (field: string) =>
  z
    .string({ required_error: `${field} is required`, invalid_type_error: `${field} must be a string` })
    .trim()
    .min(2, `${field} must be at least 2 characters`)
    .max(50, `${field} must be at most 50 characters`)
    .regex(/^\p{L}+(?:[ '-]\p{L}+)*$/u, `${field} may only contain letters, spaces, hyphens and apostrophes`)

// POST /v1/users
export const createUserV1Schema = z.object({
  username: z
    .string({ required_error: 'username is required', invalid_type_error: 'username must be a string' })
    .trim()
    .min(3, 'username must be at least 3 characters')
    .max(30, 'username must be at most 30 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'username may only contain letters, numbers and underscores'),
  email,
})

// POST /v2/users
export const createUserV2Schema = z.object({
  name: personName('name'),
  surname: personName('surname'),
  email,
})

// TypeScript types generated from the schemas (used in the controller in step 4)
export type CreateUserV1Input = z.infer<typeof createUserV1Schema>
export type CreateUserV2Input = z.infer<typeof createUserV2Schema>
