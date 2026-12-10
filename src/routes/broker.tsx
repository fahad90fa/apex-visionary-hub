import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ShieldCheck,
  Zap,
  Globe2,
  BarChart3,
  CheckCircle2,
  ArrowUpRight,
  Headphones,
  BadgeCheck,
  UserCheck,
  Wallet,
  MonitorSmartphone,
  MessageCircle,
  Rocket,
  Layers,
  Lock,
  Info,
  AlertTriangle,
  Star,
  Trophy,
} from "lucide-react";
import { PageHero } from "../components/PageHero";
import { Reveal } from "./index";

const WHATSAPP_HELP =
  "https://api.whatsapp.com/send/?phone=923166513780&text=" +
  encodeURIComponent("Hi Apex team, I want help opening a broker account.") +
  "&type=phone_number&app_absent=0";

type Broker = {
  id: string;
  rank: number;
  rating: number;
  scores: { label: string; value: number }[];
  verdict: string;
  name: ReactNode;
  plainName: string;
  tagline: string;
  description: string;
  founded: string;
  hq: string;
  regulation: string;
  pricing: string;
  platforms: string[];
  markets: string;
  leverage: string;
  support: string;
  bestFor: string;
  stats: { value: string; label: string }[];
  highlights: string[];
  href: string;
  accent: string;
  Icon: typeof Globe2;
};

const brokers: Broker[] = [
  {
    id: "ic-markets",
    rank: 1,
    rating: 4.8,
    scores: [
      { label: "Spreads & fees", value: 4.9 },
      { label: "Execution speed", value: 4.9 },
      { label: "Regulation & trust", value: 4.8 },
      { label: "Platforms & tools", value: 4.7 },
      { label: "Market range", value: 4.4 },
      { label: "Beginner support", value: 4.6 },
    ],
    verdict:
      "Our #1 pick and the broker our mentors trade on every day. Unbeatable raw spreads and execution for scalping, day trading and expert advisors.",
    name: (
      <>
        IC <span className="text-gold">Markets</span>
      </>
    ),
    plainName: "IC Markets",
    tagline: "Raw-spread pricing built for scalpers and algorithmic traders.",
    description:
      "One of the world's largest forex and CFD brokers by trading volume. Deep liquidity, institutional-grade raw spreads and lightning execution make it the platform our mentors run live sessions on.",
    founded: "2007",
    hq: "Sydney, Australia",
    regulation: "ASIC · CySEC · FSA · SCB",
    pricing: "Raw spreads from 0.0 pips + low commission",
    platforms: ["MetaTrader 4", "MetaTrader 5", "cTrader", "TradingView"],
    markets: "2,250+ instruments",
    leverage: "Up to 1:500*",
    support: "24/7 multilingual",
    bestFor: "Scalping, day trading & expert advisors",
    stats: [
      { value: "0.0", label: "Pips raw spreads from" },
      { value: "<40ms", label: "Average execution" },
      { value: "2,250+", label: "Tradable instruments" },
      { value: "1:500", label: "Max leverage*" },
    ],
    highlights: [
      "Regulated by ASIC, CySEC, FSA and SCB",
      "True raw-spread accounts with deep institutional liquidity",
      "No restrictions on scalping, hedging or expert advisors",
      "Fee-free deposits with local funding options",
    ],
    href: "https://ic.com/?camp=95898",
    accent: "#d4a84c",
    Icon: Globe2,
  },
  {
    id: "blackbull",
    rank: 2,
    rating: 4.6,
    scores: [
      { label: "Spreads & fees", value: 4.5 },
      { label: "Execution speed", value: 4.6 },
      { label: "Regulation & trust", value: 4.4 },
      { label: "Platforms & tools", value: 4.8 },
      { label: "Market range", value: 4.9 },
      { label: "Beginner support", value: 4.6 },
    ],
    verdict:
      "A very close #2. The widest choice of markets of any broker we recommend, plus built-in copy trading, making it ideal for multi-asset and longer-term traders.",
    name: (
      <>
        BlackBull <span className="text-gold-light">Markets</span>
      </>
    ),
    plainName: "BlackBull Markets",
    tagline: "Award-winning ECN broker with one of the widest market ranges anywhere.",
    description:
      "A New Zealand-based ECN broker that pairs raw institutional pricing with a huge choice of markets, copy trading and every major platform, so you can grow from your first lot to a diversified portfolio.",
    founded: "2014",
    hq: "Auckland, New Zealand",
    regulation: "FMA (New Zealand) · FSA",
    pricing: "ECN spreads from 0.0 pips, tiered accounts",
    platforms: ["MetaTrader 4", "MetaTrader 5", "cTrader", "TradingView", "Copy Trading"],
    markets: "26,000+ instruments",
    leverage: "Up to 1:500*",
    support: "24/7 multilingual",
    bestFor: "Multi-asset trading & copy trading",
    stats: [
      { value: "0.0", label: "Pips ECN spreads from" },
      { value: "26,000+", label: "Tradable instruments" },
      { value: "1:500", label: "Max leverage*" },
      { value: "24/7", label: "Customer support" },
    ],
    highlights: [
      "Regulated by the New Zealand FMA and the FSA",
      "ECN Standard, Prime and Institutional account tiers",
      "Forex, stocks, indices, commodities and crypto under one login",
      "Built-in copy trading to follow proven strategies",
    ],
    href: "https://blackbull.com/en/live-account/?cmp=1l9l7f4l&refid=8455",
    accent: "#f0d080",
    Icon: Zap,
  },
];

