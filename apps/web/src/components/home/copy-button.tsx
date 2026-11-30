"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check"
import { CopyIcon } from "@phosphor-icons/react/dist/csr/Copy"
import { color, radius, space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  btn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: { default: space.s8, "@media (pointer: coarse)": space.s10 },
    height: { default: space.s8, "@media (pointer: coarse)": space.s10 },
    borderRadius: radius.md,
    color: { default: color.mutedForeground, ":hover": color.foreground },
    backgroundColor: { default: "transparent", ":hover": color.itemHighlightBg },
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    outlineColor: color.ring,
    cursor: "pointer",
  },
  glyph: { width: space.s3_5, height: space.s3_5 },
})

export function CopyButton({ value, label, xstyle }: { value: string; label: string; xstyle?: StyleXStyles }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      aria-label={copied ? "Copied" : label}
      onClick={() => {
        void navigator.clipboard?.writeText(value)
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      }}
      {...stylex.props(styles.btn, xstyle)}
    >
      {copied ? <CheckIcon aria-hidden {...stylex.props(styles.glyph)} /> : <CopyIcon aria-hidden {...stylex.props(styles.glyph)} />}
    </button>
  )
}
