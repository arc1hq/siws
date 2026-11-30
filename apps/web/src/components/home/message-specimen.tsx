"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, duration, ease, font, leading, radius, shadow, space, text } from "@ui/theme/tokens.stylex"
import { accent } from "@/styles/shell.stylex"

type Field = "domain" | "nonce" | "expiry" | "cluster"

const lines: { text: string; field?: Field; gap?: boolean }[] = [
  { text: "example.com wants you to sign in with your Solana account:", field: "domain" },
  { text: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU" },
  { text: "Sign in to Example", gap: true },
  { text: "URI: https://example.com/auth", gap: true },
  { text: "Version: 1" },
  { text: "Nonce: 8Xk2pQz7Lm4vR9tW", field: "nonce" },
  { text: "Issued At: 2026-11-16T09:41:00Z" },
  { text: "Expiration Time: 2026-11-16T09:51:00Z", field: "expiry" },
  { text: "Cluster: mainnet-beta", field: "cluster" },
]

const notes: { field: Field; title: string; text: string }[] = [
  { field: "domain", title: "Domain", text: "Servers reject messages issued for another domain, so phishing sites can't reuse them." },
  { field: "nonce", title: "Nonce", text: "Issued by your server and accepted once. A captured signature can't be replayed." },
  { field: "expiry", title: "Expiry", text: "The message stops verifying after this time. Ten minutes by default." },
  { field: "cluster", title: "Cluster", text: "A devnet signature can't be used to sign in on mainnet." },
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
    display: "flex",
    justifyContent: "space-between",
    gap: space.s3,
    paddingInline: space.s3,
    paddingBlockStart: space.s1_5,
    paddingBlockEnd: space.s2,
    fontFamily: font.mono,
    fontSize: text.xs,
    lineHeight: leading.xs,
    color: color.mutedForeground,
  },
  message: {
    paddingBlock: space.s3,
    borderRadius: radius.lg,
    backgroundColor: color.card,
    boxShadow: shadow.raised,
  },
  line: {
    display: "block",
    paddingInline: space.s4,
    fontFamily: font.mono,
    fontSize: text.xs,
    lineHeight: leading.code,
    overflowWrap: "anywhere",
    transitionProperty: "background-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  gap: { marginBlockStart: space.s3 },
  lit: { backgroundColor: accent.wash, boxShadow: `inset 2px 0 0 ${accent.ink}` },
  notes: {
    display: "grid",
    gridTemplateColumns: { default: "1fr", [breakpoints.sm]: "1fr 1fr" },
    gap: space.s1,
    margin: 0,
    padding: 0,
    marginBlockStart: space.s1,
    listStyle: "none",
  },
  note: {
    display: "flex",
    flexDirection: "column",
    gap: space.s0_5,
    width: "100%",
    height: "100%",
    paddingInline: space.s3,
    paddingBlock: space.s2_5,
    borderRadius: radius.lg,
    textAlign: "start",
    backgroundColor: { default: "transparent", ":hover": color.itemHighlightBg },
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    outlineColor: color.ring,
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: duration.color,
  },
  noteOn: { backgroundColor: { default: accent.wash, ":hover": accent.wash } },
  noteTitle: { fontSize: text.sm, lineHeight: leading.sm, fontWeight: 500, color: color.foreground },
  noteTitleOn: { color: accent.ink },
  noteText: { fontSize: text.xs, lineHeight: leading.xs, color: color.mutedForeground, textWrap: "pretty" },
})

export function MessageSpecimen() {
  const [active, setActive] = useState<Field>("nonce")

  return (
    <figure {...stylex.props(styles.tray)}>
      <figcaption {...stylex.props(styles.caption)}>
        <span>What the wallet shows</span>
        <span>signMessage</span>
      </figcaption>
      <div {...stylex.props(styles.message)}>
        {lines.map((line) => (
          <span
            key={line.text}
            onMouseEnter={line.field ? () => setActive(line.field as Field) : undefined}
            {...stylex.props(styles.line, line.gap && styles.gap, line.field === active && styles.lit)}
          >
            {line.text}
          </span>
        ))}
      </div>
      <ul aria-label="What each line protects" {...stylex.props(styles.notes)}>
        {notes.map((note) => {
          const on = note.field === active
          return (
            <li key={note.field}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setActive(note.field)}
                onMouseEnter={() => setActive(note.field)}
                onFocus={() => setActive(note.field)}
                {...stylex.props(styles.note, on && styles.noteOn)}
              >
                <span {...stylex.props(styles.noteTitle, on && styles.noteTitleOn)}>{note.title}</span>
                <span {...stylex.props(styles.noteText)}>{note.text}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </figure>
  )
}
