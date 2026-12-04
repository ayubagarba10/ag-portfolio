import { withinLimit } from '@/lib/rate-limit'

const MAX_EMAILS_PER_DAY = 20

// Single line, no control characters: a visitor's name must never be able to add extra email headers.
function oneLine(text: string, max: number): string {
  return text.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max)
}

// Emails the site owner about a new contact message. The message is already saved before this runs,
// so any failure here (no key set, service down, daily limit) only means no email, never a lost message.
export async function notifyOwnerOfMessage(msg: { name: string; email: string; message: string }): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.NOTIFY_EMAIL
  if (!apiKey || !to) return

  try {
    if (!(await withinLimit('contact-email:daily', MAX_EMAILS_PER_DAY, 24 * 60 * 60))) return

    const name = oneLine(msg.name, 100)
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.NOTIFY_FROM || 'Portfolio messages <onboarding@resend.dev>',
        to: [to],
        reply_to: msg.email,
        subject: `New message on your portfolio from ${name}`,
        // Plain text only, so nothing a visitor types can run or look like a link you should trust.
        text: [
          `${name} (${msg.email}) sent you a message through your portfolio:`,
          '',
          msg.message.slice(0, 5000),
          '',
          '---',
          'Reply to this email to answer them. All messages are also in your dashboard under Messages.',
        ].join('\n'),
      }),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) console.error('Message notification email was refused, status', res.status)
  } catch (err) {
    console.error('Message notification email failed:', err instanceof Error ? err.name : 'unknown error')
  }
}
