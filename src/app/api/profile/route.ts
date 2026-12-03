import { NextResponse } from 'next/server'
import { getOwner, getProjectCount } from '@/lib/page-data'

export async function GET() {
  const owner = await getOwner().catch(() => null)
  if (!owner) return NextResponse.json(null)

  // Counted the same way the Projects page lists them, so the two always agree.
  const project_count = await getProjectCount(owner.id).catch(() => null)

  // Only these fields leave the server.
  const { name, headline, profile_image_url, use_image_on_landing } = owner
  return NextResponse.json({ name, headline, profile_image_url, use_image_on_landing, project_count })
}
