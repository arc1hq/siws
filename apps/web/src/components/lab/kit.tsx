"use client"

import { Fragment, useState, type ReactNode } from "react"
import Link from "next/link"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check"
import { CopyIcon } from "@phosphor-icons/react/dist/csr/Copy"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, duration, ease, font, leading, radius, shadow, space, text, tracking } from "@ui/theme/tokens.stylex"
import GitHubIcon from "@siws/icons/GitHubIcon"
import { ThemeToggle } from "@/components/theme/toggle"
import { siteConfig } from "@/lib/site"
import { accent } from "@/styles/shell.stylex"
import { marks, type MarkName } from "./logos"

/* ------------------------------------------------------------------ data */

export const messageLines: { key: string; label: string; value: string; gap?: boolean; note: string; title: string }[] = [
  { key: "domain", label: "", value: "example.com wants you to sign in with your Solana account:", title: "Domain binding", note: "The server rejects any message whose domain isn't its own, so a phishing site can't reuse a signature." },
  { key: "address", label: "", value: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU", title: "Account", note: "The wallet address that must have produced the Ed25519 signature." },
  { key: "statement", label: "", value: "Sign in to Example", gap: true, title: "Statement", note: "Optional human-readable intent shown to the user in their wallet." },
  { key: "uri", label: "URI", value: "https://example.com/auth", gap: true, title: "URI", note: "The resource the user is signing in to." },
  { key: "version", label: "Version", value: "1", title: "Version", note: "Message format version. Only 1 is accepted." },
  { key: "nonce", label: "Nonce", value: "8Xk2pQz7Lm4vR9tW", title: "Replay protection", note: "Issued by your server and consumed once. A captured signature can't be replayed." },
  { key: "issuedAt", label: "Issued At", value: "2026-11-16T09:41:00Z", title: "Expiry", note: "With Expiration Time, bounds how long the message is valid." },
  { key: "cluster", label: "Cluster", value: "mainnet-beta", title: "Cluster awareness", note: "A devnet signature can't be replayed against mainnet." },
]

export const lineText = (l: (typeof messageLines)[number]) => (l.label ? `${l.label}: ${l.value}` : l.value)

export const serverCode = `import { SiwsMessageBuilder, generateNonce, verifySignature } from "@siws/core"

const message = new SiwsMessageBuilder()
  .domain("example.com")
  .address(walletAddress)
  .uri("https://example.com/auth")
  .nonce(generateNonce())
  .issuedAt(new Date())
  .cluster("mainnet-beta")
  .build()

const result = await verifySignature(messageString, signature, walletAddress, {
  domain: "example.com",
  nonce: storedNonce,
})`

export const clientCode = `import { auth } from "./auth-client"

const { data } = await auth.siws.getNonce({ address })
const signature = await wallet.signMessage(new TextEncoder().encode(data.message))

await auth.siws.verify({
  message: data.message,
  signature: bs58.encode(signature),
  address,
})`

export const betterAuthCode = `import { betterAuth } from "better-auth"
import { siws } from "@siws/better-auth"

export const auth = betterAuth({
  baseURL: "https://example.com",
  plugins: [siws({ statement: "Sign in to Example" })],
})`

export const features = [
  { title: "Readable", text: "Users see exactly what they sign. No hex blobs." },
  { title: "No transaction", text: "One Ed25519 signature. No fees, no on-chain state." },
  { title: "Replay-proof", text: "Server-issued nonces are consumed once." },
  { title: "Domain-bound", text: "Signatures only verify on the domain that asked." },
  { title: "Strict parsing", text: "One canonical format. Unknown or duplicate lines fail." },
  { title: "Cluster-aware", text: "mainnet, devnet and testnet can't be mixed." },
]

export const packages = [
  { href: "/docs/packages/core", name: "@siws/core", text: "Build, parse and verify messages." },
  { href: "/docs/packages/better-auth", name: "@siws/better-auth", text: "Drop-in plugin for better-auth." },
]

export const nav = [
  { href: "/docs/what-is-siws", label: "Docs" },
  { href: "/docs/specification", label: "Specification" },
  { href: "/docs/packages/core", label: "Packages" },
]

/* ------------------------------------------------------------------ shell */

const sh = stylex.create({
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.s4,
    height: space.s16,
  },
  brand: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.s2,
    fontSize: text.base,
    fontWeight: 600,
    letterSpacing: tracking.tight,
    borderRadius: radius.md,
  },
  nav: { display: { default: "none", [breakpoints.sm]: "flex" }, alignItems: "center", gap: space.s1, marginInlineStart: space.s4, marginInlineEnd: "auto" },
  navLink: {
    paddingInline: space.s2_5,
    paddingBlock: space.s1_5,
    borderRadius: radius.md,
    fontSize: text.sm,
    color: { default: color.mutedForeground, ":hover": color.foreground },
    transitionProperty: "color",
    transitionDuration: duration.color,
  },
  tools: { display: "flex", alignItems: "center", gap: space.s0_5 },
  icon: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: space.s8,
    height: space.s8,
    borderRadius: radius.md,
    color: { default: color.mutedForeground, ":hover": color.foreground },
    backgroundColor: { default: null, ":hover": color.itemHighlightBg },
  },
  glyph: { width: space.s4, height: space.s4 },
  foot: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.s3,
    paddingBlock: space.s8,
    fontSize: text.xs,
    color: color.mutedForeground,
  },
  footLinks: { display: "flex", gap: space.s4 },
  footLink: { color: { default: color.mutedForeground, ":hover": color.foreground } },
})

