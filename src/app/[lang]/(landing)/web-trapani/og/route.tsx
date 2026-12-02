import { ImageResponse } from 'next/og'
import { siteContent } from '@/content/site'
import { getLocale } from '@/i18n/config'

export const runtime = 'edge'

const size = { width: 1200, height: 630 }

/** The landing's social card, `/{lang}/web-trapani/og`.
 *
 *  A route handler rather than the `opengraph-image.tsx` file convention that
 *  `/services` uses. Under a dynamic `[lang]` segment the convention serves the
 *  file at a hashed path (`opengraph-image-<hash>`), so naming it explicitly in
 *  metadata (which `withLocaleMetadata` requires, see `generateMetadata` in
 *  `page.tsx`) points at a URL that 404s. This one has a stable URL. */
export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
    const { lang: langParam } = await params
    const lang = getLocale(langParam)
    const { hero } = siteContent[lang].landing

    return new ImageResponse(
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                width: '100%',
                height: '100%',
                background: '#fff',
                padding: '72px 80px',
                fontFamily: 'sans-serif',
            }}
        >
            <span
                style={{
                    fontSize: 24,
                    color: '#9ca3af',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                }}
            >
                francescocipolla.com
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <span
                    style={{
                        fontSize: 16,
                        color: '#6b7280',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                    }}
                >
                    {hero.eyebrow}
                </span>
                <h1
                    style={{
                        fontSize: 64,
                        fontWeight: 900,
                        letterSpacing: '-0.03em',
                        lineHeight: 1.1,
                        color: '#000',
                        margin: 0,
                        maxWidth: 1000,
                    }}
                >
                    {hero.title}
                </h1>
            </div>
            <span style={{ fontSize: 22, fontWeight: 700, color: '#000' }}>cipo.</span>
        </div>,
        { ...size }
    )
}
