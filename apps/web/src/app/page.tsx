import Link from "next/link"
import * as stylex from "@stylexjs/stylex"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, font, leading, space, text } from "@ui/theme/tokens.stylex"
import { CodeTabs } from "@/components/home/code-tabs"
import { Highlight } from "@/components/home/highlight"
import { CardLink, HomeShell, InstallPill, homeStyles as h } from "@/components/home/home-page"
import { MessageSpecimen } from "@/components/home/message-specimen"
import { LinkButton } from "@/components/link-button"
import { siteConfig } from "@/lib/site"
import { accent } from "@/styles/shell.stylex"

const authCode = `import { betterAuth } from "better-auth"
import { siws } from "@siws/better-auth"

export const auth = betterAuth({
  baseURL: "https://example.com",
  database, // nonces, users and sessions are stored here
  plugins: [siws({ statement: "Sign in to Example" })],
})

// then: npx @better-auth/cli migrate`

const clientCode = `import bs58 from "bs58"
import { createAuthClient } from "better-auth/client"
import { siwsClient } from "@siws/better-auth/client"

const auth = createAuthClient({ plugins: [siwsClient()] })

// 1. Issue: the server returns a message with a fresh nonce
const { data, error } = await auth.siws.getNonce({ address, cluster: "mainnet-beta" })
if (error || !data) throw error

// 2. Sign: the wallet signs the exact message string
const signature = await wallet.signMessage(new TextEncoder().encode(data.message))

// 3. Verify: checks signature, domain, nonce and cluster
await auth.siws.verify({
  message: data.message,
  signature: bs58.encode(signature),
  address,
  cluster: "mainnet-beta",
})`

const serverCode = `import { SiwsMessageBuilder, generateNonce, verifySignature } from "@siws/core"

// GET /nonce?address=...
const nonce = generateNonce()
await nonces.save(address, nonce, { ttl: 300 })

const message = new SiwsMessageBuilder()
  .domain("example.com")
  .address(address)
  .statement("Sign in to Example")
  .uri("https://example.com/auth")
  .nonce(nonce)
  .issuedAt(new Date())
  .expirationTime(new Date(Date.now() + 5 * 60_000))
  .cluster("mainnet-beta")
  .build()

return { message: message.toMessage() }

// POST /verify { message, signature, address }
const nonce = await nonces.consume(address)
if (!nonce) return unauthorized("INVALID_OR_EXPIRED_NONCE")

const result = await verifySignature(message, signature, address, {
  domain: "example.com",
  nonce,
})
if (!result.success) return unauthorized(result.error.code)
if (result.data.cluster !== "mainnet-beta") return unauthorized("CLUSTER_MISMATCH")`

const tabs = [
  { name: "auth.ts", code: authCode },
  { name: "client.ts", code: clientCode },
  { name: "core.ts", code: serverCode },
].map((tab) => ({ ...tab, highlighted: <Highlight code={tab.code} /> }))

const steps = [
  { n: "01", title: "Issue", who: "server", text: "Build a message with a fresh nonce, bound to your domain and cluster." },
  { n: "02", title: "Sign", who: "wallet", text: "The user reads exactly what they approve and signs it once." },
  { n: "03", title: "Verify", who: "server", text: "Check the Ed25519 signature, domain and nonce, then start a session." },
]

const guarantees = [
  { title: "Readable", text: "Users see plain text in their wallet, not a hex blob." },
  { title: "Replay-proof", text: "Each nonce is accepted once. The better-auth plugin stores and expires them for you." },
  { title: "Domain-bound", text: "Servers reject messages issued for another domain." },
  { title: "Strict parsing", text: "One canonical format. Unknown or duplicate lines fail." },
  { title: "Cluster-aware", text: "The cluster is signed in. The plugin rejects mismatches; with core, check result.data.cluster." },
  { title: "Specified", text: "A written grammar and test vectors, so any language can implement it." },
]