export function Brand({ mark = "overlap", size = 20 }: { mark?: MarkName; size?: number }) {
  const Mark = marks[mark]
  return (
    <Link href="/" aria-label="SIWS home" {...stylex.props(sh.brand)}>
      <Mark size={size} />
      <span>siws</span>
    </Link>
  )
}

export function LabHeader({ mark, showNav = true, xstyle }: { mark?: MarkName; showNav?: boolean; xstyle?: StyleXStyles }) {
  return (
    <header {...stylex.props(sh.header, xstyle)}>
      <Brand mark={mark} />
      {showNav && (
        <nav aria-label="Primary" {...stylex.props(sh.nav)}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} {...stylex.props(sh.navLink)}>
              {n.label}
            </Link>
          ))}
        </nav>
      )}
      <div {...stylex.props(sh.tools)}>
        <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" {...stylex.props(sh.icon)}>
          <GitHubIcon {...stylex.props(sh.glyph)} />
        </a>
        <ThemeToggle />
      </div>
    </header>
  )
}

export function LabFooter({ xstyle }: { xstyle?: StyleXStyles }) {
  return (
    <footer {...stylex.props(sh.foot, xstyle)}>
      <span>MIT licensed · v{siteConfig.version}</span>
      <span {...stylex.props(sh.footLinks)}>
        <a href={siteConfig.links.github} {...stylex.props(sh.footLink)}>GitHub</a>
        <a href={siteConfig.links.npm} {...stylex.props(sh.footLink)}>npm</a>
        <Link href="/docs/specification" {...stylex.props(sh.footLink)}>Spec</Link>
      </span>
    </footer>
  )
}

/* ------------------------------------------------------------------ code */

const cs = stylex.create({
  pre: {
    margin: 0,
    padding: space.s4,
    overflowX: "auto",
    fontFamily: font.mono,
    fontSize: text.compact,
    lineHeight: leading.code,
    tabSize: 2,
  },
  kw: { color: accent.ink },
  str: { color: "light-dark(oklch(0.48 0.12 155), oklch(0.8 0.12 155))" },
  com: { color: color.mutedForeground, fontStyle: "italic" },
  fn: { color: color.foreground, fontWeight: 500 },
  plain: { color: "light-dark(oklch(0.3 0.014 262), oklch(0.86 0.01 255))" },
})

const tokenRe = /(\/\/.*$)|("[^"]*"|'[^']*'|`[^`]*`)|\b(import|from|const|await|new|if|else|return|export|async|function|true|false)\b|(\.?[A-Za-z_]\w*)(?=\()/gm

