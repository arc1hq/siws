"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight"
import Link from "next/link"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, duration, ease, font, leading, radius, shadow, space, text } from "@ui/theme/tokens.stylex"
import { LinkButton } from "@/components/link-button"
import { accent } from "@/styles/shell.stylex"
import { CodeTabs, InstallPill, LabFooter, LabHeader, clientCode, lineText, messageLines, packages, serverCode, ui } from "./kit"

const s = stylex.create({
  page: { maxWidth: "60rem", marginInline: "auto", paddingInline: space.s5 },
  hero: { display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: space.s5, paddingBlock: { default: space.s10, [breakpoints.md]: space.s16 } },
  lede: { maxWidth: "36rem" },
  explorer: {
    display: "grid",
    gridTemplateColumns: { default: "1fr", [breakpoints.md]: "1.6fr 1fr" },
    gap: space.s4,
    padding: space.s1,
    borderRadius: radius.xl2,
    backgroundColor: color.tray,
    boxShadow: `inset 0 0 0 1px ${color.border}`,
  },
  panel: { paddingBlock: space.s3, borderRadius: radius.xl, backgroundColor: color.card, boxShadow: shadow.raised, minWidth: 0 },
  line: {
    display: "block",
    width: "100%",
    textAlign: "start",
    paddingInline: space.s4,
    paddingBlock: space.s0_5,
    fontFamily: font.mono,
    fontSize: { default: "0.6875rem", [breakpoints.sm]: text.xs },
    lineHeight: leading.code,
    overflowWrap: "anywhere",
    color: color.foreground,
    backgroundColor: "transparent",
    cursor: "pointer",
    transitionProperty: "background-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  lineGap: { marginBlockStart: space.s3 },
  lineOn: { backgroundColor: accent.wash, boxShadow: `inset 2px 0 0 ${accent.ink}` },
  note: { display: "flex", flexDirection: "column", gap: space.s2, padding: space.s5, textAlign: "start" },
  noteTitle: { fontWeight: 600, fontSize: text.base },
  noteText: { fontSize: text.sm, lineHeight: 1.6, color: color.mutedForeground },
  noteHint: { marginBlockStart: "auto", fontSize: text.xs, color: color.mutedForeground },
  section: { display: "flex", flexDirection: "column", gap: space.s4, paddingBlock: space.s12 },
  pkgs: { display: "grid", gridTemplateColumns: { default: "1fr", [breakpoints.sm]: "1fr 1fr" }, gap: space.s3 },
  pkg: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.s3,
    padding: space.s4,
    borderRadius: radius.xl,
    boxShadow: { default: `inset 0 0 0 1px ${color.border}`, ":hover": shadow.raised },
    transitionProperty: "box-shadow",
    transitionDuration: duration.color,
  },
  pkgName: { fontFamily: font.mono, fontSize: text.sm, fontWeight: 500 },
  pkgText: { fontSize: text.xs, color: color.mutedForeground, marginBlockStart: space.s1 },
  arrow: { width: space.s4, height: space.s4, color: color.mutedForeground, flexShrink: 0 },
})

export function V2() {
  const [active, setActive] = useState("nonce")
  const line = messageLines.find((l) => l.key === active) ?? messageLines[0]
  return (
    <div {...stylex.props(s.page)}>
      <LabHeader mark="signed" />
      <section {...stylex.props(s.hero)}>
        <h1 {...stylex.props(ui.h1)}>Sign in with Solana</h1>
        <p {...stylex.props(ui.lede, s.lede)}>
          A standard message your users can read, signed once by their wallet. No transaction, no fees, and replay
          protection built in.
        </p>
        <div {...stylex.props(ui.row)} style={{ justifyContent: "center" }}>
          <LinkButton href="/docs/installation" size="lg" iconPosition="end">
            Get started <ArrowRightIcon aria-hidden />
          </LinkButton>
          <InstallPill />
        </div>
      </section>

      <section aria-label="Anatomy of a SIWS message" {...stylex.props(s.explorer)}>
        <div {...stylex.props(s.panel)} role="list">
          {messageLines.map((l) => (
            <button
              key={l.key}
              type="button"
              role="listitem"
              aria-pressed={active === l.key}
              onMouseEnter={() => setActive(l.key)}
              onFocus={() => setActive(l.key)}
              onClick={() => setActive(l.key)}
              {...stylex.props(s.line, l.gap && s.lineGap, active === l.key && s.lineOn)}
            >
              {lineText(l)}
            </button>
          ))}
        </div>
        <div {...stylex.props(s.note)} aria-live="polite">
          <span {...stylex.props(ui.eyebrow)}>{line.key}</span>
          <span {...stylex.props(s.noteTitle)}>{line.title}</span>
          <span {...stylex.props(s.noteText)}>{line.note}</span>
          <span {...stylex.props(s.noteHint)}>Hover or tap a line to see what it protects.</span>
        </div>
      </section>

      <section {...stylex.props(s.section)}>
        <h2 {...stylex.props(ui.h2)}>Issue, sign, verify</h2>
        <CodeTabs tabs={[{ name: "server.ts", code: serverCode }, { name: "client.ts", code: clientCode }]} />
      </section>

      <section {...stylex.props(s.section)} style={{ paddingTop: 0 }}>
        <div {...stylex.props(s.pkgs)}>
          {packages.map((p) => (
            <Link key={p.href} href={p.href} {...stylex.props(s.pkg)}>
              <div>
                <div {...stylex.props(s.pkgName)}>{p.name}</div>
                <div {...stylex.props(s.pkgText)}>{p.text}</div>
              </div>
              <ArrowRightIcon aria-hidden {...stylex.props(s.arrow)} />
            </Link>
          ))}
        </div>
      </section>
      <LabFooter />
    </div>
  )
}