const steps = [
  {
    Icon: Rocket,
    title: "Open your live account",
    text: "Use the Apex button for your chosen broker so your account is linked to the academy. Registration takes about five minutes.",
  },
  {
    Icon: UserCheck,
    title: "Verify your identity",
    text: "Upload your CNIC or passport plus a proof of address. Most verifications are approved within one business day.",
  },
  {
    Icon: Wallet,
    title: "Fund your account",
    text: "Deposit using a local-friendly method, then start small. Our risk-management rules apply from your very first trade.",
  },
  {
    Icon: MonitorSmartphone,
    title: "Install & join the floor",
    text: "Set up MT4, MT5 or cTrader, log in with your new credentials and join the Apex live sessions with the same charts our mentors use.",
  },
];

const benefits = [
  {
    Icon: Headphones,
    title: "Mentor-guided setup",
    text: "Our team walks you through registration, verification, deposits and platform installation over WhatsApp.",
  },
  {
    Icon: BarChart3,
    title: "Identical trading conditions",
    text: "The spreads, execution and charts you see in our live sessions are exactly what you get in your own account.",
  },
  {
    Icon: Lock,
    title: "Your capital stays with the broker",
    text: "Apex never holds client funds. Your money sits with a regulated broker under its client-money protections.",
  },
];

const faqs = [
  {
    q: "Why do I need a broker to learn with Apex?",
    a: "Apex Forex Academy teaches you how to trade; the broker is where your trades are executed and where your capital is held. Both of our partner brokers are regulated and let you practise on a demo account before you go live.",
  },
  {
    q: "Which broker should I choose?",
    a: "IC Markets is our pick for scalping, day trading and expert advisors thanks to raw spreads and sub-40ms execution. BlackBull Markets suits traders who want the widest range of markets and built-in copy trading. Both are beginner-friendly, and our mentors will help you decide.",
  },
  {
    q: "Can I open an account from Pakistan?",
    a: "Yes. Both brokers serve international clients through their global entities. You will need a valid CNIC or passport and a recent proof of address, and our team can guide you through every step.",
  },
  {
    q: "Does opening through the Apex link cost me anything?",
    a: "No. You receive the broker's standard pricing and conditions. Apex may receive a referral commission from the broker, which helps us keep our community content free.",
  },
];

export const Route = createFileRoute("/broker")({
  head: () => ({
    meta: [
      { title: "Recommended Forex Brokers — IC Markets & BlackBull | Apex Forex Academy" },
      {
        name: "description",
        content:
          "Open a live trading account with the regulated brokers Apex Forex Academy mentors trade with: IC Markets and BlackBull Markets. Raw spreads, fast execution, MT4, MT5, cTrader & TradingView, with mentor-guided setup.",
      },
      {
        name: "keywords",
        content:
          "best forex broker Pakistan, IC Markets account, BlackBull Markets account, ECN forex broker, raw spread broker, MT5 broker Pakistan, open forex account",
      },
      { property: "og:title", content: "Recommended Forex Brokers — Apex Forex Academy" },
      {
        property: "og:description",
        content: "Trade with the regulated brokers our mentors use: IC Markets and BlackBull Markets, with Apex-guided onboarding.",
      },
      { property: "og:url", content: "https://www.apexacademypk.com/broker" },
    ],
    links: [{ rel: "canonical", href: "https://www.apexacademypk.com/broker" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(f => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Apex Forex Academy recommended brokers",
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          itemListElement: [...brokers]
            .sort((a, b) => a.rank - b.rank)
            .map(b => ({
              "@type": "ListItem",
              position: b.rank,
              name: b.plainName,
              url: b.href,
            })),
        }),
      },
    ],
  }),
  component: BrokerPage,
});

