import Link from "next/link"
import * as stylex from "@stylexjs/stylex"
import { color, leading, radius, space, text, tracking } from "@ui/theme/tokens.stylex"
import { accent } from "@/styles/shell.stylex"

const styles = stylex.create({
  link: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.s2,
    color: color.foreground,
    borderRadius: radius.md,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    outlineOffset: 2,
    outlineColor: color.ring,
  },
  mark: { width: space.s5, height: space.s5, flexShrink: 0, fill: "none" },
  frame: { stroke: color.foreground },
  check: { stroke: accent.seal },
  word: {
    fontSize: text.base,
    lineHeight: leading.base,
    fontWeight: 600,
    letterSpacing: tracking.tight,
  },
})

/** A signed message: the brackets frame the message, the check is the verified signature. */
export function BrandMark({ xstyle }: { xstyle?: stylex.StyleXStyles }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stylex.props(styles.mark, xstyle)}>
      <g strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 3H6.5A3.5 3.5 0 0 0 3 6.5v11A3.5 3.5 0 0 0 6.5 21H8M16 3h1.5A3.5 3.5 0 0 1 21 6.5v11a3.5 3.5 0 0 1-3.5 3.5H16" {...stylex.props(styles.frame)} />
        <path d="M8 12.4l2.8 2.8L16.2 9.6" {...stylex.props(styles.check)} />
      </g>
    </svg>
  )
}

export function Brand() {
  return (
    <Link href="/" aria-label="SIWS home" {...stylex.props(styles.link)}>
      <BrandMark />
      <span {...stylex.props(styles.word)}>siws</span>
    </Link>
  )
}