const s = stylex.create({
  hero: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [breakpoints.lg]: "minmax(0, 1fr) minmax(0, 30rem)" },
    alignItems: "center",
    gap: { default: space.s10, [breakpoints.lg]: space.s16 },
    paddingBlockStart: { default: space.s10, [breakpoints.md]: space.s16 },
  },
  intro: { display: "flex", flexDirection: "column", gap: space.s5, maxWidth: "34rem" },
  eyebrow: {
    fontFamily: font.mono,
    fontSize: text.xs,
    lineHeight: leading.xs,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    color: color.mutedForeground,
  },
  title: {
    fontSize: "clamp(2.5rem, 1.6rem + 3.6vw, 3.75rem)",
    lineHeight: 1.02,
    fontWeight: 600,
    letterSpacing: "-0.035em",
    textWrap: "balance",
  },
  lede: { fontSize: text.lg, lineHeight: leading.lg, color: color.mutedForeground, textWrap: "pretty" },
  actions: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: space.s2, marginBlockStart: space.s1 },
  trust: { fontSize: text.sm, lineHeight: leading.sm, color: color.mutedForeground },
  steps: {
    display: "grid",
    gridTemplateColumns: { default: "1fr", [breakpoints.md]: "repeat(3, 1fr)" },
    gap: { default: space.s6, [breakpoints.md]: space.s8 },
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  step: {
    display: "flex",
    flexDirection: "column",
    gap: space.s1_5,
    paddingBlockStart: space.s4,
    borderBlockStartWidth: 1,
    borderBlockStartStyle: "solid",
    borderBlockStartColor: color.border,
  },
  stepHead: { display: "flex", alignItems: "baseline", gap: space.s2 },
  stepN: { fontFamily: font.mono, fontSize: text.xs, color: accent.ink },
  stepTitle: { fontSize: text.base, lineHeight: leading.base, fontWeight: 600 },
  who: { marginInlineStart: "auto", fontFamily: font.mono, fontSize: text.xs, color: color.mutedForeground },
  stepText: { fontSize: text.sm, lineHeight: leading.sm, color: color.mutedForeground, textWrap: "pretty" },
  build: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [breakpoints.lg]: "minmax(0, 20rem) minmax(0, 1fr)" },
    alignItems: "start",
    gap: { default: space.s6, [breakpoints.lg]: space.s12 },
  },
  aside: {
    display: "flex",
    flexDirection: "column",
    gap: space.s5,
    position: { default: "static", [breakpoints.lg]: "sticky" },
    top: space.s8,
  },
  sr: {
    position: "absolute",
    width: 1,
    height: 1,
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
  cards: { display: "flex", flexDirection: "column", gap: space.s2 },
  grid: {
    display: "grid",
    gridTemplateColumns: { default: "1fr", [breakpoints.sm]: "1fr 1fr", [breakpoints.lg]: "repeat(3, 1fr)" },
    columnGap: space.s8,
    rowGap: space.s6,
    margin: 0,
  },
  item: { display: "flex", flexDirection: "column", gap: space.s1 },
  itemTitle: { fontSize: text.sm, lineHeight: leading.sm, fontWeight: 600 },
  itemText: { margin: 0, fontSize: text.sm, lineHeight: leading.sm, color: color.mutedForeground, textWrap: "pretty" },
  start: {
    display: "grid",
    gridTemplateColumns: { default: "1fr", [breakpoints.md]: "repeat(3, 1fr)" },
    gap: space.s2,
  },
})

