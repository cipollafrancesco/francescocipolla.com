import { notFound } from 'next/navigation'
import { ConsentBanner } from '@/components/ConsentBanner'
import { HtmlLangSync } from '@/components/HtmlLangSync'
import { getI18nContent } from '@/i18n/server'
import { isLocale, locales } from '@/i18n/config'

export function generateStaticParams() {
    return locales.map((lang) => ({ lang }))
}

/** The part of the chrome every route shares, whichever route group it sits in:
 *  locale validation, `<html lang>` sync and the consent banner.
 *
 *  Navigation chrome is deliberately not here. `(site)/layout.tsx` carries the
 *  full header and footer for the portfolio; `(landing)/layout.tsx` carries a
 *  minimal, self-contained bar for the landing page. Route groups don't change
 *  URLs, so `/it/projects` is still `/it/projects`. */
export default async function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode
    params: Promise<{ lang: string }>
}) {
    const { lang: langParam } = await params

    if (!isLocale(langParam)) {
        notFound()
    }

    const { lang, content } = await getI18nContent(langParam)

    return (
        <>
            <HtmlLangSync lang={lang} />
            {children}
            <ConsentBanner copy={content.consent} />
        </>
    )
}
