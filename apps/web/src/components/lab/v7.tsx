"use client"

import * as stylex from "@stylexjs/stylex"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight"
import Link from "next/link"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, font, radius, space, text } from "@ui/theme/tokens.stylex"
import { LinkButton } from "@/components/link-button"
import { accent } from "@/styles/shell.stylex"
import { CodeTabs, InstallPill, LabFooter, LabHeader, clientCode, packages, serverCode, ui } from "./kit"

const s = stylex.create({
  page: { maxWidth: "64rem", marginInline: "auto", paddingInline: space.s5 },
  hero: { display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: space.s5, paddingBlock: { default: space.s12, [breakpoints.md]: space.s16 } },
  diagram: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 0,
    padding: { default: space.s4, [breakpoints.md]: space.s8 },
    borderRadius: radius.xl4,
    backgroundColor: color.tray,
    boxShadow: `inset 0 0 0 1px ${color.border}`,
    position: "relative",
  },
  lane: { display: "flex", flexDirection: "column", alignItems: "center", gap: space.s2 },
  laneHead: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    paddingInline: space.s3,
    height: space.s8,
    borderRadius: radius.full,
    backgroundColor: color.card,
    boxShadow: `inset 0 0 0 1px ${color.border}`,
    fontFamily: font.mono,
    fontSize: text.xs,
    fontWeight: 500,
  },
  rail: { width: 1, flexGrow: 1, minHeight: "15rem", backgroundColor: color.border },
  arrows: { position: "absolute", insetInline: { default: space.s4, [breakpoints.md]: space.s8 }, top: { default: "4.5rem", [breakpoints.md]: "5.5rem" }, display: "flex", flexDirection: "column", gap: space.s5 },
  arrowRow: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", alignItems: "center", fontSize: { default: "0.625rem", [breakpoints.md]: text.xs } },
  arrow: { position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: space.s1, color: color.foreground },
  line: { width: "100%", height: 2, borderRadius: 2, backgroundColor: accent.ink },
  label: { fontFamily: font.mono, color: color.mutedForeground, whiteSpace: "nowrap" },
  section: { display: "grid", gridTemplateColumns: { default: "1fr", [breakpoints.lg]: "1fr 1.6fr" }, gap: space.s8, paddingBlock: space.s16, alignItems: "start" },
  pkg: { display: "flex", justifyContent: "space-between", paddingBlock: space.s3, fontSize: text.sm, borderBlockEndWidth: 1, borderBlockEndStyle: "solid", borderColor: color.border },
  pkgName: { fontFamily: font.mono, fontWeight: 500 },
})

const flow: { from: 0 | 1 | 2; to: 0 | 1 | 2; label: string }[] = [
  { from: 0, to: 2, label: "GET /nonce" },
  { from: 2, to: 0, label: "message + nonce" },
  { from: 0, to: 1, label: "signMessage()" },
  { from: 1, to: 0, label: "signature" },
  { from: 0, to: 2, label: "POST /verify" },
  { from: 2, to: 0, label: "session ✓" },
]

export function V7() {
  return (
    <div {...stylex.props(s.page)}>
      <LabHeader mark="overlap" />
      <section {...stylex.props(s.hero)}>
        <span {...stylex.props(ui.eyebrow)}>Sign In With Solana</span>
        <h1 {...stylex.props(ui.h1)} style={{ maxWidth: "40rem" }}>Prove wallet ownership with one signature.</h1>
        <p {...stylex.props(ui.lede)} style={{ maxWidth: "34rem" }}>An open, EIP-4361-style standard. Human-readable messages, server-issued nonces, no transactions.</p>
        <div {...stylex.props(ui.row)} style={{ justifyContent: "center" }}>
          <LinkButton href="/docs/installation" size="lg" iconPosition="end">Get started <ArrowRightIcon aria-hidden /></LinkButton>
          <InstallPill />
        </div>
      </section>

      <section aria-label="Sequence: app, wallet, server" {...stylex.props(s.diagram)}>
        {["app", "wallet", "server"].map((l) => (
          <div key={l} {...stylex.props(s.lane)}>
            <span {...stylex.props(s.laneHead)}>{l}</span>
            <span {...stylex.props(s.rail)} />
          </div>
        ))}
        <div {...stylex.props(s.arrows)}>
          {flow.map((f, i) => {
            const lo = Math.min(f.from, f.to)
            const hi = Math.max(f.from, f.to)
            return (
              <div key={i} {...stylex.props(s.arrowRow)}>
                <div style={{ gridColumn: `${lo + 1} / ${hi + 2}`, paddingInline: "16.6%" }}>
                  <div {...stylex.props(s.arrow)}>
                    <span {...stylex.props(s.label)}>{f.from > f.to ? "← " : ""}{f.label}{f.from < f.to ? " →" : ""}</span>
                    <span {...stylex.props(s.line)} style={{ opacity: f.from > f.to ? 0.45 : 1 }} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section {...stylex.props(s.section)}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 {...stylex.props(ui.h2)}>Two endpoints and a signature</h2>
          <p {...stylex.props(ui.muted)} style={{ lineHeight: 1.6 }}>Issue a nonce, verify the signed message. Everything else is handled by the library.</p>
          <div>
            {packages.map((p) => (
              <Link key={p.href} href={p.href} {...stylex.props(s.pkg)}>
                <span {...stylex.props(s.pkgName)}>{p.name}</span>
                <span {...stylex.props(ui.muted)}>{p.text}</span>
              </Link>
            ))}
          </div>
        </div>
        <CodeTabs tabs={[{ name: "server.ts", code: serverCode }, { name: "client.ts", code: clientCode }]} />
      </section>
      <LabFooter />
    </div>
  )
}