export function Highlight({ code }: { code: string }) {
  const out: ReactNode[] = []
  let last = 0
  let i = 0
  for (const m of code.matchAll(tokenRe)) {
    const idx = m.index ?? 0
    if (idx > last) out.push(<span key={i++} {...stylex.props(cs.plain)}>{code.slice(last, idx)}</span>)
    const style = m[1] ? cs.com : m[2] ? cs.str : m[3] ? cs.kw : cs.fn
    out.push(<span key={i++} {...stylex.props(style)}>{m[0]}</span>)
    last = idx + m[0].length
  }
  if (last < code.length) out.push(<span key={i++} {...stylex.props(cs.plain)}>{code.slice(last)}</span>)
  return <>{out}</>
}

export function CodePre({ code, xstyle }: { code: string; xstyle?: StyleXStyles }) {
  return (
    <pre {...stylex.props(cs.pre, xstyle)}>
      <code>
        <Highlight code={code} />
      </code>
    </pre>
  )
}

/* ------------------------------------------------------------------ tabs code card */

const tc = stylex.create({
  card: {
    borderRadius: radius.xl,
    backgroundColor: color.card,
    boxShadow: shadow.raised,
    overflow: "hidden",
    minWidth: 0,
  },
  bar: {
    display: "flex",
    alignItems: "center",
    gap: space.s1,
    paddingInline: space.s2,
    height: space.s10,
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderColor: color.border,
  },
  tab: {
    paddingInline: space.s2_5,
    height: space.s7,
    borderRadius: radius.md,
    fontFamily: font.mono,
    fontSize: text.xs,
    color: { default: color.mutedForeground, ":hover": color.foreground },
    backgroundColor: "transparent",
    cursor: "pointer",
  },
  tabOn: { color: color.foreground, backgroundColor: color.itemHighlightBg },
  copy: { marginInlineStart: "auto" },
})

export function CodeTabs({ tabs, xstyle }: { tabs: { name: string; code: string }[]; xstyle?: StyleXStyles }) {
  const [active, setActive] = useState(0)
  return (
    <div {...stylex.props(tc.card, xstyle)}>
      <div role="tablist" {...stylex.props(tc.bar)}>
        {tabs.map((t, i) => (
          <button key={t.name} role="tab" aria-selected={i === active} onClick={() => setActive(i)} {...stylex.props(tc.tab, i === active && tc.tabOn)}>
            {t.name}
          </button>
        ))}
        <CopyButton value={tabs[active].code} xstyle={tc.copy} />
      </div>
      <CodePre code={tabs[active].code} />
    </div>
  )
}

const cb = stylex.create({
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: space.s7,
    height: space.s7,
    borderRadius: radius.md,
    color: { default: color.mutedForeground, ":hover": color.foreground },
    backgroundColor: { default: "transparent", ":hover": color.itemHighlightBg },
    cursor: "pointer",
    flexShrink: 0,
  },
  glyph: { width: space.s3_5, height: space.s3_5 },
})

export function CopyButton({ value, xstyle, label = "Copy" }: { value: string; xstyle?: StyleXStyles; label?: string }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      aria-label={done ? "Copied" : label}
      onClick={() => {
        navigator.clipboard?.writeText(value)
        setDone(true)
        setTimeout(() => setDone(false), 1500)
      }}
      {...stylex.props(cb.btn, xstyle)}
    >
      {done ? <CheckIcon aria-hidden {...stylex.props(cb.glyph)} /> : <CopyIcon aria-hidden {...stylex.props(cb.glyph)} />}
    </button>
  )
}

/* ------------------------------------------------------------------ install pill */

const ip = stylex.create({
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.s2,
    height: space.s9,
    paddingInlineStart: space.s3,
    paddingInlineEnd: space.s1,
    borderRadius: radius.lg,
    backgroundColor: color.tray,
    boxShadow: `inset 0 0 0 1px ${color.border}`,
    fontFamily: font.mono,
    fontSize: text.compact,
    maxWidth: "100%",
  },
  dollar: { color: color.mutedForeground, userSelect: "none" },
  cmd: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
})

