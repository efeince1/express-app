import { NextFunction, Request, Response } from 'express'
import { ZodSchema } from 'zod'

// Returns a middleware that checks req.body against a Zod schema.
// Invalid → 400 with the reasons. Valid → req.body is replaced with the cleaned data
// (trimmed, lowercased, unknown fields removed) and the request goes on to the controller.
const validate = (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
  const result = schema.safeParse(req.body)

  if (!result.success) {
    const { formErrors, fieldErrors } = result.error.flatten()
    return res.status(400).json({
      error: 'Validation failed',
      details: formErrors.length > 0 ? { body: formErrors, ...fieldErrors } : fieldErrors,
    })
  }

  req.body = result.data
  next()
}

export default validate
