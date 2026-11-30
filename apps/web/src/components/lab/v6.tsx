"use client"

import * as stylex from "@stylexjs/stylex"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight"
import Link from "next/link"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, font, leading, radius, shadow, space, text } from "@ui/theme/tokens.stylex"
import { LinkButton } from "@/components/link-button"
import { CodeTabs, InstallPill, LabFooter, LabHeader, betterAuthCode, clientCode, features, lineText, messageLines, packages, serverCode, ui } from "./kit"

const s = stylex.create({
  page: { maxWidth: "76rem", marginInline: "auto", paddingInline: space.s5 },
  grid: {
    display: "grid",
    gridTemplateColumns: { default: "1fr", [breakpoints.lg]: "22rem 1fr" },
    gap: { default: space.s10, [breakpoints.lg]: space.s16 },
    alignItems: "start",
  },
  left: {
    position: { default: "static", [breakpoints.lg]: "sticky" },
    top: space.s8,
    display: "flex",
    flexDirection: "column",
    gap: space.s5,
    paddingBlockStart: { default: space.s6, [breakpoints.lg]: space.s16 },
  },
  title: { fontSize: { default: text.xl3, [breakpoints.lg]: "2.5rem" }, lineHeight: 1.08, fontWeight: 600, letterSpacing: "-0.035em" },
  nav: { display: "flex", flexDirection: "column", gap: space.s1, marginBlockStart: space.s4 },
  navLink: { display: "flex", justifyContent: "space-between", paddingBlock: space.s2, fontSize: text.sm, borderBlockEndWidth: 1, borderBlockEndStyle: "solid", borderColor: color.border, color: { default: color.mutedForeground, ":hover": color.foreground } },
  right: { display: "flex", flexDirection: "column", gap: space.s12, paddingBlockStart: { default: 0, [breakpoints.lg]: space.s16 }, minWidth: 0 },
  block: { display: "flex", flexDirection: "column", gap: space.s3 },
  msg: {
    margin: 0,
    padding: space.s5,
    borderRadius: radius.xl,
    backgroundColor: color.card,
    boxShadow: shadow.raised,
    fontFamily: font.mono,
    fontSize: { default: "0.6875rem", [breakpoints.sm]: text.xs },
    lineHeight: leading.code,
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere",
  },
  feats: { display: "grid", gridTemplateColumns: { default: "1fr", [breakpoints.sm]: "1fr 1fr" }, gap: space.s5 },
  featTitle: { fontWeight: 600, fontSize: text.sm },
  featText: { fontSize: text.sm, color: color.mutedForeground, lineHeight: 1.55 },
})

export function V6() {
  const msg = messageLines.map((l) => (l.gap ? "\n" : "") + lineText(l)).join("\n")
  return (
    <div {...stylex.props(s.page)}>
      <LabHeader mark="keyhole" />
      <div {...stylex.props(s.grid)}>
        <aside {...stylex.props(s.left)}>
          <h1 {...stylex.props(s.title)}>Sign in with Solana</h1>
          <p {...stylex.props(ui.lede)}>Readable, replay-proof wallet authentication. One signature, no transaction.</p>
          <div {...stylex.props(ui.row)}>
            <LinkButton href="/docs/installation" iconPosition="end">
              Get started <ArrowRightIcon aria-hidden />
            </LinkButton>
            <LinkButton href="/docs/specification" variant="outline">
              Spec
            </LinkButton>
          </div>
          <InstallPill />
          <nav aria-label="Packages" {...stylex.props(s.nav)}>
            {packages.map((p) => (
              <Link key={p.href} href={p.href} {...stylex.props(s.navLink)}>
                <span style={{ fontFamily: "var(--font-mono)" }}>{p.name}</span>
                <ArrowRightIcon aria-hidden />
              </Link>
            ))}
          </nav>
        </aside>
        <main {...stylex.props(s.right)}>
          <div {...stylex.props(s.block)}>
            <span {...stylex.props(ui.eyebrow)}>What the wallet shows</span>
            <pre {...stylex.props(s.msg)}>{msg}</pre>
          </div>
          <div {...stylex.props(s.block)}>
            <span {...stylex.props(ui.eyebrow)}>What you write</span>
            <CodeTabs tabs={[{ name: "server.ts", code: serverCode }, { name: "client.ts", code: clientCode }, { name: "better-auth", code: betterAuthCode }]} />
          </div>
          <div {...stylex.props(s.block)}>
            <span {...stylex.props(ui.eyebrow)}>What you get</span>
            <div {...stylex.props(s.feats)}>
              {features.map((f) => (
                <div key={f.title}>
                  <div {...stylex.props(s.featTitle)}>{f.title}</div>
                  <div {...stylex.props(s.featText)}>{f.text}</div>
                </div>
              ))}
            </div>
          </div>
          <LabFooter />
        </main>
      </div>
    </div>
  )
}
