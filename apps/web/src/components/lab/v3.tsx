"use client"

import * as stylex from "@stylexjs/stylex"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight"
import Link from "next/link"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, font, space, text } from "@ui/theme/tokens.stylex"
import { LinkButton } from "@/components/link-button"
import { CodeTabs, InstallPill, LabFooter, LabHeader, betterAuthCode, clientCode, features, packages, serverCode, ui } from "./kit"

const s = stylex.create({
  page: { maxWidth: "56rem", marginInline: "auto", paddingInline: space.s5 },
  hero: { display: "flex", flexDirection: "column", gap: space.s4, paddingBlockStart: { default: space.s10, [breakpoints.md]: space.s16 }, paddingBlockEnd: space.s8 },
  code: { marginBlockEnd: space.s12 },
  feats: {
    display: "grid",
    gridTemplateColumns: { default: "1fr", [breakpoints.sm]: "1fr 1fr", [breakpoints.md]: "1fr 1fr 1fr" },
    columnGap: space.s8,
    rowGap: space.s6,
    paddingBlock: space.s8,
  },
  feat: { display: "flex", flexDirection: "column", gap: space.s1 },
  featTitle: { fontWeight: 600, fontSize: text.sm },
  featText: { fontSize: text.sm, color: color.mutedForeground, lineHeight: 1.55 },
  pkgRow: { display: "flex", flexWrap: "wrap", gap: space.s6, paddingBlock: space.s8, fontSize: text.sm },
  pkg: { display: "inline-flex", alignItems: "center", gap: space.s2 },
  pkgName: { fontFamily: font.mono, fontWeight: 500 },
})

export function V3() {
  return (
    <div {...stylex.props(s.page)}>
      <LabHeader mark="bracket" />
      <section {...stylex.props(s.hero)}>
        <span {...stylex.props(ui.eyebrow)}>Open standard · MIT · v0.2</span>
        <h1 {...stylex.props(ui.h1)}>Wallet sign-in in three calls.</h1>
        <p {...stylex.props(ui.lede)} style={{ maxWidth: "38rem" }}>
          Build a message, let the wallet sign it, verify the signature. SIWS gives Solana apps the same readable,
          replay-proof login that EIP-4361 gave Ethereum.
        </p>
        <div {...stylex.props(ui.row)}>
          <LinkButton href="/docs/installation" size="lg" iconPosition="end">
            Get started <ArrowRightIcon aria-hidden />
          </LinkButton>
          <LinkButton href="/docs/specification" size="lg" variant="outline">
            Specification
          </LinkButton>
          <InstallPill />
        </div>
      </section>
      <CodeTabs xstyle={s.code} tabs={[{ name: "server.ts", code: serverCode }, { name: "client.ts", code: clientCode }, { name: "better-auth", code: betterAuthCode }]} />
      <h2 {...stylex.props(ui.h2)}>Why SIWS</h2>
      <section {...stylex.props(s.feats)}>
        {features.map((f) => (
          <div key={f.title} {...stylex.props(s.feat)}>
            <span {...stylex.props(s.featTitle)}>{f.title}</span>
            <span {...stylex.props(s.featText)}>{f.text}</span>
          </div>
        ))}
      </section>
      <nav aria-label="Packages" {...stylex.props(s.pkgRow)}>
        {packages.map((p) => (
          <Link key={p.href} href={p.href} {...stylex.props(s.pkg)}>
            <span {...stylex.props(s.pkgName)}>{p.name}</span>
            <span {...stylex.props(ui.muted)}>{p.text}</span>
            <ArrowRightIcon aria-hidden />
          </Link>
        ))}
      </nav>
      <LabFooter />
    </div>
  )
}
