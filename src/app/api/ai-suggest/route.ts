import { NextRequest, NextResponse } from 'next/server'
import { suggestImprovedContent, generatePreviewText, optimizeTitle } from '@/lib/anthropic'
import { getSignedInSiteOwner } from '@/lib/site-owner'
import { withinLimit } from '@/lib/rate-limit'
import { usesFormatting, withoutMarks } from '@/lib/plain-text'

export async function POST(request: NextRequest) {
  try {
    const owner = await getSignedInSiteOwner()
    if (!owner) return NextResponse.json({ error: 'Please sign in to use AI suggestions.' }, { status: 401 })
    if (!(await withinLimit(`ai-suggest:${owner.id}`, 50, 24 * 60 * 60))) {
      return NextResponse.json({ error: 'Daily suggestion limit reached. Please try again later.' }, { status: 429 })
    }

    const { original, context, suggestion_type } = await request.json()
    if (!original || typeof original !== 'string') {
      return NextResponse.json({ error: 'Missing original text' }, { status: 400 })
    }

    const ctx = context || 'portfolio website'
    let suggestion: string

    if (suggestion_type === 'preview_text') {
      suggestion = await generatePreviewText(original, ctx)
    } else if (suggestion_type === 'title') {
      suggestion = await optimizeTitle(original, ctx)
    } else {
      suggestion = await suggestImprovedContent(original, ctx)
    }

    // Titles and previews are always plain. Longer writing keeps its formatting only if the original used it.
    if (suggestion_type === 'title' || suggestion_type === 'preview_text' || !usesFormatting(original)) {
      suggestion = withoutMarks(suggestion)
    }

    return NextResponse.json({ suggestion })
  } catch {
    return NextResponse.json({ error: 'Failed to generate suggestion' }, { status: 500 })
  }
}
