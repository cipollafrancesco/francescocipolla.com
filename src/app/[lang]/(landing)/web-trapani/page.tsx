import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import CalEmbed from '@/components/CalEmbed'
import { CompanyLogoMarquee } from '@/components/CompanyLogoMarquee'
import { ContactForm } from '@/components/ContactForm'
import { HeroContourField } from '@/components/HeroContourField'
import { InspectableProjectImage } from '@/components/InspectableProjectImage'
import { ProfileTiltCard } from '@/components/ProfileTiltCard'
import { Reveal } from '@/components/Reveal'
import { TrackedLink } from '@/components/TrackedLink'
import { TrackOnView } from '@/components/TrackOnView'
import { AccordionItem } from '@/components/ui/Accordion'
import { ButtonLink, buttonClasses } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Section } from '@/components/ui/Section'
import { absoluteLocalizedUrl, localizedPath, siteLinks } from '@/content/site'
import { getI18nContent } from '@/i18n/server'
import { buildLandingJsonLd } from '@/lib/landing-jsonld'
import { withLocaleMetadata } from '@/lib/metadata'

/**
 * Lead-generation landing for Trapani and its province, derived from
 * `(site)/services/page.tsx`. It is meant to be self-contained: the only links
 * rendered here are in-page anchors, paths under `/{lang}/web-trapani` and
 * `mailto:`. Do not add links to the portfolio (`/projects/*`, `/contacts`, home,
 * socials), and keep the case-study cards static. See CLAUDE.md.
 */
interface LandingPageProps {
    params: Promise<{ lang: string }>
}

const profileImageSrc = '/profile/me.webp'

export async function generateMetadata({ params }: LandingPageProps): Promise<Metadata> {
    const { lang: langParam } = await params
    const { lang, content } = await getI18nContent(langParam)

    return withLocaleMetadata(
        {
            ...content.metadata.landing,
            // Own localized card (`og/route.tsx`), named explicitly because
            // `withLocaleMetadata` otherwise falls back to the site-wide image.
            openGraph: {
                images: [
                    {
                        url: absoluteLocalizedUrl(lang, '/web-trapani/og'),
                        width: 1200,
                        height: 630,
                    },
                ],
            },
        },
        lang,
        '/web-trapani'
    )
}

