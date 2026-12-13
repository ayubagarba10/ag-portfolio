// Tidies pasted-in or AI-written text so it shows as it was meant to, without editing what is saved.
// Fixes: a stray "\" at the end of a line, "---" used as a dash inside a sentence, a "Label: - item"
// line that was meant to be a bullet list, and emoji at the start of headings.
const EMOJI = /[\p{Extended_Pictographic}️‍]+\s*/gu

function tidyBlock(text: string): string {
  return text
    // A lone backslash at the end of a line shows up as a visible "\".
    .replace(/(?<!\\)\\[ \t]*$/gm, '')
    // "productive---but" is a dash, not a divider.
    .replace(/([A-Za-z0-9.,!?'")])---(?=[A-Za-z0-9'"(])/g, '$1—')
    // "Monitor: - one" followed by "- two" lines: start the list on its own line.
    .replace(/^([^\n\-|][^\n]*?:\*{0,2}) - ([^\n]*)(?=\n- )/gm, '$1\n\n- $2')
    // No emoji at the start of headings.
    .replace(/^(#{1,6})\s+(.*)$/gm, (_, hashes: string, rest: string) => `${hashes} ${rest.replace(EMOJI, '').trim()}`)
}

export function tidyMarkdown(source: string): string {
  // Code blocks are left exactly as written.
  return source
    .split(/(```[\s\S]*?```)/g)
    .map((part, i) => (i % 2 === 1 ? part : tidyBlock(part)))
    .join('')
}