export function InstallPill({ pkg = "@siws/core", xstyle }: { pkg?: string; xstyle?: StyleXStyles }) {
  const cmd = `npm i ${pkg}`
  return (
    <div {...stylex.props(ip.pill, xstyle)}>
      <span aria-hidden {...stylex.props(ip.dollar)}>$</span>
      <span {...stylex.props(ip.cmd)}>{cmd}</span>
      <CopyButton value={cmd} label="Copy install command" />
    </div>
  )
}

/* ------------------------------------------------------------------ wallet prompt mock */

const wp = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    maxWidth: "24rem",
    borderRadius: radius.xl4,
    backgroundColor: color.card,
    boxShadow: shadow.popupLifted,
    overflow: "hidden",
  },
  head: { display: "flex", flexDirection: "column", alignItems: "center", gap: space.s2, paddingBlock: space.s5, paddingInline: space.s5 },
  favicon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: space.s10,
    height: space.s10,
    borderRadius: radius.full,
    backgroundColor: color.muted,
    fontWeight: 600,
    fontSize: text.sm,
  },
  title: { fontSize: text.base, fontWeight: 600 },
  origin: { fontSize: text.xs, color: color.mutedForeground },
  body: {
    marginInline: space.s4,
    padding: space.s3,
    borderRadius: radius.lg,
    backgroundColor: color.tray,
    boxShadow: `inset 0 0 0 1px ${color.border}`,
    fontFamily: font.mono,
    fontSize: "0.6875rem",
    lineHeight: 1.7,
    overflowWrap: "anywhere",
  },
  line: { display: "block" },
  gap: { marginBlockStart: space.s2 },
  actions: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: space.s2, padding: space.s4 },
  btn: {
    height: space.s10,
    borderRadius: radius.full,
    fontSize: text.sm,
    fontWeight: 500,
    cursor: "pointer",
  },
  cancel: { backgroundColor: color.muted, color: color.foreground },
  approve: { backgroundColor: color.primary, color: color.primaryForeground },
})

export function WalletPrompt({ onApprove, approveLabel = "Sign" }: { onApprove?: () => void; approveLabel?: string }) {
  return (
    <div {...stylex.props(wp.card)} role="img" aria-label="Wallet asking the user to sign a SIWS message from example.com">
      <div {...stylex.props(wp.head)}>
        <span {...stylex.props(wp.favicon)}>E</span>
        <span {...stylex.props(wp.title)}>Sign message</span>
        <span {...stylex.props(wp.origin)}>example.com</span>
      </div>
      <div {...stylex.props(wp.body)}>
        {messageLines.map((l) => (
          <span key={l.key} {...stylex.props(wp.line, l.gap && wp.gap)}>
            {lineText(l)}
          </span>
        ))}
      </div>
      <div {...stylex.props(wp.actions)}>
        <button type="button" tabIndex={-1} {...stylex.props(wp.btn, wp.cancel)}>Cancel</button>
        <button type="button" tabIndex={onApprove ? 0 : -1} onClick={onApprove} {...stylex.props(wp.btn, wp.approve)}>
          {approveLabel}
        </button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ misc */

export const ui = stylex.create({
  eyebrow: {
    fontFamily: font.mono,
    fontSize: "0.6875rem",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: color.mutedForeground,
  },
  h1: {
    fontSize: { default: text.xl3, [breakpoints.md]: "3rem" },
    lineHeight: { default: leading.xl3, [breakpoints.md]: 1.05 },
    fontWeight: 600,
    letterSpacing: "-0.035em",
    textWrap: "balance",
  },
  h2: { fontSize: text.xl2, lineHeight: leading.xl2, fontWeight: 600, letterSpacing: tracking.tight },
  lede: { fontSize: { default: text.base, [breakpoints.md]: text.lg }, lineHeight: 1.55, color: color.mutedForeground, textWrap: "pretty" },
  muted: { color: color.mutedForeground },
  srOnly: { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" },
  row: { display: "flex", alignItems: "center", flexWrap: "wrap", gap: space.s2 },
  link: {
    color: color.foreground,
    textDecorationLine: "underline",
    textDecorationColor: { default: color.border, ":hover": color.foreground },
    textUnderlineOffset: "3px",
  },
  transition: { transitionProperty: "all", transitionDuration: duration.move, transitionTimingFunction: ease.standard },
})

export { Fragment }
