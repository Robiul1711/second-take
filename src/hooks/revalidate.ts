import { revalidatePath } from 'next/cache'
import type { PayloadRequest } from 'payload'

export function revalidate(paths: string[], req: PayloadRequest, type?: 'layout' | 'page') {
  if (req.context?.disableRevalidate) return
  for (const path of new Set(paths)) {
    try {
      revalidatePath(path, type)
      req.payload.logger.info(`Revalidated ${path}`)
    } catch {
      // revalidatePath throws outside a Next.js request (e.g. in scripts)
    }
  }
}
