import { NextRequest, NextResponse } from 'next/server'
import { after } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { withinLimit, visitorKey } from '@/lib/rate-limit'
import { notifyOwnerOfMessage } from '@/lib/notify'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: NextRequest) {
  try {
    // A visitor may send a handful of messages an hour; this keeps your inbox and database safe from floods.
    if (!(await withinLimit(`contact:${visitorKey(request)}`, 5, 60 * 60))) {
      return NextResponse.json({ error: 'You have sent several messages already. Please try again later.' }, { status: 429 })
    }

    const { sender_name, sender_email, message, website } = await request.json()
    if (typeof website === 'string' && website.trim()) return NextResponse.json({ ok: true })

    if (typeof sender_name !== 'string' || !sender_name.trim()) return NextResponse.json({ error: 'Name is required.' }, { status: 400 })
    if (typeof sender_email !== 'string' || !sender_email.trim() || !EMAIL_RE.test(sender_email)) return NextResponse.json({ error: 'A valid email is required.' }, { status: 400 })
    if (typeof message !== 'string' || !message.trim()) return NextResponse.json({ error: 'Message is required.' }, { status: 400 })
    if (sender_name.length > 100) return NextResponse.json({ error: 'Name is too long (100 characters at most).' }, { status: 400 })
    if (sender_email.length > 254) return NextResponse.json({ error: 'That email address is too long.' }, { status: 400 })
    if (message.length > 5000) return NextResponse.json({ error: 'Message is too long (5000 characters at most).' }, { status: 400 })

    // Find the owner profile — no need to expose owner_id in the public request
    const { data: owner } = await supabase
      .from('owner_profiles')
      .select('id')
      .neq('name', '')
      .order('last_updated_at', { ascending: false })
      .limit(1)
      .single()

    if (!owner) return NextResponse.json({ error: 'Portfolio not configured.' }, { status: 404 })

    const { error } = await supabase.from('contact_messages').insert({
      owner_id: owner.id,
      sender_name: sender_name.trim(),
      sender_email: sender_email.trim().toLowerCase(),
      message: message.trim(),
    })

    if (error) throw error

    // After the visitor has their answer. Never blocks or breaks the sending of the message.
    after(() => notifyOwnerOfMessage({ name: sender_name.trim(), email: sender_email.trim().toLowerCase(), message: message.trim() }))

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to send message. Please try again.' }, { status: 500 })
  }
}
