import { createHash } from 'node:crypto'
import { createServiceClient } from '@/lib/supabase/service'

const memory = new Map<string, { hits: number; resets: number }>()

// True while `key` has been used no more than `max` times in the window. The count is kept in the
// database (supabase/lock-down.sql). Until that is set up, or if it cannot be reached, each running
// copy of the server counts on its own, which still stops a simple flood.
export async function withinLimit(key: string, max: number, windowSeconds: number): Promise<boolean> {
  const { data, error } = await createServiceClient()
    .rpc('take_rate_slot', { p_key: key, p_max: max, p_window: windowSeconds })
  if (!error && typeof data === 'boolean') return data

  const now = Date.now()
  const slot = memory.get(key)
  if (!slot || slot.resets < now) {
    if (memory.size > 5000) memory.clear()
    memory.set(key, { hits: 1, resets: now + windowSeconds * 1000 })
    return true
  }
  slot.hits += 1
  return slot.hits <= max
}

// Who is asking, scrambled so that no address is stored. Vercel sets these headers itself.
export function visitorKey(request: Request): string {
  const address = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  return createHash('sha256').update(address).digest('hex').slice(0, 24)
}
