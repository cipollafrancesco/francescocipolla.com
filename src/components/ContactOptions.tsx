'use client'

import { useId, useState, type ReactNode } from 'react'
import { ArrowUpRight, CalendarDays, Mail, MessageCircle, PenLine, Plus } from 'lucide-react'
import CalEmbed from '@/components/CalEmbed'
import { TrackedLink } from '@/components/TrackedLink'
import { siteLinks } from '@/content/site-links'
import type { SiteContent } from '@/content/site'
import { trackEvent } from '@/lib/analytics'
import { cn } from '@/lib/utils'

type PanelKey = 'call' | 'form'

interface ContactOptionsProps {
    copy: SiteContent['landing']['contact']['options']
    lang: string
    calLink: string
    /** The contact form, passed in so its copy and consent line stay server-built. */
    form: ReactNode
}

const rowClasses =
    'flex w-full items-center gap-4 py-5 text-left transition-colors duration-200 hover:text-gray-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black md:gap-6 md:py-6'

function RowText({ label, detail }: { label: string; detail: string }) {
    return (
        <span className="min-w-0 flex-1">
            <span className="block text-xl font-black tracking-tight md:text-2xl">{label}</span>
            <span className="mt-1 block break-words text-sm leading-6 text-gray-600 md:text-base">
                {detail}
            </span>
        </span>
    )
}

/** The ways to get in touch, all closed until one is picked. Call and form open
 *  in place, one at a time; email and WhatsApp are plain links.
 *
 *  A panel mounts on first open and then stays mounted while hidden: Cal.com is
 *  not contacted unless the visitor asks for the calendar, and a half-written
 *  message survives switching to another option. */
export function ContactOptions({ copy, lang, calLink, form }: ContactOptionsProps) {
    const baseId = useId()
    const [open, setOpen] = useState<PanelKey | null>(null)
    const [mounted, setMounted] = useState<PanelKey[]>([])

    const toggle = (key: PanelKey) => {
        if (open === key) {
            setOpen(null)
            return
        }
        setOpen(key)
        setMounted((keys) => (keys.includes(key) ? keys : [...keys, key]))
        trackEvent('contact_option_select', { locale: lang, option: key })
    }

    const panels = [
        {
            key: 'call' as const,
            Icon: CalendarDays,
            content: (
                <div className="overflow-hidden rounded-lg border border-gray-200">
                    <CalEmbed calLink={calLink} />
                </div>
            ),
        },
        { key: 'form' as const, Icon: PenLine, content: <div className="max-w-3xl">{form}</div> },
    ]

    const links = [
        {
            key: 'email' as const,
            Icon: Mail,
            href: `mailto:${siteLinks.email}`,
            detail: siteLinks.email,
        },
        // Hidden until a number is set in `site-links.ts`.
        ...(siteLinks.whatsapp
            ? [
                  {
                      key: 'whatsapp' as const,
                      Icon: MessageCircle,
                      href: `https://wa.me/${siteLinks.whatsapp}?text=${encodeURIComponent(copy.whatsapp.message)}`,
                      detail: copy.whatsapp.detail,
                  },
              ]
            : []),
    ]

    return (
        <ul className="border-t border-black">
            {panels.map(({ key, Icon, content }) => {
                const isOpen = open === key
                const panelId = `${baseId}-${key}`
                return (
                    <li key={key} className="border-b border-black">
                        <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => toggle(key)}
                            className={rowClasses}
                        >
                            <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                            <RowText label={copy[key].label} detail={copy[key].detail} />
                            <Plus
                                className={cn(
                                    'h-6 w-6 shrink-0 transition-transform duration-200 motion-reduce:transition-none',
                                    isOpen && 'rotate-45'
                                )}
                                aria-hidden="true"
                            />
                        </button>
                        <div id={panelId} hidden={!isOpen} className="pb-8 pt-2 md:pb-10">
                            {mounted.includes(key) && content}
                        </div>
                    </li>
                )
            })}
            {links.map(({ key, Icon, href, detail }) => (
                <li key={key} className="border-b border-black">
                    <TrackedLink
                        href={href}
                        event="contact_option_select"
                        eventParams={{ locale: lang, option: key }}
                        className={rowClasses}
                        {...(key === 'whatsapp'
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                    >
                        <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                        <RowText label={copy[key].label} detail={detail} />
                        <ArrowUpRight className="h-6 w-6 shrink-0" aria-hidden="true" />
                    </TrackedLink>
                </li>
            ))}
        </ul>
    )
}