export default function Home() {
  return (
    <HomeShell>
      <section {...stylex.props(s.hero)}>
        <div {...stylex.props(s.intro)}>
          <span {...stylex.props(s.eyebrow)}>Open standard · MIT · v{siteConfig.version}</span>
          <h1 {...stylex.props(s.title)}>Sign in with Solana</h1>
          <p {...stylex.props(s.lede)}>
            Wallet login without a transaction. Your server issues a readable message, the wallet signs it once,
            and you verify the signature. No fees, nothing on-chain.
          </p>
          <div {...stylex.props(s.actions)}>
            <LinkButton href="/docs/installation" size="lg" iconPosition="end">
              Get started
              <ArrowRightIcon aria-hidden />
            </LinkButton>
            <InstallPill />
          </div>
          <p {...stylex.props(s.trust)}>
            Modeled on EIP-4361 (Sign-In with Ethereum).{" "}
            <Link href="/docs/specification" {...stylex.props(h.textLink)}>
              Read the specification
            </Link>
          </p>
        </div>
        <MessageSpecimen />
      </section>

      <section aria-labelledby="how" {...stylex.props(h.section)}>
        <div {...stylex.props(h.sectionHead)}>
          <span {...stylex.props(h.kicker)}>How it works</span>
          <h2 id="how" {...stylex.props(h.h2)}>
            One message, one signature
          </h2>
        </div>
        <ol {...stylex.props(s.steps)}>
          {steps.map((step) => (
            <li key={step.n} {...stylex.props(s.step)}>
              <div {...stylex.props(s.stepHead)}>
                <span {...stylex.props(s.stepN)}>{step.n}</span>
                <span {...stylex.props(s.stepTitle)}>{step.title}</span>
                <span {...stylex.props(s.who)}>
                  <span {...stylex.props(s.sr)}>on the </span>
                  {step.who}
                </span>
              </div>
              <p {...stylex.props(s.stepText)}>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="build" {...stylex.props(h.section)}>
        <div {...stylex.props(s.build)}>
          <div {...stylex.props(s.aside)}>
            <div {...stylex.props(h.sectionHead)}>
              <span {...stylex.props(h.kicker)}>What you write</span>
              <h2 id="build" {...stylex.props(h.h2)}>
                Two endpoints and a signature
              </h2>
              <p {...stylex.props(h.body)}>
                Add the better-auth plugin for nonce storage and sessions out of the box, or use the core
                library with any backend.
              </p>
            </div>
            <nav aria-label="Packages" {...stylex.props(s.cards)}>
              <CardLink href="/docs/packages/better-auth" name="@siws/better-auth" mono>
                Drop-in plugin for better-auth.
              </CardLink>
              <CardLink href="/docs/packages/core" name="@siws/core" mono>
                Build, parse and verify messages anywhere.
              </CardLink>
            </nav>
          </div>
          <CodeTabs tabs={tabs} label="Example code" />
        </div>
      </section>

      <section aria-labelledby="get" {...stylex.props(h.section)}>
        <div {...stylex.props(h.sectionHead)}>
          <span {...stylex.props(h.kicker)}>What you get</span>
          <h2 id="get" {...stylex.props(h.h2)}>
            Built-in protections
          </h2>
        </div>
        <dl {...stylex.props(s.grid)}>
          {guarantees.map((g) => (
            <div key={g.title} {...stylex.props(s.item)}>
              <dt {...stylex.props(s.itemTitle)}>{g.title}</dt>
              <dd {...stylex.props(s.itemText)}>{g.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="start" {...stylex.props(h.section)}>
        <div {...stylex.props(h.sectionHead)}>
          <span {...stylex.props(h.kicker)}>Next</span>
          <h2 id="start" {...stylex.props(h.h2)}>
            Start building
          </h2>
        </div>
        <div {...stylex.props(s.start)}>
          <CardLink href="/docs/installation" name="Installation">
            Add SIWS to your app in a few minutes.
          </CardLink>
          <CardLink href="/docs/specification" name="Specification">
            Message format, grammar and test vectors.
          </CardLink>
          <CardLink href="/docs/packages/better-auth" name="better-auth guide">
            Configuration, endpoints and error codes.
          </CardLink>
        </div>
      </section>
    </HomeShell>
  )
}
