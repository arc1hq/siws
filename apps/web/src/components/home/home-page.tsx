import type { ReactNode } from "react"
import Link from "next/link"
import * as stylex from "@stylexjs/stylex"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, duration, ease, font, leading, radius, space, text } from "@ui/theme/tokens.stylex"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight"
import GitHubIcon from "@siws/icons/GitHubIcon"
import { Brand } from "@/components/brand"
import { ThemeToggle } from "@/components/theme/toggle"
import { siteConfig } from "@/lib/site"
import { accent } from "@/styles/shell.stylex"
import { CopyButton } from "./copy-button"

const focus = {
  outlineStyle: { default: "none", ":focus-visible": "solid" },
  outlineWidth: 2,
  outlineOffset: 2,
  outlineColor: color.ring,
} as const

const styles = stylex.create({
  page: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    maxWidth: "70rem",
    marginInline: "auto",
    paddingInline: { default: space.s5, [breakpoints.md]: space.s8 },
  },
  top: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: "var(--header-height)",
  },
  tools: { display: "flex", alignItems: "center", gap: space.s0_5 },
  navLink: {
    ...focus,
    display: "inline-flex",
    alignItems: "center",
    height: { default: space.s8, "@media (pointer: coarse)": space.s10 },
    paddingInline: space.s2_5,
    borderRadius: radius.md,
    fontSize: text.sm,
    color: { default: color.mutedForeground, ":hover": color.foreground },
    transitionProperty: "color",
    transitionDuration: duration.color,
  },
  icon: {
    ...focus,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: { default: space.s8, "@media (pointer: coarse)": space.s10 },
    height: { default: space.s8, "@media (pointer: coarse)": space.s10 },
    borderRadius: radius.md,
    color: { default: color.mutedForeground, ":hover": color.foreground },
    "--carbon-icon-size": space.s4,
  },
  glyph: { width: space.s4, height: space.s4 },
  foot: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: space.s3,
    paddingBlock: space.s8,
    marginBlockStart: space.s16,
    borderBlockStartWidth: 1,
    borderBlockStartStyle: "solid",
    borderBlockStartColor: color.border,
    fontSize: text.xs,
    lineHeight: leading.xs,
    color: color.mutedForeground,
  },
  footLinks: { display: "flex", gap: space.s5 },
  wide: { display: { default: "none", [breakpoints.sm]: "inline-flex" } },
  skip: {
    position: "absolute",
    insetInlineStart: space.s4,
    top: { default: "-4rem", ":focus-visible": space.s3 },
    zIndex: 10,
    paddingInline: space.s3,
    paddingBlock: space.s2,
    borderRadius: radius.md,
    backgroundColor: color.foreground,
    color: color.background,
    fontSize: text.sm,
  },
})

export const homeStyles = stylex.create({
  section: {
    display: "flex",
    flexDirection: "column",
    gap: space.s6,
    paddingBlockStart: { default: space.s16, [breakpoints.md]: space.s24 },
  },
  sectionHead: { display: "flex", flexDirection: "column", gap: space.s2, maxWidth: "36rem" },
  kicker: {
    fontFamily: font.mono,
    fontSize: text.xs,
    lineHeight: leading.xs,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    color: color.mutedForeground,
  },
  h2: {
    fontSize: "clamp(1.75rem, 1.2rem + 1.6vw, 2.25rem)",
    lineHeight: 1.15,
    fontWeight: 600,
    letterSpacing: "-0.025em",
    textWrap: "balance",
  },
  body: { fontSize: text.base, lineHeight: leading.base, color: color.mutedForeground, textWrap: "pretty" },
  footLink: {
    ...focus,
    color: { default: color.mutedForeground, ":hover": color.foreground },
    textDecorationLine: { default: "none", ":hover": "underline" },
    textUnderlineOffset: "3px",
    paddingBlock: { default: 0, "@media (pointer: coarse)": space.s2_5 },
    transitionProperty: "color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  textLink: {
    ...focus,
    display: "inline-flex",
    alignItems: "center",
    gap: space.s1,
    fontSize: text.sm,
    fontWeight: 500,
    color: color.foreground,
    textDecorationLine: "underline",
    textDecorationColor: { default: color.border, ":hover": color.foreground },
    textUnderlineOffset: "4px",
    paddingBlock: { default: 0, "@media (pointer: coarse)": space.s2_5 },
    transitionProperty: "text-decoration-color",
    transitionDuration: duration.color,
  },
})

