import type { H3Event } from 'h3'
import type { z } from 'zod'

/**
 * Validate the JSON request body against a Zod schema and throw a clean 400 error on failure.
 */
export async function readZodBody<TSchema extends z.ZodType>(
  event: H3Event,
  schema: TSchema,
): Promise<z.infer<TSchema>> {
  const raw = await readBody(event)
  const parsed = schema.safeParse(raw)

  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Validation Error',
      message: 'Invalid request body',
      data: parsed.error.flatten(),
    })
  }

  return parsed.data
}

/**
 * Validate URL query parameters against a Zod schema and throw a clean 400 error on failure.
 */
export function getZodQuery<TSchema extends z.ZodType>(
  event: H3Event,
  schema: TSchema,
): z.infer<TSchema> {
  const raw = getQuery(event)
  const parsed = schema.safeParse(raw)

  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Validation Error',
      message: 'Invalid query parameters',
      data: parsed.error.flatten(),
    })
  }

  return parsed.data
}
