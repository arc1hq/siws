"use client"

import * as stylex from "@stylexjs/stylex"
import Link from "next/link"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, font, leading, radius, space, text } from "@ui/theme/tokens.stylex"
import { CodePre, InstallPill, LabFooter, LabHeader, features, lineText, messageLines, packages, serverCode, ui } from "./kit"

const s = stylex.create({
  page: { maxWidth: "42rem", marginInline: "auto", paddingInline: space.s5 },
  hero: { paddingBlockStart: { default: space.s10, [breakpoints.md]: space.s16 }, paddingBlockEnd: space.s10, display: "flex", flexDirection: "column", gap: space.s4 },
  meta: { display: "flex", flexWrap: "wrap", gap: space.s4, fontFamily: font.mono, fontSize: text.xs, color: color.mutedForeground },
  title: { fontSize: { default: "2.25rem", [breakpoints.md]: "3.25rem" }, lineHeight: 1.02, fontWeight: 600, letterSpacing: "-0.045em" },
  section: { display: "grid", gridTemplateColumns: { default: "1fr", [breakpoints.md]: "4rem 1fr" }, gap: space.s3, paddingBlock: space.s8, borderBlockStartWidth: 1, borderBlockStartStyle: "solid", borderColor: color.border },
  num: { fontFamily: font.mono, fontSize: text.xs, color: color.mutedForeground, paddingBlockStart: space.s1 },
  body: { display: "flex", flexDirection: "column", gap: space.s4, minWidth: 0 },
  p: { fontSize: text.base, lineHeight: 1.7, color: color.mutedForeground },
  strong: { color: color.foreground, fontWeight: 500 },
  msg: {
    margin: 0,
    padding: space.s4,
    borderRadius: radius.lg,
    backgroundColor: color.tray,
    fontFamily: font.mono,
    fontSize: { default: "0.6875rem", [breakpoints.sm]: text.xs },
    lineHeight: leading.code,
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere",
  },
  code: { borderRadius: radius.lg, backgroundColor: color.tray, fontSize: text.xs },
  list: { display: "flex", flexDirection: "column", gap: space.s2, fontSize: text.sm, lineHeight: 1.6 },
  li: { display: "grid", gridTemplateColumns: "8.5rem 1fr", gap: space.s3 },
  liTitle: { fontWeight: 500 },
  pkg: { display: "flex", justifyContent: "space-between", gap: space.s3, fontSize: text.sm, paddingBlock: space.s1 },
  pkgName: { fontFamily: font.mono, fontWeight: 500, textDecorationLine: "underline", textDecorationColor: color.border, textUnderlineOffset: "3px" },
})

export function V5() {
  const msg = messageLines.map((l) => (l.gap ? "\n" : "") + lineText(l)).join("\n")
  return (
    <div {...stylex.props(s.page)}>
      <LabHeader mark="monogram" />
      <header {...stylex.props(s.hero)}>
        <div {...stylex.props(s.meta)}>
          <span>SIWS</span>
          <span>Version 1</span>
          <span>MIT</span>
          <span>Modeled on EIP-4361</span>
        </div>
        <h1 {...stylex.props(s.title)}>Sign In With Solana</h1>
        <p {...stylex.props(ui.lede)}>A standard message format and verification process for authenticating Solana wallet owners. No on-chain transactions required.</p>
        <div {...stylex.props(ui.row)}>
          <InstallPill />
          <Link href="/docs/installation" {...stylex.props(ui.link)} style={{ fontSize: 14, marginLeft: 8 }}>Install guide</Link>
          <Link href="/docs/specification" {...stylex.props(ui.link)} style={{ fontSize: 14, marginLeft: 8 }}>Full specification</Link>
        </div>
      </header>

      <section {...stylex.props(s.section)}>
        <span {...stylex.props(s.num)}>§1</span>
        <div {...stylex.props(s.body)}>
          <h2 {...stylex.props(ui.h2)}>The message</h2>
          <p {...stylex.props(s.p)}>Your server composes a <span {...stylex.props(s.strong)}>plain-text message</span> bound to its domain, a fresh nonce and a cluster. The wallet shows it verbatim.</p>
          <pre {...stylex.props(s.msg)}>{msg}</pre>
        </div>
      </section>

      <section {...stylex.props(s.section)}>
        <span {...stylex.props(s.num)}>§2</span>
        <div {...stylex.props(s.body)}>
          <h2 {...stylex.props(ui.h2)}>Build and verify</h2>
          <p {...stylex.props(s.p)}>The user signs with Ed25519. You verify the signature, domain and nonce. That's the whole protocol.</p>
          <CodePre code={serverCode} xstyle={s.code} />
        </div>
      </section>

      <section {...stylex.props(s.section)}>
        <span {...stylex.props(s.num)}>§3</span>
        <div {...stylex.props(s.body)}>
          <h2 {...stylex.props(ui.h2)}>Guarantees</h2>
          <div {...stylex.props(s.list)}>
            {features.map((f) => (
              <div key={f.title} {...stylex.props(s.li)}>
                <span {...stylex.props(s.liTitle)}>{f.title}</span>
                <span {...stylex.props(ui.muted)}>{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section {...stylex.props(s.section)}>
        <span {...stylex.props(s.num)}>§4</span>
        <div {...stylex.props(s.body)}>
          <h2 {...stylex.props(ui.h2)}>Packages</h2>
          <div>
            {packages.map((p) => (
              <Link key={p.href} href={p.href} {...stylex.props(s.pkg)}>
                <span {...stylex.props(s.pkgName)}>{p.name}</span>
                <span {...stylex.props(ui.muted)}>{p.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <LabFooter />
    </div>
  )
}
