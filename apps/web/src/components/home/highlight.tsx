import type { ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { color } from "@ui/theme/tokens.stylex"
import { accent } from "@/styles/shell.stylex"

const styles = stylex.create({
  keyword: { color: accent.ink },
  string: { color: "light-dark(oklch(0.48 0.12 155), oklch(0.8 0.12 155))" },
  comment: { color: color.mutedForeground },
  call: { color: color.foreground, fontWeight: 500 },
  plain: { color: "light-dark(oklch(0.32 0.014 262), oklch(0.86 0.01 255))" },
})

const token =
  /(\/\/.*$)|("[^"]*"|'[^']*'|`[^`]*`)|\b(import|from|const|await|new|if|return|export)\b|(\.?[A-Za-z_]\w*)(?=\()/gm

/** Tiny server-side highlighter for the short TypeScript samples on the home page. */
export function Highlight({ code }: { code: string }) {
  const out: ReactNode[] = []
  let last = 0
  for (const match of code.matchAll(token)) {
    const index = match.index
    if (index > last) out.push(<span key={last} {...stylex.props(styles.plain)}>{code.slice(last, index)}</span>)
    const style = match[1] ? styles.comment : match[2] ? styles.string : match[3] ? styles.keyword : styles.call
    out.push(<span key={index} {...stylex.props(style)}>{match[0]}</span>)
    last = index + match[0].length
  }
  if (last < code.length) out.push(<span key={last} {...stylex.props(styles.plain)}>{code.slice(last)}</span>)
  return <>{out}</>
}
