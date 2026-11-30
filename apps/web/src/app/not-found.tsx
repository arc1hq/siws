import * as stylex from "@stylexjs/stylex"
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowLeft"
import { color, leading, space, text, tracking } from "@ui/theme/tokens.stylex"
import { HomeShell } from "@/components/home/home-page"
import { LinkButton } from "@/components/link-button"

const s = stylex.create({
  intro: { display: "flex", flexDirection: "column", gap: space.s3, paddingBlock: space.s24 },
  title: { fontSize: text.xl3, lineHeight: leading.xl3, fontWeight: 600, letterSpacing: tracking.tight },
  lede: { fontSize: text.base, lineHeight: leading.base, color: color.mutedForeground },
  actions: { display: "flex", alignItems: "center", gap: space.s2, marginBlockStart: space.s3 },
})

export default function NotFound() {
  return (
    <HomeShell>
      <section {...stylex.props(s.intro)}>
        <h1 {...stylex.props(s.title)}>Page not found</h1>
        <p {...stylex.props(s.lede)}>The page you’re looking for doesn’t exist or has moved.</p>
        <div {...stylex.props(s.actions)}>
          <LinkButton href="/" size="sm" iconPosition="start">
            <ArrowLeftIcon aria-hidden />
            Home
          </LinkButton>
          <LinkButton href="/docs/what-is-siws" size="sm" variant="ghost">
            Documentation
          </LinkButton>
        </div>
      </section>
    </HomeShell>
  )
}
