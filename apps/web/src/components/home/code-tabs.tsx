"use client"

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, font, leading, radius, shadow, space, text } from "@ui/theme/tokens.stylex"
import { CopyButton } from "./copy-button"

const styles = stylex.create({
  card: {
    minWidth: 0,
    borderRadius: radius.xl,
    backgroundColor: color.card,
    boxShadow: shadow.raised,
    overflow: "hidden",
  },
  bar: {
    display: "flex",
    alignItems: "center",
    gap: space.s1,
    paddingInline: space.s1_5,
    paddingBlock: space.s1_5,
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderBlockEndColor: color.border,
  },
  tab: {
    height: { default: space.s8, "@media (pointer: coarse)": space.s10 },
    paddingInline: space.s3,
    borderRadius: radius.md,
    fontFamily: font.mono,
    fontSize: text.xs,
    color: { default: color.mutedForeground, ":hover": color.foreground },
    backgroundColor: "transparent",
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    outlineColor: color.ring,
    cursor: "pointer",
  },
  selected: { color: color.foreground, backgroundColor: color.itemHighlightBg },
  copy: { marginInlineStart: "auto" },
  pre: {
    margin: 0,
    padding: space.s4,
    overflowX: "auto",
    fontFamily: font.mono,
    fontSize: text.compact,
    lineHeight: leading.code,
    whiteSpace: { default: "pre", [breakpoints.maxSm]: "pre-wrap" },
    overflowWrap: { default: "normal", [breakpoints.maxSm]: "anywhere" },
    tabSize: 2,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    outlineOffset: -2,
    outlineColor: color.ring,
  },
})

export type CodeTab = { name: string; code: string; highlighted: ReactNode }

export function CodeTabs({ tabs, label }: { tabs: CodeTab[]; label: string }) {
  const [active, setActive] = useState(0)
  const id = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  function onKeyDown(event: KeyboardEvent) {
    const last = tabs.length - 1
    const next =
      event.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : event.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null
    if (next === null) return
    event.preventDefault()
    setActive(next)
    refs.current[next]?.focus()
  }

  return (
    <div {...stylex.props(styles.card)}>
      <div {...stylex.props(styles.bar)}>
        <div role="tablist" aria-label={label} onKeyDown={onKeyDown}>
          {tabs.map((tab, i) => (
            <button
              key={tab.name}
              ref={(el) => {
                refs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              {...stylex.props(styles.tab, i === active && styles.selected)}
            >
              {tab.name}
            </button>
          ))}
        </div>
        <CopyButton value={tabs[active]?.code ?? ""} label={`Copy ${tabs[active]?.name ?? "code"}`} xstyle={styles.copy} />
      </div>
      {tabs.map((tab, i) => (
        <pre
          key={tab.name}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
          tabIndex={0}
          {...stylex.props(styles.pre)}
        >
          <code>{tab.highlighted}</code>
        </pre>
      ))}
    </div>
  )
}
