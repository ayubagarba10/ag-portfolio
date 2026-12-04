// Card previews show a taste of the writing, so the formatting marks are taken out. The words stay.
export function plainText(markdown: string | null | undefined): string {
  return (markdown || '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')            // pictures
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')          // links keep their text
    .replace(/^\s{0,3}(#{1,6}|>|[-*+](?=\s))\s*/gm, '') // headings, quotes, bullet marks
    .replace(/\*\*|__|`|~~/g, '')                      // bold, code, strike-through
    .replace(/(^|\s)[*_]([^*_\n]+)[*_](?=\s|[.,;:!?]|$)/g, '$1$2') // italics
    .replace(/\s+/g, ' ')
    .trim()
}

// True when the writing itself uses formatting marks (bold, headings, links, bullet lists).
export function usesFormatting(text: string): boolean {
  return /\*\*|__|^[ \t]{0,3}#{1,6}[ \t]|\[[^\]]+\]\([^)]+\)|^[ \t]{0,3}[-*+][ \t]/m.test(text)
}

// Same clean-up as plainText, but paragraphs and line breaks stay. Used on AI suggestions so a headline
// does not arrive wrapped in asterisks.
export function withoutMarks(text: string | null | undefined): string {
  return (text || '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^[ \t]{0,3}(#{1,6}|>|[-*+](?=[ \t]))[ \t]*/gm, '')
    .replace(/\*\*|__|`|~~/g, '')
    .replace(/(^|[ \t])[*_]([^*_\n]+)[*_](?=[ \t]|[.,;:!?]|$)/gm, '$1$2')
    .replace(/[ \t]+/g, ' ')
    .replace(/ ?\n ?/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}