export default async function LandingPage({ params }: LandingPageProps) {
    const { lang: langParam } = await params

    const { lang, content } = await getI18nContent(langParam)
    const landing = content.landing
    const proofNames = content.services.proof.names
    // Same-page anchors: every one of these sections lives on this page.
    const bookingHref = '#booking'
    const casesHref = '#case-studies'
    const privacyHref = localizedPath(lang, '/web-trapani/privacy')
    const jsonLd = buildLandingJsonLd(lang, landing)
    // The landing picks its own subset, order and one-line summaries; a slug that
    // matches no project is dropped rather than rendered half-empty.
    const cases = landing.cases.items.flatMap(({ slug, summary }) => {
        const project = content.projects.find((item) => item.slug === slug)
        return project ? [{ project, summary }] : []
    })
    const form = {
        ...content.contact.form,
        title: landing.form.title,
        intro: landing.form.intro,
        success: landing.form.success,
    }

    return (
        <div className="min-h-screen bg-white text-black">
            {/* JSON-LD: a static object built from the page's own copy, never user
                input, so `JSON.stringify` is safe here (same as `app/layout.tsx`). */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <TrackOnView event="landing_view" params={{ locale: lang }} />
            <main id="main-content">
                <section className="relative overflow-hidden border-b border-black">
                    <HeroContourField className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-70 md:opacity-100" />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-white from-5% via-white/80 via-55% to-transparent"
                    />
                    <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col px-5 py-8 md:px-8 md:py-14">
                        {/* Main content, vertically centered */}
                        <div className="flex flex-1 items-center">
                            <Reveal className="w-full max-w-5xl">
                                <Eyebrow className="mb-4">{landing.hero.eyebrow}</Eyebrow>
                                <h1 className="max-w-5xl text-[clamp(2.4rem,9vw,4.5rem)] font-black leading-[0.95] tracking-tight md:text-[clamp(3rem,5.8vw,5.5rem)]">
                                    {landing.hero.title}
                                </h1>
                                <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-700 md:text-xl">
                                    {landing.hero.lead}
                                </p>
                                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                                    <TrackedLink
                                        href={bookingHref}
                                        event="booking_cta_click"
                                        eventParams={{ locale: lang, location: 'landing_hero' }}
                                        className={buttonClasses({ className: 'sm:w-fit' })}
                                    >
                                        {landing.hero.ctaBook}
                                        <ArrowRight className="h-4 w-4" />
                                    </TrackedLink>
                                    <ButtonLink
                                        href={casesHref}
                                        variant="secondary"
                                        className="sm:w-fit"
                                    >
                                        {landing.hero.ctaWork}
                                    </ButtonLink>
                                </div>
                                <p className="mt-3 text-sm text-gray-500">
                                    {landing.hero.microcopy}
                                </p>
                            </Reveal>
                        </div>

                        {/* Logo strip, anchored to the bottom */}
                        <Reveal delay={0.14} className="mt-10 border-t border-black pt-5">
                            <Eyebrow>{landing.proof.eyebrow}</Eyebrow>
                            <CompanyLogoMarquee names={proofNames} />
                        </Reveal>
                    </div>
                </section>

                <Section
                    id="services"
                    title={landing.services.title}
                    className="border-b border-black py-16 md:py-24"
                >
                    <dl className="border-t border-black">
                        {landing.services.items.map((item) => (
                            <div
                                key={item.name}
                                className="grid gap-1 border-b border-black py-5 md:grid-cols-[1fr_1.4fr] md:items-baseline md:gap-8 md:py-6"
                            >
                                <dt className="text-2xl font-black tracking-tight md:text-3xl">
                                    {item.name}
                                </dt>
                                <dd className="text-base leading-7 text-gray-600 md:text-lg">
                                    {item.description}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </Section>

                <section
                    id="case-studies"
                    className="border-b border-black bg-black py-16 text-white md:py-24"
                >
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <h2 className="text-3xl font-black tracking-tight md:text-5xl">
                            {landing.cases.title}
                        </h2>
                        {/* Static cards: no link to the project pages on purpose. */}
                        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
                            {cases.map(({ project, summary }) => (
                                <Reveal key={project.slug}>
                                    <article>
                                        <InspectableProjectImage
                                            src={project.image}
                                            alt={project.title}
                                            sizes="(min-width: 1152px) 528px, (min-width: 768px) 46vw, 90vw"
                                        />
                                        <h3 className="mt-5 text-xl font-black tracking-tight">
                                            {project.title}
                                        </h3>
                                        <p className="mt-1 text-base leading-7 text-gray-300">
                                            {summary}
                                        </p>
                                    </article>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="border-b border-black py-16 md:py-24">
                    <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-[260px_1fr] md:items-center md:gap-12 md:px-8">
                        <Reveal className="w-full max-w-[220px] md:max-w-none">
                            <ProfileTiltCard
                                src={profileImageSrc}
                                alt={landing.profile.imageAlt}
                                sizes="(min-width: 768px) 260px, 220px"
                                caption={<span>{landing.profile.imageCaption}</span>}
                            />
                        </Reveal>
                        <Reveal delay={0.08}>
                            <h2 className="text-3xl font-black tracking-tight md:text-5xl">
                                {landing.profile.title}
                            </h2>
                            <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-700 md:text-xl">
                                {landing.profile.description}
                            </p>
                        </Reveal>
                    </div>
                </section>

                <Section
                    id="faq"
                    title={landing.faq.title}
                    className="border-b border-black py-16 md:py-24"
                >
                    <div className="max-w-3xl border-t border-black">
                        {landing.faq.items.map((item) => (
                            <AccordionItem key={item.question} question={item.question}>
                                {item.answer}
                            </AccordionItem>
                        ))}
                    </div>
                </Section>

                <Section
                    id="booking"
                    title={landing.booking.title}
                    description={landing.booking.description}
                    className="border-b border-black py-16 md:py-24"
                >
                    <TrackOnView
                        event="calendar_section_view"
                        params={{ locale: lang, location: 'landing_booking' }}
                    />
                    <div className="overflow-hidden rounded-lg border border-gray-200">
                        <CalEmbed calLink="francescocipolla/free-intro-call-30-minutes" />
                    </div>
                    <p className="mt-6 text-sm">
                        <a
                            href="#contact-form"
                            className="font-semibold underline underline-offset-4 transition-opacity hover:opacity-60"
                        >
                            {landing.booking.formLinkLabel}
                        </a>
                    </p>
                </Section>

                <Section id="contact-form" className="py-16 md:py-24">
                    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                        <Reveal>
                            <h2 className="text-3xl font-black tracking-tight md:text-5xl">
                                {landing.form.title}
                            </h2>
                            <p className="mt-5 text-base leading-7 text-gray-600 md:text-lg">
                                {landing.form.intro}
                            </p>
                            <p className="mt-2 text-base leading-7 text-gray-600 md:text-lg">
                                {landing.form.emailLead}{' '}
                                <a
                                    href={`mailto:${siteLinks.email}`}
                                    className="font-semibold text-black underline underline-offset-4 transition-opacity hover:opacity-60"
                                >
                                    {siteLinks.email}
                                </a>
                            </p>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <ContactForm
                                form={form}
                                lang={lang}
                                submitEvent="lead_form_submit"
                                source="web-trapani"
                                consent={
                                    <p>
                                        {landing.form.consent.text}{' '}
                                        <Link
                                            href={privacyHref}
                                            className="font-semibold text-black underline underline-offset-2"
                                        >
                                            {landing.form.consent.linkLabel}
                                        </Link>
                                        .
                                    </p>
                                }
                            />
                        </Reveal>
                    </div>
                </Section>
            </main>
        </div>
    )
}
