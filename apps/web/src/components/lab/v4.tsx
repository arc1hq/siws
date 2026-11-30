"use client"

import { useEffect, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight"
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowCounterClockwise"
import { CheckCircleIcon } from "@phosphor-icons/react/dist/csr/CheckCircle"
import Link from "next/link"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, duration, ease, font, leading, radius, shadow, space, text } from "@ui/theme/tokens.stylex"
import { LinkButton } from "@/components/link-button"
import { accent } from "@/styles/shell.stylex"
import { InstallPill, LabFooter, LabHeader, lineText, messageLines, packages, ui } from "./kit"

const s = stylex.create({
  page: { maxWidth: "46rem", marginInline: "auto", paddingInline: space.s5 },
  hero: { display: "flex", flexDirection: "column", gap: space.s4, paddingBlock: { default: space.s8, [breakpoints.md]: space.s12 } },
  demo: {
    padding: space.s1,
    borderRadius: radius.xl2,
    backgroundColor: color.tray,
    boxShadow: `inset 0 0 0 1px ${color.border}`,
  },
  demoBar: { display: "flex", alignItems: "center", justifyContent: "space-between", paddingInline: space.s3, paddingBlock: space.s2 },
  demoPanel: { borderRadius: radius.xl, backgroundColor: color.card, boxShadow: shadow.raised, overflow: "hidden" },
  step: {
    display: "grid",
    gridTemplateColumns: "1.75rem 1fr",
    gap: space.s3,
    padding: space.s4,
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderColor: color.border,
    opacity: 0.4,
    transitionProperty: "opacity",
    transitionDuration: duration.panel,
    transitionTimingFunction: ease.standard,
  },
  stepOn: { opacity: 1 },
  dot: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: space.s6,
    height: space.s6,
    borderRadius: radius.full,
    fontFamily: font.mono,
    fontSize: text.xs,
    boxShadow: `inset 0 0 0 1px ${color.border}`,
  },
  dotDone: { backgroundColor: color.primary, color: color.primaryForeground, boxShadow: "none" },
  stepHead: { display: "flex", justifyContent: "space-between", gap: space.s2, fontSize: text.sm, fontWeight: 600 },
  actor: { fontFamily: font.mono, fontSize: "0.6875rem", fontWeight: 400, color: color.mutedForeground },
  out: {
    marginBlockStart: space.s2,
    fontFamily: font.mono,
    fontSize: "0.6875rem",
    lineHeight: leading.code,
    color: color.mutedForeground,
    overflowWrap: "anywhere",
    whiteSpace: "pre-wrap",
  },
  hl: { color: accent.ink },
  ok: { color: "light-dark(oklch(0.5 0.13 155), oklch(0.8 0.13 155))" },
  controls: { display: "flex", alignItems: "center", gap: space.s2, padding: space.s4 },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.s2,
    height: space.s9,
    paddingInline: space.s4,
    borderRadius: radius.lg,
    backgroundColor: color.primary,
    color: color.primaryForeground,
    fontSize: text.sm,
    fontWeight: 500,
    cursor: "pointer",
    boxShadow: shadow.buttonPrimary,
  },
  ghost: { backgroundColor: "transparent", color: color.mutedForeground, boxShadow: "none" },
  pkgs: { display: "flex", flexDirection: "column", paddingBlock: space.s10 },
  pkg: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBlock: space.s3,
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderColor: color.border,
    fontSize: text.sm,
  },
  pkgName: { fontFamily: font.mono, fontWeight: 500 },
})

const steps = [
  { actor: "server", title: "Issue a nonce", out: "nonce = 8Xk2pQz7Lm4vR9tW   // stored, single use" },
  { actor: "server", title: "Build the message", out: messageLines.map(lineText).join("\n") },
  { actor: "wallet", title: "User signs it", out: "signature = 3kTq…Wn9e   // Ed25519, 64 bytes, no transaction" },
  { actor: "server", title: "Verify", out: "✓ signature  ✓ domain  ✓ nonce  ✓ not expired\n→ session for 7xKX…gAsU" },
]

export function V4() {
  const [stage, setStage] = useState(0)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  const run = () => {
    setStage(1)
    let n = 1
    const tick = () => {
      n += 1
      setStage(n)
      if (n < steps.length) timer.current = setTimeout(tick, 900)
    }
    timer.current = setTimeout(tick, 900)
  }

  return (
    <div {...stylex.props(s.page)}>
      <LabHeader mark="seal" />
      <section {...stylex.props(s.hero)}>
        <h1 {...stylex.props(ui.h1)}>Sign in with Solana</h1>
        <p {...stylex.props(ui.lede)}>
          The open standard for wallet authentication. One readable message, one signature, no transaction. Try the
          flow below.
        </p>
        <div {...stylex.props(ui.row)}>
          <LinkButton href="/docs/installation" iconPosition="end">
            Get started <ArrowRightIcon aria-hidden />
          </LinkButton>
          <LinkButton href="/docs/specification" variant="ghost">
            Specification
          </LinkButton>
        </div>
      </section>

      <section aria-label="Interactive sign-in flow" {...stylex.props(s.demo)}>
        <div {...stylex.props(s.demoBar)}>
          <span {...stylex.props(ui.eyebrow)}>the flow</span>
          <span {...stylex.props(ui.eyebrow)}>{stage === steps.length ? "verified" : stage ? "running…" : "idle"}</span>
        </div>
        <div {...stylex.props(s.demoPanel)} aria-live="polite">
          {steps.map((st, i) => {
            const on = stage > i
            return (
              <div key={st.title} {...stylex.props(s.step, on && s.stepOn)}>
                <span {...stylex.props(s.dot, on && s.dotDone)}>{on ? <CheckCircleIcon weight="fill" aria-hidden /> : i + 1}</span>
                <div>
                  <div {...stylex.props(s.stepHead)}>
                    <span>{st.title}</span>
                    <span {...stylex.props(s.actor)}>{st.actor}</span>
                  </div>
                  {on && <div {...stylex.props(s.out, i === 3 && s.ok)}>{st.out}</div>}
                </div>
              </div>
            )
          })}
          <div {...stylex.props(s.controls)}>
            {stage === 0 ? (
              <button type="button" onClick={run} {...stylex.props(s.btn)}>
                Sign in with Solana
              </button>
            ) : (
              <button type="button" onClick={() => setStage(0)} {...stylex.props(s.btn, s.ghost)}>
                <ArrowCounterClockwiseIcon aria-hidden /> Reset
              </button>
            )}
          </div>
        </div>
      </section>

      <nav aria-label="Packages" {...stylex.props(s.pkgs)}>
        <InstallPill />
        {packages.map((p) => (
          <Link key={p.href} href={p.href} {...stylex.props(s.pkg)}>
            <span {...stylex.props(s.pkgName)}>{p.name}</span>
            <span {...stylex.props(ui.muted)}>{p.text}</span>
          </Link>
        ))}
      </nav>
      <LabFooter />
    </div>
  )
}