function BrokerPage() {
  return (
    <>
      <PageHero
        badge="Trusted Trading Partners"
        title={
          <>
            Trade with our <span className="text-gradient">recommended brokers</span>
          </>
        }
        subtitle="Open your live account with the regulated brokers our mentors trade with every day. Tight spreads, fast execution and Apex-guided onboarding from your first click."
      >
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {[
            { Icon: ShieldCheck, label: "Regulated brokers" },
            { Icon: Zap, label: "Raw ECN pricing" },
            { Icon: Layers, label: "MT4 · MT5 · cTrader · TradingView" },
          ].map(b => (
            <span
              key={b.label}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-sub text-xs font-semibold text-silver"
            >
              <b.Icon size={14} className="text-gold" />
              {b.label}
            </span>
          ))}
        </div>
      </PageHero>

      {/* Broker panels */}
      <section className="relative py-12">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {brokers.map((b, i) => (
              <Reveal key={b.id} delay={i * 120}>
                <BrokerCard broker={b} />
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center font-sub text-xs text-muted-foreground/80">
            *Maximum leverage depends on the broker entity, account type and your country of residence.
          </p>
        </div>
      </section>

      {/* Rankings */}
      <section className="relative py-16">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <div className="text-center">
              <span className="font-sub text-[11px] font-bold uppercase tracking-[0.15em] text-gold">Apex broker rankings</span>
              <h2 className="mt-3 font-display text-3xl font-black sm:text-4xl">
                How our mentors <span className="text-gradient">rank them</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl font-sub text-sm text-muted-foreground sm:text-base">
                Scored out of 5 across the six things that matter most to a new trader, based on daily use in our live sessions.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {[...brokers]
              .sort((a, b) => a.rank - b.rank)
              .map((b, i) => (
                <Reveal key={b.id} delay={i * 120}>
                  <RankingCard broker={b} />
                </Reveal>
              ))}
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center font-sub text-xs text-muted-foreground/80">
            Scores are the Apex mentoring team's own assessment from daily use in live sessions and are reviewed periodically. They are
            not independent reviews.
          </p>
        </div>
      </section>

      {/* Comparison */}
      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <div className="text-center">
              <span className="font-sub text-[11px] font-bold uppercase tracking-[0.15em] text-gold">Side by side</span>
              <h2 className="mt-3 font-display text-3xl font-black sm:text-4xl">
                Compare our <span className="text-gradient">partner brokers</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl font-sub text-sm text-muted-foreground sm:text-base">
                Both brokers are approved by our mentors. Use this overview to pick the one that fits your trading style.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-10 overflow-hidden rounded-2xl border border-white/5 bg-[rgba(5,15,40,0.6)] backdrop-blur-xl">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse font-sub text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="px-6 py-5 text-left text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Feature</th>
                      {brokers.map(b => (
                        <th key={b.id} className="px-6 py-5 text-left font-display text-lg font-black text-white">
                          {b.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(
                      [
                        ["Apex rank", (b: Broker) => `#${b.rank}`],
                        ["Mentor rating", (b: Broker) => `${b.rating.toFixed(1)} / 5`],
                        ["Founded", (b: Broker) => b.founded],
                        ["Headquarters", (b: Broker) => b.hq],
                        ["Regulation", (b: Broker) => b.regulation],
                        ["Pricing", (b: Broker) => b.pricing],
                        ["Platforms", (b: Broker) => b.platforms.join(", ")],
                        ["Markets", (b: Broker) => b.markets],
                        ["Max leverage", (b: Broker) => b.leverage],
                        ["Support", (b: Broker) => b.support],
                        ["Best for", (b: Broker) => b.bestFor],
                      ] as const
                    ).map(([label, pick], i) => (
                      <tr key={label} className={`border-b border-white/5 ${i % 2 === 0 ? "bg-white/[0.015]" : ""}`}>
                        <th scope="row" className="px-6 py-4 text-left font-semibold text-silver">
                          {label}
                        </th>
                        {brokers.map(b => (
                          <td key={b.id} className="px-6 py-4 text-muted-foreground">
                            {pick(b)}
                          </td>
                        ))}
                      </tr>
                    ))}
                    <tr>
                      <th scope="row" className="px-6 py-5 text-left font-semibold text-silver">
                        Open account
                      </th>
                      {brokers.map(b => (
                        <td key={b.id} className="px-6 py-5">
                          <a
                            href={b.href}
                            target="_blank"
                            rel="noopener noreferrer sponsored"
                            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold transition-colors hover:bg-gold hover:text-navy"
                          >
                            {b.plainName} <ArrowUpRight size={14} />
                          </a>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Steps */}
      <section className="relative py-16">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <div className="text-center">
              <span className="font-sub text-[11px] font-bold uppercase tracking-[0.15em] text-gold">Getting started</span>
              <h2 className="mt-3 font-display text-3xl font-black sm:text-4xl">
                From sign-up to <span className="text-gradient">first trade</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl font-sub text-sm text-muted-foreground sm:text-base">
                Four simple steps. Our team is on WhatsApp at every one of them.
              </p>
            </div>
          </Reveal>

          <div className="relative mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute inset-x-[12%] top-10 hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent lg:block" />
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <article className="relative h-full rounded-2xl border border-white/5 bg-[rgba(5,15,40,0.6)] p-7 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-gold/30">
                  <div className="relative mx-auto grid h-20 w-20 place-items-center rounded-2xl border border-gold/40 bg-gold/10 shadow-[0_0_28px_rgba(212,168,76,0.35)]">
                    <s.Icon size={30} className="text-gold" />
                    <span className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-r from-gold to-gold-light font-display text-sm font-black text-navy">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-center font-display text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-3 text-center font-sub text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why through Apex */}
      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <Reveal>
                <span className="font-sub text-[11px] font-bold uppercase tracking-[0.15em] text-gold">Why open through Apex</span>
                <h2 className="mt-3 font-display text-3xl font-black sm:text-4xl">
                  Same broker. <span className="text-gradient">More support.</span>
                </h2>
                <p className="mt-4 font-sub text-sm leading-relaxed text-muted-foreground sm:text-base">
                  You get the broker's standard conditions plus the Apex team beside you. We help you set up correctly, avoid
                  costly beginner mistakes and plug straight into our live trading floor.
                </p>
                <a
                  href={WHATSAPP_HELP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 font-sub text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-gold/50 hover:text-gold"
                >
                  <MessageCircle size={16} className="text-gold" /> Ask a mentor on WhatsApp
                </a>
              </Reveal>
            </div>
            <div className="grid gap-5 lg:col-span-3">
              {benefits.map((b, i) => (
                <Reveal key={b.title} delay={i * 100}>
                  <div className="flex gap-5 rounded-2xl border border-white/5 bg-[rgba(5,15,40,0.6)] p-6 backdrop-blur-xl transition-all duration-500 hover:border-gold/30">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-gold/30 bg-gold/10">
                      <b.Icon size={22} className="text-gold" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-white">{b.title}</h3>
                      <p className="mt-1.5 font-sub text-sm leading-relaxed text-muted-foreground">{b.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-16">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <Reveal>
            <div className="text-center">
              <span className="font-sub text-[11px] font-bold uppercase tracking-[0.15em] text-gold">FAQ</span>
              <h2 className="mt-3 font-display text-3xl font-black sm:text-4xl">
                Broker <span className="text-gradient">questions</span>
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 space-y-4">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 80}>
                <details className="group rounded-2xl border border-white/5 bg-[rgba(5,15,40,0.6)] backdrop-blur-xl open:border-gold/30">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display text-base font-bold text-white [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold/40 text-gold transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="px-6 pb-6 font-sub text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-12">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-[rgba(5,15,40,0.7)] px-8 py-12 text-center backdrop-blur-xl lg:px-16">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,168,76,0.22),transparent_60%)]" />
              <div className="relative">
                <BadgeCheck size={36} className="mx-auto text-gold" />
                <h2 className="mt-4 font-display text-3xl font-black sm:text-4xl">
                  Ready to <span className="text-gradient">trade live?</span>
                </h2>
                <p className="mx-auto mt-4 max-w-2xl font-sub text-sm text-muted-foreground sm:text-base">
                  Choose your broker below. Both buttons open the broker's secure registration page in a new tab.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  {brokers.map(b => (
                    <a
                      key={b.id}
                      href={b.href}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-7 py-3.5 font-sub text-xs font-bold uppercase tracking-[0.18em] text-navy shadow-[0_0_24px_rgba(212,168,76,0.45)] transition-transform hover:scale-105 sm:w-auto"
                    >
                      Open {b.plainName} account <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Disclosure */}
      <section className="relative pb-4 pt-8">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-5">
              <Info size={18} className="mt-0.5 shrink-0 text-gold" />
              <p className="font-sub text-xs leading-relaxed text-muted-foreground">
                <span className="font-bold text-silver">Partner disclosure.</span> Apex Forex Academy may receive a referral
                commission from the broker when you open and fund an account through the links on this page, at no additional
                cost to you. This helps us keep our community content free.
              </p>
            </div>
            <div className="flex gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-5">
              <AlertTriangle size={18} className="mt-0.5 shrink-0 text-gold" />
              <p className="font-sub text-xs leading-relaxed text-muted-foreground">
                <span className="font-bold text-silver">Risk warning.</span> Trading forex and CFDs on margin carries a high
                level of risk and may not be suitable for all investors. You could lose more than your initial deposit. Apex
                Forex Academy provides education only, not investment advice. Broker conditions are published by each broker and
                may change; always confirm current terms on the broker's website.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function BrokerCard({ broker }: { broker: Broker }) {
  const { Icon } = broker;
  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-[rgba(5,15,40,0.65)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2"
      onMouseEnter={e => (e.currentTarget.style.boxShadow = `0 28px 70px ${broker.accent}2e, 0 0 0 1px ${broker.accent}66`)}
      onMouseLeave={e => (e.currentTarget.style.boxShadow = "")}
    >
      <div className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${broker.accent}, #f0d080, ${broker.accent})` }} />
      <div
        className="pointer-events-none absolute inset-0 opacity-60 transition-opacity group-hover:opacity-100"
        style={{ background: `radial-gradient(circle at 15% 0%, ${broker.accent}22, transparent 55%)` }}
      />

      <div className="relative flex flex-1 flex-col p-8 lg:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-sub text-[10px] font-bold uppercase tracking-[0.2em] ${
              broker.rank === 1
                ? "bg-gradient-to-r from-gold to-gold-light text-navy shadow-[0_0_18px_rgba(212,168,76,0.5)]"
                : "border border-silver/40 bg-silver/10 text-silver"
            }`}
          >
            <Trophy size={12} /> #{broker.rank} Apex pick
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 font-sub text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
            <BadgeCheck size={12} /> Partner Broker
          </span>
        </div>
        <div className="mt-5 flex items-center gap-4">
          <div
            className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border bg-navy"
            style={{ borderColor: `${broker.accent}66`, boxShadow: `0 0 28px ${broker.accent}44` }}
          >
            <Icon size={30} style={{ color: broker.accent }} />
          </div>
          <div>
            <h2 className="font-display text-2xl font-black tracking-tight text-white sm:text-3xl">{broker.name}</h2>
            <p className="mt-1 font-sub text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Est. {broker.founded} · {broker.hq}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
          <Stars value={broker.rating} size={16} />
          <span className="font-display text-base font-black text-white">
            {broker.rating.toFixed(1)}
            <span className="text-muted-foreground"> / 5</span>
          </span>
          <span className="font-sub text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">Apex mentor rating</span>
        </div>

        <p className="mt-7 font-display text-lg font-bold leading-snug text-silver">{broker.tagline}</p>
        <p className="mt-3 font-sub text-sm leading-relaxed text-muted-foreground">{broker.description}</p>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          {broker.stats.map(s => (
            <div key={s.label} className="rounded-xl border border-white/5 bg-white/[0.03] px-3 py-4 text-center">
              <div className="font-display text-xl font-black text-white xl:text-2xl">{s.value}</div>
              <div className="mt-1 font-sub text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        <ul className="mt-7 space-y-3">
          {broker.highlights.map(h => (
            <li key={h} className="flex items-start gap-3 font-sub text-sm text-silver/90">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" style={{ color: broker.accent }} />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7">
          <p className="font-sub text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Platforms</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {broker.platforms.map(p => (
              <span key={p} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-sub text-xs font-semibold text-silver">
                {p}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-auto pt-8">
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={broker.href}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-6 py-3.5 font-sub text-xs font-bold uppercase tracking-[0.18em] text-navy shadow-[0_0_24px_rgba(212,168,76,0.5)] transition-transform hover:scale-[1.03]"
            >
              Open live account <ArrowUpRight size={14} />
            </a>
            <a
              href={WHATSAPP_HELP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 font-sub text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-gold/50 hover:text-gold"
            >
              <MessageCircle size={14} /> Setup help
            </a>
          </div>
          <p className="mt-4 flex items-center gap-2 font-sub text-[11px] text-muted-foreground/80">
            <ShieldCheck size={13} className="text-gold" /> Opens the broker's secure registration page in a new tab.
          </p>
        </div>
      </div>
    </article>
  );
}

function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value.toFixed(1)} out of 5 stars`} role="img">
      {[0, 1, 2, 3, 4].map(i => {
        const fill = Math.max(0, Math.min(1, value - i));
        return (
          <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
            <Star size={size} className="absolute inset-0 text-white/15" fill="currentColor" strokeWidth={0} />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star size={size} className="text-gold" fill="currentColor" strokeWidth={0} />
            </span>
          </span>
        );
      })}
    </span>
  );
}

function RankingCard({ broker }: { broker: Broker }) {
  const top = broker.rank === 1;
  return (
    <article
      className={`relative flex h-full flex-col overflow-hidden rounded-3xl border bg-[rgba(5,15,40,0.65)] p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 lg:p-10 ${
        top ? "border-gold/40 shadow-[0_0_50px_rgba(212,168,76,0.18)]" : "border-white/8"
      }`}
    >
      {top && (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,rgba(212,168,76,0.22),transparent_55%)]" />
      )}
      <div className="relative flex flex-wrap items-start justify-between gap-5">
        <div className="flex items-center gap-4">
          <div
            className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl font-display text-2xl font-black ${
              top
                ? "bg-gradient-to-br from-gold to-gold-light text-navy shadow-[0_0_28px_rgba(212,168,76,0.55)]"
                : "border border-silver/40 bg-silver/10 text-silver"
            }`}
          >
            #{broker.rank}
          </div>
          <div>
            <p className="font-sub text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              {top ? "Top ranked broker" : "Runner-up"}
            </p>
            <h3 className="mt-1 font-display text-2xl font-black tracking-tight text-white">{broker.name}</h3>
          </div>
        </div>
        <div className="text-left sm:text-right">
          <div className="font-display text-4xl font-black leading-none text-white">
            {broker.rating.toFixed(1)}
            <span className="text-lg text-muted-foreground"> / 5</span>
          </div>
          <div className="mt-2 sm:flex sm:justify-end">
            <Stars value={broker.rating} size={18} />
          </div>
        </div>
      </div>

      <ul className="relative mt-8 space-y-4">
        {broker.scores.map(sc => (
          <li key={sc.label}>
            <div className="flex items-center justify-between font-sub text-sm">
              <span className="text-silver/90">{sc.label}</span>
              <span className="font-display font-black text-white">{sc.value.toFixed(1)}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light shadow-[0_0_12px_rgba(212,168,76,0.6)]"
                style={{ width: `${(sc.value / 5) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <p className="relative mt-7 font-sub text-sm leading-relaxed text-muted-foreground">{broker.verdict}</p>

      <div className="relative mt-auto pt-7">
        <a
          href={broker.href}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-sub text-xs font-bold uppercase tracking-[0.18em] transition-transform hover:scale-[1.03] sm:w-auto ${
            top
              ? "bg-gradient-to-r from-gold to-gold-light text-navy shadow-[0_0_24px_rgba(212,168,76,0.5)]"
              : "border border-gold/40 bg-gold/10 text-gold hover:bg-gold hover:text-navy"
          }`}
        >
          Open {broker.plainName} account <ArrowUpRight size={14} />
        </a>
      </div>
    </article>
  );
}
