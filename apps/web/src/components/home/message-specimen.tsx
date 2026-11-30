import * as stylex from "@stylexjs/stylex"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, font, leading, radius, shadow, space, text } from "@ui/theme/tokens.stylex"
import { accent } from "@/styles/shell.stylex"

const lines: { text: string; note?: number; gap?: boolean; address?: boolean }[] = [
  { text: "example.com wants you to sign in with your Solana account:", note: 1 },
  { text: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU", address: true },
  { text: "Sign in to Example", gap: true },
  { text: "URI: https://example.com/auth", gap: true },
  { text: "Version: 1" },
  { text: "Nonce: 8Xk2pQz7Lm4vR9tW", note: 2 },
  { text: "Issued At: 2026-11-16T09:41:00Z" },
  { text: "Expiration Time: 2026-11-16T09:46:00Z", note: 3 },
  { text: "Cluster: mainnet-beta", note: 4 },
]

const notes = [
  { title: "Domain", text: "Servers reject messages issued for another domain, so a phishing site can't reuse them." },
  { title: "Nonce", text: "Issued by your server and accepted once, so a captured signature can't be replayed." },
  { title: "Expiry", text: "Set by your server. Five minutes by default in the better-auth plugin." },
  { title: "Cluster", text: "Signed into the message, so a devnet login can be rejected on mainnet." },
]

const styles = stylex.create({
  tray: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    margin: 0,
    padding: space.s1,
    borderRadius: radius.xl2,
    backgroundColor: color.tray,
    boxShadow: `inset 0 0 0 1px ${color.border}`,
  },
  caption: {
    paddingInline: space.s3,
    paddingBlockStart: space.s1_5,
    paddingBlockEnd: space.s2,
    fontFamily: font.mono,
    fontSize: text.xs,
    lineHeight: leading.xs,
    color: color.mutedForeground,
  },
  message: {
    margin: 0,
    paddingBlock: space.s3,
    borderRadius: radius.lg,
    backgroundColor: color.card,
    boxShadow: shadow.raised,
  },
  line: {
    display: "flex",
    alignItems: "baseline",
    gap: space.s2,
    paddingInline: space.s4,
    fontFamily: font.mono,
    fontSize: { default: text.xs, [breakpoints.sm]: text.code },
    lineHeight: leading.code,
  },
  lineText: { flex: 1, minWidth: 0, overflowWrap: "anywhere" },
  address: { fontSize: { default: "0.65rem", [breakpoints.sm]: text.code }, letterSpacing: "-0.01em" },
  gap: { marginBlockStart: space.s3 },
  lit: { backgroundColor: accent.wash, boxShadow: `inset 2px 0 0 ${accent.ink}` },
  marker: {
    flexShrink: 0,
    fontFamily: font.mono,
    fontSize: text.xs,
    fontWeight: 600,
    color: accent.ink,
  },
  notes: {
    display: "grid",
    gridTemplateColumns: { default: "1fr", [breakpoints.sm]: "1fr 1fr" },
    columnGap: space.s4,
    rowGap: space.s3,
    margin: 0,
    paddingInline: space.s3,
    paddingBlock: space.s3,
    listStyle: "none",
  },
  note: { display: "flex", gap: space.s2 },
  noteBody: { display: "flex", flexDirection: "column", gap: space.s0_5 },
  noteTitle: { fontSize: text.sm, lineHeight: leading.sm, fontWeight: 500, color: color.foreground },
  noteText: { fontSize: text.xs, lineHeight: leading.xs, color: color.foreground, opacity: 0.72, textWrap: "pretty" },
})

export function MessageSpecimen() {
  return (
    <figure {...stylex.props(styles.tray)}>
      <figcaption {...stylex.props(styles.caption)}>What the wallet shows</figcaption>
      <div {...stylex.props(styles.message)}>
        {lines.map((line) => (
          <span key={line.text} {...stylex.props(styles.line, line.gap && styles.gap, line.note != null && styles.lit)}>
            <span {...stylex.props(styles.lineText, line.address && styles.address)}>{line.text}</span>
            {line.note && (
              <span aria-hidden {...stylex.props(styles.marker)}>
                {line.note}
              </span>
            )}
          </span>
        ))}
      </div>
      <ol aria-label="What the highlighted lines protect" {...stylex.props(styles.notes)}>
        {notes.map((note, index) => (
          <li key={note.title} {...stylex.props(styles.note)}>
            <span aria-hidden {...stylex.props(styles.marker)}>
              {index + 1}
            </span>
            <span {...stylex.props(styles.noteBody)}>
              <span {...stylex.props(styles.noteTitle)}>{note.title}</span>
              <span {...stylex.props(styles.noteText)}>{note.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  )
}
