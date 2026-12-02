import { absoluteLocalizedUrl, siteLinks, type SiteContent } from '@/content/site'
import type { Locale } from '@/i18n/config'

/** Pinned to production like the Person/WebSite entities in `app/layout.tsx`:
 *  the provider is the same person on every deploy, unlike the page URL below. */
const personId = 'https://francescocipolla.com/#person'
const websiteId = 'https://francescocipolla.com/#website'

/** The landing's structured data: a `WebPage` tying together a
 *  `ProfessionalService` and an `FAQPage` built from the same items the page
 *  renders, so the two can't drift.
 *
 *  Deliberately absent while the business is not registered: street address,
 *  `priceRange`, `taxID`, `legalName`. Add them with the real details (BACKLOG L4). */
export function buildLandingJsonLd(lang: Locale, copy: SiteContent['landing']) {
    const url = absoluteLocalizedUrl(lang, '/web-trapani')
    const webPageId = `${url}#webpage`
    const serviceId = `${url}#service`
    const faqId = `${url}#faq`

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebPage',
                '@id': webPageId,
                url,
                name: copy.seo.name,
                description: copy.seo.description,
                inLanguage: lang,
                isPartOf: { '@id': websiteId },
                about: { '@id': serviceId },
                mainEntity: { '@id': serviceId },
                hasPart: { '@id': faqId },
            },
            {
                '@type': 'ProfessionalService',
                '@id': serviceId,
                url,
                name: copy.seo.name,
                description: copy.seo.description,
                provider: { '@id': personId },
                founder: { '@id': personId },
                email: siteLinks.email,
                areaServed: [
                    {
                        '@type': 'AdministrativeArea',
                        name: 'Trapani',
                        containedInPlace: { '@type': 'AdministrativeArea', name: 'Sicilia' },
                    },
                    {
                        '@type': 'AdministrativeArea',
                        name: 'Sicilia',
                        containedInPlace: { '@type': 'Country', name: 'Italy' },
                    },
                ],
                serviceType: copy.seo.serviceTypes,
                availableLanguage: [
                    { '@type': 'Language', name: 'Italian', alternateName: 'it' },
                    { '@type': 'Language', name: 'English', alternateName: 'en' },
                ],
            },
            {
                '@type': 'FAQPage',
                '@id': faqId,
                isPartOf: { '@id': webPageId },
                inLanguage: lang,
                mainEntity: copy.faq.items.map((item) => ({
                    '@type': 'Question',
                    name: item.question,
                    acceptedAnswer: { '@type': 'Answer', text: item.answer },
                })),
            },
        ],
    }
}
