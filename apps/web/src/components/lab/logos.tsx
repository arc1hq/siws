import * as stylex from "@stylexjs/stylex"
import { color } from "@ui/theme/tokens.stylex"
import { accent } from "@/styles/shell.stylex"

const s = stylex.create({
  svg: { display: "block", flexShrink: 0 },
  ink: { fill: color.foreground },
  inkStroke: { stroke: color.foreground, fill: "none" },
  key: { fill: accent.seal },
  keyStroke: { stroke: accent.seal, fill: "none" },
  bg: { fill: color.background },
  bgStroke: { stroke: color.background, fill: "none" },
})

type MarkProps = { size?: number }

const overlap = "M13 9H15V11A4 4 0 0 1 11 15H9V13A4 4 0 0 1 13 9Z"

export function MarkOverlap({ size = 20 }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden {...stylex.props(s.svg)}>
      <path fillRule="evenodd" d={`M6 2h5a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z${overlap}`} {...stylex.props(s.ink)} />
      <path fillRule="evenodd" d={`M13 9h5a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4h-5a4 4 0 0 1-4-4v-5a4 4 0 0 1 4-4z${overlap}`} {...stylex.props(s.key)} />
    </svg>
  )
}

/** Seal: a solid disc with a signature stroke running through it. */
export function MarkSeal({ size = 20 }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden {...stylex.props(s.svg)}>
      <circle cx="12" cy="12" r="10" {...stylex.props(s.ink)} />
      <path d="M6.5 13.5c1.6-3 3-4.4 3.8-3.6.9.9-1.6 4.6-.6 5.1 1 .5 2.6-3.7 3.7-3.2.9.4.2 2.4 1.1 2.6.8.2 1.6-.9 3-2.4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...stylex.props(s.bgStroke)} />
      <circle cx="18.2" cy="6.2" r="2.6" {...stylex.props(s.key)} />
    </svg>
  )
}

/** Bracket: a message card with a check — "a message, verified". */
export function MarkBracket({ size = 20 }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden {...stylex.props(s.svg)}>
      <path d="M8 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h2" strokeWidth="2.4" strokeLinecap="round" {...stylex.props(s.inkStroke)} />
      <path d="M16 3h2a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-2" strokeWidth="2.4" strokeLinecap="round" {...stylex.props(s.inkStroke)} />
      <path d="M8 12.5l2.7 2.7L16 9.6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...stylex.props(s.keyStroke)} />
    </svg>
  )
}

/** Signed: a message block (three text lines) whose last line is the signature. */
export function MarkSigned({ size = 20 }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden {...stylex.props(s.svg)}>
      <rect x="2" y="2" width="20" height="20" rx="5.5" {...stylex.props(s.ink)} />
      <rect x="6" y="6.6" width="12" height="2" rx="1" {...stylex.props(s.bg)} />
      <rect x="6" y="10.6" width="8" height="2" rx="1" {...stylex.props(s.bg)} />
      <path d="M6 16.6c1.2-1.3 2.1-1.5 2.6-.7.5.8 1.1.8 1.8 0 .7-.8 1.4-.8 2 0 .5.6 1 .7 1.6.3" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...stylex.props(s.keyStroke)} />
    </svg>
  )
}

/** Keyhole: rounded tile with a keyhole cut out. */
export function MarkKeyhole({ size = 20 }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden {...stylex.props(s.svg)}>
      <path
        fillRule="evenodd"
        d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zM12 6.5a3 3 0 0 0-1.4 5.65L9.8 17.5h4.4l-.8-5.35A3 3 0 0 0 12 6.5z"
        {...stylex.props(s.ink)}
      />
      <circle cx="12" cy="9.5" r="1.3" {...stylex.props(s.key)} />
    </svg>
  )
}

/** Monogram: geometric S built from two offset rounded strokes. */
export function MarkMonogram({ size = 20 }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden {...stylex.props(s.svg)}>
      <rect x="2" y="2" width="20" height="20" rx="6" {...stylex.props(s.ink)} />
      <path d="M16 8.2H10.2a2 2 0 0 0 0 4h3.6a2 2 0 0 1 0 4H8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...stylex.props(s.bgStroke)} />
      <circle cx="16.2" cy="16.2" r="1.5" {...stylex.props(s.key)} />
    </svg>
  )
}

export const marks = {
  overlap: MarkOverlap,
  seal: MarkSeal,
  bracket: MarkBracket,
  signed: MarkSigned,
  keyhole: MarkKeyhole,
  monogram: MarkMonogram,
} as const

export type MarkName = keyof typeof marks