const card = stylex.create({
  link: {
    ...focus,
    display: "flex",
    alignItems: "center",
    gap: space.s3,
    minHeight: space.s16,
    paddingInline: space.s4,
    paddingBlock: space.s3,
    borderRadius: radius.lg,
    boxShadow: `inset 0 0 0 1px ${color.border}`,
    backgroundColor: { default: "transparent", ":hover": color.itemHighlightBg },
    transitionProperty: "background-color",
    transitionDuration: duration.color,
  },
  copy: { display: "flex", flexDirection: "column", gap: space.s0_5, flexGrow: 1, minWidth: 0 },
  name: { fontSize: text.sm, lineHeight: leading.sm, fontWeight: 500, color: color.foreground },
  mono: { fontFamily: font.mono },
  text: { fontSize: text.xs, lineHeight: leading.xs, color: color.mutedForeground },
  arrow: { width: space.s4, height: space.s4, flexShrink: 0, color: color.mutedForeground },
})

const pill = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.s2,
    height: space.s9,
    maxWidth: "100%",
    paddingInlineStart: space.s3,
    paddingInlineEnd: space.s0_5,
    borderRadius: radius.lg,
    backgroundColor: color.tray,
    boxShadow: `inset 0 0 0 1px ${color.border}`,
    fontFamily: font.mono,
    fontSize: text.compact,
  },
  prompt: { color: accent.ink, userSelect: "none" },
  cmd: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
})

export function HomeShell({ children }: { children: ReactNode }) {
  return (
    <div {...stylex.props(styles.page)}>
      <a href="#main" {...stylex.props(styles.skip)}>
        Skip to content
      </a>
      <header {...stylex.props(styles.top)}>
        <Brand />
        <nav aria-label="Main" {...stylex.props(styles.tools)}>
          <Link href="/docs/what-is-siws" {...stylex.props(styles.navLink)}>
            Docs
          </Link>
          <Link href="/docs/specification" {...stylex.props(styles.navLink, styles.wide)}>
            Specification
          </Link>
          <Link href="/docs/packages/core" {...stylex.props(styles.navLink, styles.wide)}>
            Packages
          </Link>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            {...stylex.props(styles.icon)}
          >
            <GitHubIcon {...stylex.props(styles.glyph)} />
          </a>
          <ThemeToggle />
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer {...stylex.props(styles.foot)}>
        <a href={siteConfig.links.license} target="_blank" rel="noopener noreferrer" {...stylex.props(homeStyles.footLink)}>
          MIT licensed
        </a>
        <span {...stylex.props(styles.footLinks)}>
          <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" {...stylex.props(homeStyles.footLink)}>
            GitHub
          </a>
          <a href={siteConfig.links.release} target="_blank" rel="noopener noreferrer" {...stylex.props(homeStyles.footLink)}>
            v{siteConfig.version} on npm
          </a>
        </span>
      </footer>
    </div>
  )
}

export function CardLink({
  href,
  name,
  mono,
  external,
  children,
}: {
  href: string
  name: string
  mono?: boolean
  external?: boolean
  children: ReactNode
}) {
  const inner = (
    <>
      <span {...stylex.props(card.copy)}>
        <span {...stylex.props(card.name, mono && card.mono)}>{name}</span>
        <span {...stylex.props(card.text)}>{children}</span>
      </span>
      <ArrowRightIcon aria-hidden {...stylex.props(card.arrow)} />
    </>
  )
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" {...stylex.props(card.link)}>
      {inner}
    </a>
  ) : (
    <Link href={href} {...stylex.props(card.link)}>
      {inner}
    </Link>
  )
}

export function InstallPill({ pkg = "@siws/core" }: { pkg?: string }) {
  const cmd = `npm i ${pkg}`
  return (
    <div {...stylex.props(pill.root)}>
      <span aria-hidden {...stylex.props(pill.prompt)}>$</span>
      <code {...stylex.props(pill.cmd)}>{cmd}</code>
      <CopyButton value={cmd} label="Copy install command" />
    </div>
  )
}
