import { NextResponse } from 'next/server'
import { withinLimit, visitorKey } from '@/lib/rate-limit'
import { generateGiftMessage } from '@/lib/anthropic'

export async function POST(request: Request) {
  try {
    if (!(await withinLimit(`gift:${visitorKey(request)}`, 10, 60 * 60))) {
      return NextResponse.json({ message: 'That is a lot of gifts! Please try again later.' }, { status: 429 })
    }

    const message = await generateGiftMessage()
    return NextResponse.json({ message })
  } catch {
    return NextResponse.json(
      { message: 'You showed up today — and that already makes you remarkable.' },
      { status: 200 }
    )
  }
}
