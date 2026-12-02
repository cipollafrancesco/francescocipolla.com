import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { localizedPath, siteLinks } from '@/content/site'
import { getI18nContent } from '@/i18n/server'
import { withLocaleMetadata } from '@/lib/metadata'

interface PrivacyPageProps {
    params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
    const { lang: langParam } = await params
    const { lang, content } = await getI18nContent(langParam)

    // A legal notice has no business ranking for "web developer Trapani", and it
    // is left out of `sitemap.ts` for the same reason.
    return withLocaleMetadata(
        { ...content.metadata.landingPrivacy, robots: { index: false } },
        lang,
        '/web-trapani/privacy'
    )
}

export default async function LandingPrivacyPage({ params }: PrivacyPageProps) {
    const { lang: langParam } = await params

    const { lang, content } = await getI18nContent(langParam)
    const privacy = content.landing.privacy

    return (
        <div className="min-h-screen bg-white text-black">
            <main id="main-content">
                <div className="mx-auto max-w-3xl px-5 py-12 md:px-8 md:py-20">
                    <Link
                        href={localizedPath(lang, '/web-trapani')}
                        className="inline-flex items-center gap-2 py-2 text-sm font-semibold underline underline-offset-4 transition-opacity hover:opacity-60"
                    >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        {privacy.backLabel}
                    </Link>

                    <Eyebrow className="mb-4 mt-8">{privacy.eyebrow}</Eyebrow>
                    <h1 className="text-4xl font-black tracking-tight md:text-6xl">
                        {privacy.title}
                    </h1>
                    <p className="mt-4 text-sm text-gray-500">{privacy.updated}</p>
                    <p className="mt-8 text-base leading-7 text-gray-700 md:text-lg">
                        {privacy.intro}
                    </p>

                    {privacy.sections.map((section) => (
                        <section key={section.title} className="mt-10">
                            <h2 className="text-xl font-black tracking-tight md:text-2xl">
                                {section.title}
                            </h2>
                            {section.paragraphs?.map((paragraph) => (
                                <p
                                    key={paragraph}
                                    className="mt-3 text-base leading-7 text-gray-700"
                                >
                                    {paragraph}
                                </p>
                            ))}
                            {section.items && (
                                <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-gray-700">
                                    {section.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            )}
                            {section.contact && (
                                <p className="mt-3 text-base leading-7 text-gray-700">
                                    {privacy.contactLead}{' '}
                                    <a
                                        href={`mailto:${siteLinks.email}`}
                                        className="font-semibold text-black underline underline-offset-4"
                                    >
                                        {siteLinks.email}
                                    </a>
                                    .
                                </p>
                            )}
                        </section>
                    ))}
                </div>
            </main>
        </div>
    )
}
