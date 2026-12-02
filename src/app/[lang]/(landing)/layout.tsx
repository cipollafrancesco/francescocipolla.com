import Link from 'next/link'
import { ConsentSettingsButton } from '@/components/ConsentSettingsButton'
import { CurrentYear } from '@/components/CurrentYear'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { TrackedLink } from '@/components/TrackedLink'
import { buttonClasses } from '@/components/ui/Button'
import { localizedPath } from '@/content/site'
import { getI18nContent } from '@/i18n/server'

/** Chrome for the lead-generation landing (`/{lang}/web-trapani`).
 *
 *  Self-contained on purpose: a visitor who arrives from a search or an ad must
 *  not be able to wander into the portfolio. So there is no site header, no
 *  footer nav and no social links here. The only links this layout may render
 *  are in-page anchors, paths under `/{lang}/web-trapani` and `mailto:`; the
 *  `LanguageSwitcher` qualifies because it swaps the locale segment of the
 *  current path, which keeps the visitor on the same landing page. The wordmark
 *  is deliberately not a link. */
export default async function LandingLayout({
    children,
    params,
}: {
    children: React.ReactNode
    params: Promise<{ lang: string }>
}) {
    const { lang: langParam } = await params
    // The parent `[lang]/layout.tsx` already 404s an unknown locale.
    const { lang, content } = await getI18nContent(langParam)
    const copy = content.landing
    const landingPath = localizedPath(lang, '/web-trapani')

    return (
        <>
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-black focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
            >
                {content.common.skipToContent}
            </a>
            {/* Fixed 64px (`h-16`): the sticky bar's height is what the global
                `section { scroll-margin-top }` and the hero's `100svh - 4rem` are cut against. */}
            <header className="sticky top-0 z-50 border-b border-black bg-white">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 md:px-8">
                    <span className="text-2xl font-extrabold">cipo.</span>
                    <div className="flex items-center gap-2 sm:gap-4">
                        <LanguageSwitcher
                            currentLocale={lang}
                            label={content.common.nav.switchLanguage}
                        />
                        {/* Absolute to the landing rather than a bare `#booking`: this
                            layout also wraps the privacy page, which has no booking
                            section to scroll to. */}
                        <TrackedLink
                            href={`${landingPath}#booking`}
                            event="booking_cta_click"
                            eventParams={{ locale: lang, location: 'landing_nav' }}
                            className={buttonClasses({ className: 'min-h-10 px-4' })}
                        >
                            {copy.nav.cta}
                        </TrackedLink>
                    </div>
                </div>
            </header>
            {children}
            <footer className="border-t border-gray-100 bg-white py-8">
                <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 text-sm md:flex-row md:items-center md:justify-between md:px-8">
                    <p className="text-xs text-gray-500">
                        &copy; <CurrentYear buildYear={new Date().getFullYear()} /> Francesco
                        Cipolla. {copy.footer.rights} {copy.footer.note}
                    </p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                        <Link
                            href={`${landingPath}/privacy`}
                            className="underline-offset-2 hover:underline"
                        >
                            {copy.footer.privacy}
                        </Link>
                        <ConsentSettingsButton label={content.common.footer.privacySettings} />
                    </div>
                </div>
            </footer>
        </>
    )
}
