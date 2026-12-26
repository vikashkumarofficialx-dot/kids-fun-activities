"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Printer, Repeat } from "lucide-react";
import { ActivityCard } from "@/components/activities/ActivityCard";
import { DailyMissionCard } from "@/components/activities/DailyMissionCard";
import {
  ActivitySpotArt,
  FestivalGlyph,
  HeroCraftBadge,
} from "@/components/illustrations/SpotIllustration";
import { LinkButton, SectionHeading } from "@/components/ui/Primitives";
import { WorksheetSvg } from "@/components/worksheets/WorksheetSvg";
import { useLanguage } from "@/context/LanguageContext";
import { ACTIVITIES } from "@/data/activities";
import { BRIDGES } from "@/data/bridges";
import { FESTIVALS } from "@/data/festivals";
import { MINI_GAMES } from "@/data/games";
import { PARENT_GUIDES } from "@/data/guides";
import { MATERIALS } from "@/data/materials";
import { WORKSHEETS } from "@/data/worksheets";

const QUICK_MATERIALS = MATERIALS.filter((m) =>
  ["none", "paper", "steel-dabba", "dal-rice", "dupatta-cushions", "leaves-twigs"].includes(m.id)
);

export default function HomePage() {
  const { locale, tx, ui } = useLanguage();
  const featuredActivities = ACTIVITIES.filter((a) => a.featured).slice(0, 4);
  const heroSample = ACTIVITIES[0]; // Steel Dabba Rhythm Band
  const spotlightBridge = BRIDGES[0];

  const pillars = [
    {
      num: "01",
      key: "play" as const,
      bg: "bg-coral text-canvas",
      subText: "text-canvas/85",
      href: "/activities?pillar=play",
    },
    {
      num: "02",
      key: "learn" as const,
      bg: "bg-teal text-canvas",
      subText: "text-canvas/85",
      href: "/activities?pillar=learn",
    },
    {
      num: "03",
      key: "create" as const,
      bg: "bg-marigold text-ink",
      subText: "text-ink/80",
      href: "/activities?pillar=create",
    },
    {
      num: "04",
      key: "explore" as const,
      bg: "bg-sky text-canvas",
      subText: "text-canvas/85",
      href: "/activities?pillar=explore",
    },
  ];

  const gamePoster = {
    coral: "bg-coral text-canvas",
    marigold: "bg-marigold text-ink",
    plum: "bg-plum text-canvas",
    teal: "bg-teal text-canvas",
  };

  return (
    <div>
      {/* 1. ASYMMETRIC MAGAZINE HERO */}
      <section className="paper-texture border-b-[1.5px] border-ink">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="font-hand text-2xl sm:text-[1.7rem] font-bold text-coral leading-none mb-2">
                {locale === "hi"
                  ? "हर दिन कुछ नया सीखो, खेलो और बनाओ!"
                  : "For busy Indian evenings, ages 4 to 8"}
              </p>

              <h1 className="font-display text-[2.65rem] sm:text-[3.7rem] lg:text-[4.15rem] font-bold tracking-[-0.025em] text-ink leading-[1.03]">
                {ui.hero.titleStart}
                <br />
                <span className="italic text-coral font-bold">
                  {ui.hero.titleHighlight}
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-ink-muted leading-relaxed max-w-[34rem]">
                {ui.hero.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <LinkButton href="/finder" size="lg">
                  {ui.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </LinkButton>
                <Link
                  href="/daily"
                  className="text-sm sm:text-base font-bold text-ink underline decoration-ink/40 decoration-2 underline-offset-[6px] hover:decoration-coral hover:text-coral transition-colors"
                >
                  {ui.hero.secondaryCta} →
                </Link>
              </div>

              {/* Clean editorial index strip — no rounded pill clutter */}
              <div className="mt-9 pt-5 border-t-[1.5px] border-ink/15 flex flex-wrap items-center gap-x-7 gap-y-2 text-xs sm:text-sm font-semibold text-ink-muted tabular-nums">
                <span><strong className="font-display text-lg text-ink">{ACTIVITIES.length}</strong> {ui.nav.activities}</span>
                <span><strong className="font-display text-lg text-ink">{WORKSHEETS.length}</strong> {ui.nav.worksheets}</span>
                <span><strong className="font-display text-lg text-ink">{MINI_GAMES.length}</strong> {ui.nav.games}</span>
                <span><strong className="font-display text-lg text-ink">{FESTIVALS.length}</strong> {ui.nav.festivals}</span>
              </div>
            </div>

            {/* Real tactile collage preview — shows the actual product instead of abstract blobs */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[360px] py-4">
                {/* Back ruled kraft card */}
                <div className="absolute -bottom-1 -left-2 right-6 top-6 rounded-xl border-[1.5px] border-ink bg-marigold-soft -rotate-3" aria-hidden="true" />

                {/* Front real Activity Index Card */}
                <Link
                  href={`/activities/${heroSample.slug}`}
                  className="relative block rounded-xl border-[2px] border-ink bg-surface shadow-[6px_6px_0_#1a221e] overflow-hidden rotate-1 hover:rotate-0 transition-transform"
                >
                  <div className="flex items-center justify-between px-4 py-2 border-b-[1.5px] border-ink bg-cream text-[11px] font-bold uppercase tracking-[0.12em]">
                    <span className="text-coral">No. 01 · {ui.pillars.play.title}</span>
                    <span className="tabular-nums text-ink-muted">{heroSample.durationMinutes} {ui.activity.min}</span>
                  </div>
                  <div className="aspect-[16/10] w-full border-b-[1.5px] border-ink">
                    <ActivitySpotArt kind={heroSample.illustrationKey} pillar={heroSample.pillar} />
                  </div>
                  <div className="p-4">
                    <p className="font-display text-xl font-bold text-ink leading-snug">
                      {tx(heroSample.title)}
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">
                      {tx(heroSample.materialsNote)}
                    </p>
                    <p className="mt-2.5 text-xs font-bold text-teal uppercase tracking-wider">
                      {ui.activity.mess[heroSample.messLevel]} · {ui.daily.openGuide} →
                    </p>
                  </div>
                </Link>

                {/* Hand-stamped marigold emblem overlapping corner */}
                <div className="hidden sm:block absolute -top-5 -right-5 rotate-12 pointer-events-none">
                  <HeroCraftBadge />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FULL-BLEED PEACOCK INDIGO HOUSEHOLD MATERIAL STRIP */}
      <section className="bg-sky text-canvas border-b-[1.5px] border-ink">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-hand text-xl text-marigold leading-none mb-1">
                {ui.finder.title}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                {ui.finder.quickBannerTitle}
              </h2>
            </div>
            <Link
              href="/finder"
              className="text-sm font-bold text-marigold underline underline-offset-4 hover:text-canvas transition-colors shrink-0"
            >
              {ui.finder.seeMatches} →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {QUICK_MATERIALS.map((mat) => (
              <Link
                key={mat.id}
                href={`/finder?material=${mat.id}`}
                className="group flex flex-col justify-between rounded-lg border border-canvas/25 bg-canvas/8 px-3.5 py-3 hover:bg-canvas hover:text-ink transition-colors"
              >
                <span className="text-xl mb-2" aria-hidden="true">{mat.emoji}</span>
                <span className="text-xs sm:text-sm font-bold leading-snug">
                  {tx(mat.label)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-20 py-16 sm:py-20">
        {/* 3. TODAY'S TEAR-OFF DAILY SLIP */}
        <section>
          <SectionHeading
            eyebrow={ui.daily.badge}
            title={ui.nav.daily}
            subtitle={ui.promise}
            action={
              <Link
                href="/daily"
                className="text-sm font-bold text-ink underline decoration-ink/35 decoration-2 underline-offset-[5px] hover:text-coral hover:decoration-coral"
              >
                {ui.common.viewAll} →
              </Link>
            }
          />
          <DailyMissionCard />
        </section>

        {/* 4. FOUR COLOR-BLOCKED POSTER PILLARS (01–04) */}
        <section>
          <SectionHeading
            title={ui.pillars.heading}
            subtitle={ui.pillars.sub}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-[1.5px] border-ink rounded-xl overflow-hidden shadow-[5px_5px_0_#1a221e]">
            {pillars.map(({ num, key, bg, subText, href }, idx) => (
              <Link
                key={key}
                href={href}
                className={`group flex flex-col justify-between p-6 min-h-[210px] transition-opacity hover:opacity-95 ${bg} ${
                  idx < 3 ? "border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-ink" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-5xl font-extrabold leading-none opacity-90 tabular-nums">
                    {num}
                  </span>
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-8">
                  <h3 className="font-display text-2xl font-bold leading-tight">
                    {ui.pillars[key].title}
                  </h3>
                  <p className={`mt-1.5 text-sm leading-snug ${subText}`}>
                    {ui.pillars[key].desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. FEATURED NOTEBOOK ACTIVITY CARDS */}
        <section>
          <SectionHeading
            eyebrow={ui.nav.activities}
            title={`${ui.pillars.play.title}, ${ui.pillars.learn.title}, ${ui.pillars.create.title}`}
            action={
              <Link
                href="/activities"
                className="text-sm font-bold text-ink underline decoration-ink/35 decoration-2 underline-offset-[5px] hover:text-coral hover:decoration-coral"
              >
                {ui.common.viewAll} ({ACTIVITIES.length}) →
              </Link>
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredActivities.map((act) => (
              <ActivityCard key={act.id} activity={act} />
            ))}
          </div>
        </section>

        {/* 6. SCREEN-TO-OFFLINE TWO-PANEL STRIP */}
        <section>
          <div className="rounded-xl border-[2px] border-ink bg-cream shadow-[5px_5px_0_#1a221e] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-6 sm:p-8 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] lg:border-dashed border-ink flex flex-col justify-between bg-surface">
                <div>
                  <p className="font-hand text-xl font-bold text-teal leading-none mb-1">
                    {ui.bridge.eyebrow}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight">
                    {ui.bridge.title}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed">
                    {ui.bridge.sub}
                  </p>
                </div>
                <div className="mt-6">
                  <LinkButton href="/screen-to-offline" variant="teal">
                    <Repeat className="h-4 w-4" />
                    {ui.bridge.startTimer}
                  </LinkButton>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center gap-4">
                <div className="rounded-lg border-[1.5px] border-ink/25 bg-surface px-5 py-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-coral">
                    01 · {ui.bridge.afterHeading}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-ink">
                    {tx(spotlightBridge.screenTrigger)}
                  </p>
                </div>

                <p className="font-hand text-2xl font-bold text-ink text-center leading-none">
                  ↓ {tx(spotlightBridge.transitionTip).split("”")[0].replace("“", "")}…
                </p>

                <div className="rounded-lg border-[1.5px] border-ink bg-teal text-canvas px-5 py-4 shadow-[3px_3px_0_#1a221e]">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-marigold">
                    02 · {ui.bridge.doHeading}
                  </p>
                  <p className="mt-1 font-display text-xl font-bold">
                    {tx(spotlightBridge.title)}
                  </p>
                  <p className="mt-1 text-sm text-canvas/85">
                    {tx(spotlightBridge.offlineMission)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. MINI GAMES — BOUTIQUE TOY-SHOP POSTER CARDS */}
        <section>
          <SectionHeading
            eyebrow={ui.nav.games}
            title={ui.games.title}
            subtitle={ui.games.sub}
            action={
              <Link
                href="/games"
                className="text-sm font-bold text-ink underline decoration-ink/35 decoration-2 underline-offset-[5px] hover:text-coral hover:decoration-coral"
              >
                {ui.common.viewAll} →
              </Link>
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MINI_GAMES.map((game) => (
              <Link
                key={game.id}
                href={`/games/${game.slug}`}
                className="group flex flex-col rounded-xl ink-card-lift bg-surface overflow-hidden"
              >
                <div className={`px-4 py-5 border-b-[1.5px] border-ink ${gamePoster[game.accent]}`}>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] opacity-85 tabular-nums">
                    {game.durationMinutes} {ui.common.minutes} · {ui.common.ages} {game.ages[0]}–{game.ages[game.ages.length - 1]}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-[1.12]">
                    {tx(game.title)}
                  </h3>
                </div>
                <div className="p-4 flex flex-1 flex-col justify-between">
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {tx(game.subtitle)}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-ink group-hover:text-coral transition-colors">
                    {ui.games.playNow} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 8. WORKSHEET PAPER FAN + FESTIVAL CALENDAR LEDGER */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Real fanned A4 previews */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={ui.nav.worksheets}
              title={ui.worksheets.title}
              action={
                <Link
                  href="/worksheets"
                  className="text-sm font-bold text-ink underline decoration-ink/35 decoration-2 underline-offset-[5px] hover:text-coral"
                >
                  {ui.common.viewAll} ({WORKSHEETS.length}) →
                </Link>
              }
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {WORKSHEETS.slice(0, 3).map((ws, i) => (
                <Link
                  key={ws.id}
                  href={`/worksheets/${ws.slug}`}
                  className={`group block rounded-md border-[1.5px] border-ink bg-white p-2 shadow-[4px_4px_0_#1a221e] transition-transform hover:-translate-y-1 ${
                    i === 0 ? "-rotate-1" : i === 2 ? "rotate-1" : ""
                  }`}
                >
                  <WorksheetSvg worksheet={ws} mode={locale} />
                  <p className="mt-2 pt-2 border-t border-ink/15 text-xs font-bold text-ink leading-tight group-hover:text-coral">
                    {tx(ws.title)}
                  </p>
                </Link>
              ))}
            </div>
            <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-ink-soft">
              <Printer className="h-4 w-4 text-sky" />
              {ui.worksheets.sub}
            </p>
          </div>

          {/* Right: Clean editorial festival ledger */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={ui.nav.festivals}
              title={ui.festivals.title}
              action={
                <Link
                  href="/festivals"
                  className="text-sm font-bold text-ink underline decoration-ink/35 decoration-2 underline-offset-[5px] hover:text-coral"
                >
                  {ui.common.viewAll} →
                </Link>
              }
            />
            <ul className="divide-y divide-ink/15 border-b border-ink/15">
              {FESTIVALS.map((f) => (
                <li key={f.id}>
                  <Link
                    href={`/festivals/${f.slug}`}
                    className="group flex items-center gap-4 py-3.5 hover:bg-cream/60 px-2 -mx-2 rounded-md transition-colors"
                  >
                    <div className="shrink-0">
                      <FestivalGlyph kind={f.illustration} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-lg font-bold text-ink group-hover:text-coral transition-colors leading-tight">
                        {tx(f.name)}
                      </p>
                      <p className="text-xs font-semibold text-ink-soft truncate mt-0.5">
                        {tx(f.season)}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-ink-soft group-hover:text-ink shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. PARENT GUIDE — NEWSPAPER HAIRLINE LIST */}
        <section>
          <SectionHeading
            eyebrow={ui.nav.guides}
            title={ui.guides.title}
            subtitle={ui.guides.sub}
            action={
              <Link
                href="/parent-guide"
                className="text-sm font-bold text-ink underline decoration-ink/35 decoration-2 underline-offset-[5px] hover:text-coral"
              >
                {ui.common.viewAll} →
              </Link>
            }
          />
          <div className="divide-y divide-ink/15 border-b border-ink/15">
            {PARENT_GUIDES.slice(0, 4).map((guide) => (
              <Link
                key={guide.id}
                href={`/parent-guide/${guide.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-5 items-baseline hover:bg-cream/55 px-2 -mx-2 rounded-md transition-colors"
              >
                <div className="md:col-span-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.1em] text-teal tabular-nums">
                  <span>{ui.guides.topics[guide.topic]}</span>
                  <span className="text-ink-soft">· {guide.readMinutes} {ui.guides.readTime}</span>
                </div>
                <h3 className="md:col-span-5 font-display text-xl font-bold text-ink group-hover:text-coral transition-colors leading-snug">
                  {tx(guide.title)}
                </h3>
                <p className="md:col-span-4 text-sm text-ink-muted leading-relaxed">
                  {tx(guide.excerpt)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
