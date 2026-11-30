"use client"

import * as stylex from "@stylexjs/stylex"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight"
import Link from "next/link"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, font, radius, space, text } from "@ui/theme/tokens.stylex"
import { LinkButton } from "@/components/link-button"
import { CodeTabs, InstallPill, LabFooter, LabHeader, WalletPrompt, betterAuthCode, clientCode, packages, serverCode, ui } from "./kit"

const s = stylex.create({
  page: { maxWidth: "68rem", marginInline: "auto", paddingInline: space.s5 },
  hero: {
    display: "grid",
    gridTemplateColumns: { default: "1fr", [breakpoints.lg]: "1.05fr 1fr" },
    alignItems: "center",
    gap: { default: space.s10, [breakpoints.lg]: space.s16 },
    paddingBlock: { default: space.s10, [breakpoints.lg]: space.s16 },
  },
  copy: { display: "flex", flexDirection: "column", gap: space.s5 },
  stage: {
    display: "flex",
    justifyContent: "center",
    paddingBlock: space.s8,
    paddingInline: space.s4,
    borderRadius: radius.xl4,
    backgroundColor: color.tray,
  },
  steps: {
    display: "grid",
    gridTemplateColumns: { default: "1fr", [breakpoints.md]: "repeat(3, 1fr)" },
    gap: space.s6,
    paddingBlock: space.s12,
  },
  step: { display: "flex", flexDirection: "column", gap: space.s1_5 },
  num: { fontFamily: font.mono, fontSize: text.xs, color: color.mutedForeground },
  stepTitle: { fontWeight: 600 },
  stepText: { fontSize: text.sm, color: color.mutedForeground, lineHeight: 1.6 },
  code: { display: "grid", gridTemplateColumns: { default: "1fr", [breakpoints.lg]: "1fr 2fr" }, gap: space.s8, paddingBlock: space.s8 },
  pkgs: { display: "flex", flexDirection: "column", gap: space.s1, marginBlockStart: space.s4 },
  pkg: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: space.s3,
    paddingBlock: space.s2,
    fontSize: text.sm,
  },
  pkgName: { fontFamily: font.mono, fontWeight: 500 },
})

export function V1() {
  return (
    <div {...stylex.props(s.page)}>
      <LabHeader />
      <section {...stylex.props(s.hero)}>
        <div {...stylex.props(s.copy)}>
          <h1 {...stylex.props(ui.h1)}>Sign in with Solana, without a transaction.</h1>
          <p {...stylex.props(ui.lede)}>
            SIWS is an open standard for wallet authentication. Your server issues a readable message, the wallet signs
            it once, and you verify the Ed25519 signature. No fees, no on-chain state.
          </p>
          <div {...stylex.props(ui.row)}>
            <LinkButton href="/docs/installation" size="lg" iconPosition="end">
              Get started <ArrowRightIcon aria-hidden />
            </LinkButton>
            <LinkButton href="/docs/specification" size="lg" variant="ghost">
              Read the spec
            </LinkButton>
          </div>
          <InstallPill />
        </div>
        <div {...stylex.props(s.stage)}>
          <WalletPrompt />
        </div>
      </section>

      <section aria-labelledby="how" {...stylex.props(s.steps)}>
        <h2 id="how" {...stylex.props(ui.srOnly)}>How it works</h2>
        {[
          ["01", "Issue", "Your server builds a message with a one-time nonce, bound to your domain."],
          ["02", "Sign", "The wallet shows the plain-text message. The user signs it. Nothing hits the chain."],
          ["03", "Verify", "Check the Ed25519 signature, domain and nonce, then start a session."],
        ].map(([n, t, d]) => (
          <div key={n} {...stylex.props(s.step)}>
            <span {...stylex.props(s.num)}>{n}</span>
            <span {...stylex.props(s.stepTitle)}>{t}</span>
            <span {...stylex.props(s.stepText)}>{d}</span>
          </div>
        ))}
      </section>

      <section {...stylex.props(s.code)}>
        <div>
          <h2 {...stylex.props(ui.h2)}>A few lines on each side</h2>
          <p {...stylex.props(ui.lede)} style={{ fontSize: "0.9375rem", marginTop: 8 }}>
            Use the core library directly, or drop the better-auth plugin into an existing app.
          </p>
          <div {...stylex.props(s.pkgs)}>
            {packages.map((p) => (
              <Link key={p.href} href={p.href} {...stylex.props(s.pkg)}>
                <span {...stylex.props(s.pkgName)}>{p.name}</span>
                <span {...stylex.props(ui.muted)}>{p.text}</span>
              </Link>
            ))}
          </div>
        </div>
        <CodeTabs tabs={[{ name: "server.ts", code: serverCode }, { name: "client.ts", code: clientCode }, { name: "auth.ts", code: betterAuthCode }]} />
      </section>
      <LabFooter />
    </div>
  )
}
