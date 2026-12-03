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
