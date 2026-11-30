import * as stylex from "@stylexjs/stylex"
import { color, font, radius, space, text } from "@ui/theme/tokens.stylex"
import { marks } from "@/components/lab/logos"

const s = stylex.create({
  page: { maxWidth: "60rem", marginInline: "auto", padding: space.s8, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: space.s4 },
  card: { display: "flex", flexDirection: "column", gap: space.s5, padding: space.s6, borderRadius: radius.xl2, boxShadow: `inset 0 0 0 1px ${color.border}` },
  name: { fontFamily: font.mono, fontSize: text.xs, color: color.mutedForeground },
  sizes: { display: "flex", alignItems: "flex-end", gap: space.s5 },
  word: { display: "flex", alignItems: "center", gap: space.s2, fontWeight: 600, fontSize: text.lg, letterSpacing: "-0.025em" },
  invert: { display: "flex", gap: space.s3 },
  chip: { display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: radius.lg },
})

export default function Logos() {
  return (
    <main {...stylex.props(s.page)}>
      {Object.entries(marks).map(([name, Mark], i) => (
        <section key={name} {...stylex.props(s.card)}>
          <span {...stylex.props(s.name)}>L{i} · {name}</span>
          <div {...stylex.props(s.sizes)}>
            <Mark size={64} />
            <Mark size={32} />
            <Mark size={16} />
          </div>
          <span {...stylex.props(s.word)}>
            <Mark size={22} /> siws
          </span>
          <div {...stylex.props(s.invert)}>
            <span className="light" {...stylex.props(s.chip)} style={{ background: "#fbfcfe", boxShadow: "inset 0 0 0 1px #0001" }}><Mark size={20} /></span>
            <span className="dark" {...stylex.props(s.chip)} style={{ background: "#0b0d12" }}><Mark size={20} /></span>
          </div>
        </section>
      ))}
    </main>
  )
}
