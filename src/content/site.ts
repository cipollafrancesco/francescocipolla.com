import type { Locale } from '@/i18n/config'
import type { Metadata } from 'next'
import { errorCopy } from '@/content/system-copy'

// `NEXT_PUBLIC_SITE_URL` wins if set explicitly; otherwise a Vercel preview
// canonicalizes to its own deploy URL rather than production — without this,
// every preview's canonical/hreflang/sitemap/OG output pointed at
// francescocipolla.com, making previews unindexable and useless for QA.
const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production' && process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : 'https://francescocipolla.com')

export { siteLinks } from './site-links'

/** The site-wide default `<title>`. Locale-independent by design (it's a proper
 *  name plus a role that reads the same in both languages), and shared so the
 *  root layout and `global-not-found.tsx` — which bypasses that layout and so
 *  needs its own `metadata` — cannot drift apart. */
export const siteTitle = 'Francesco Cipolla - Digital Product Partner'

export type LocalizedProject = {
    id: number
    slug: string
    title: string
    client: string
    image: string
    mobileImage: string
    /** Omitted when the live site no longer matches this case study. */
    url?: string
    role: string
    year: string
    technologies: string[]
    description: string
    highlights: string[]
    problem: string
    solution: string
    outcome: string
    showcaseOutcome?: string
}

const sharedProjects = {
    cheDesignerSei: {
        id: 1,
        slug: 'che-designer-sei',
        title: 'Che Designer Sei?',
        client: 'Talent Garden',
        image: '/projects/che-designer-sei/cover.webp',
        mobileImage: '/projects/che-designer-sei/mobile.webp',
        url: 'https://chedesignersei.talentgarden.com/',
        year: '2023',
        technologies: ['Next.js', 'Tailwind CSS', 'Vercel', 'HubSpot CMS'],
    },
    hubLombardini22: {
        id: 2,
        slug: 'hub-lombardini22',
        title: 'Hub Lombardini22',
        client: 'Lombardini22',
        image: '/projects/hub-lombardini22/cover.webp',
        mobileImage: '/projects/hub-lombardini22/mobile.webp',
        url: 'https://hublombardini22.com/',
        year: '2023',
        technologies: ['Next.js', 'Matter.js', 'Tailwind CSS', 'Vercel', 'Strapi'],
    },
    dpulses: {
        id: 3,
        slug: 'dpulses',
        title: 'Dpulses',
        client: 'Dpulses',
        image: '/projects/dpulses/cover.webp',
        mobileImage: '/projects/dpulses/mobile.webp',
        // No `url`: dpulses.com now serves the 2.0 redesign, so a live-site link
        // here would land on a site that looks nothing like this case study.
        year: '2024',
        technologies: ['Next.js', 'Tailwind CSS', 'Vercel'],
    },
    datahause: {
        id: 4,
        slug: 'datahause',
        title: 'DataHause',
        client: 'DataHause',
        image: '/projects/datahause/cover.webp',
        mobileImage: '/projects/datahause/mobile.webp',
        url: 'https://www.datahause.com/',
        year: '2024',
        technologies: ['Next.js', 'Tailwind CSS', 'Vercel'],
    },
    reclamiGasELuce: {
        id: 5,
        slug: 'reclamigaseluce',
        title: 'Reclami Gas e Luce',
        client: 'Reclami Gas e Luce',
        image: '/projects/reclamigaseluce/cover.webp',
        mobileImage: '/projects/reclamigaseluce/mobile.webp',
        url: 'https://www.reclamigaseluce.it/',
        year: '2026',
        technologies: ['Next.js', 'Tailwind CSS', 'Vercel'],
    },
    // Slug is dot-free on purpose: `PUBLIC_FILE` in `src/middleware.ts` treats any
    // dotted path as a static file, so `/projects/dpulses2.0` would skip the
    // locale redirect and 404. The asset folder matches the slug.
    dpulses2: {
        id: 6,
        slug: 'dpulses-2-0',
        title: 'Dpulses 2.0',
        client: 'Dpulses',
        image: '/projects/dpulses-2-0/cover.webp',
        mobileImage: '/projects/dpulses-2-0/mobile.webp',
        url: 'https://www.dpulses.com/',
        year: '2026',
        technologies: ['Next.js', 'Tailwind CSS', 'Vercel', 'Strapi'],
    },
}

const itProjects: LocalizedProject[] = [
    {
        ...sharedProjects.cheDesignerSei,
        role: 'Digital product partner',
        description:
            "Un'esperienza interattiva per Talent Garden pensata per promuovere corsi di design e raccogliere lead qualificati attraverso un quiz guidato.",
        highlights: [
            'Flusso quiz completo con transizioni animate tra le domande',
            'Integrazione HubSpot CMS per acquisizione lead nelle pagine risultato',
            'Caricamento sotto il secondo su edge network Vercel',
            'Consegna end-to-end in meno di 3 settimane, dal brief alla produzione',
        ],
        problem:
            'Talent Garden aveva bisogno di trasformare una campagna formativa in un percorso digitale coinvolgente e misurabile.',
        solution:
            'Ho costruito un quiz interattivo con risultato personalizzato, pagine dinamiche e integrazione HubSpot per la raccolta contatti.',
        outcome:
            'La campagna ha unito esperienza editoriale, lead generation e autonomia di gestione dei contenuti in un unico prodotto web.',
        showcaseOutcome:
            'Esperienza interattiva, lead generation e contenuti gestibili in un unico prodotto web.',
    },
    {
        ...sharedProjects.hubLombardini22,
        role: 'Digital product partner',
        description:
            "Un sito showcase per l'hub di innovazione di Lombardini22, con animazioni interattive, contenuti gestibili da CMS e un impianto editoriale coerente con il brand.",
        highlights: [
            'Animazione hero fisica costruita con Matter.js',
            'Integrazione Strapi per pubblicazione autonoma dei contenuti',
            'Transizioni scroll-driven per una lettura immersiva',
            'Layout responsive ottimizzato per desktop e mobile',
        ],
        problem:
            "Lombardini22 doveva raccontare un progetto di innovazione con un'esperienza digitale curata e facile da aggiornare.",
        solution:
            'Ho sviluppato un sito Next.js con CMS headless, animazioni interattive e componenti editoriali riutilizzabili.',
        outcome:
            'Il team può pubblicare contenuti in autonomia mantenendo una presenza digitale distintiva e performante.',
        showcaseOutcome:
            'Contenuti gestibili in autonomia dentro una presenza digitale distintiva e performante.',
    },
    {
        ...sharedProjects.dpulses,
        role: 'Digital product partner',
        description:
            "Il sito aziendale di Dpulses, uno studio brand-first che aveva bisogno di una presenza web veloce, chiara e coerente con un'identita visiva forte.",
        highlights: [
            'Traduzione fedele del concept Figma in un sito Next.js production-ready',
            'Core Web Vitals ottimizzati in verde',
            'Approccio mobile-first su tutti i breakpoint',
            'Preview deployment automatiche per il ciclo di revisione cliente',
        ],
        problem:
            'Dpulses aveva bisogno di rendere credibile e immediata la propria proposta online, senza appesantire il messaggio.',
        solution:
            'Ho trasformato il design in un sito veloce, responsive e semplice da far evolvere durante le revisioni.',
        outcome:
            'Il brand dispone di una presenza digitale essenziale, riconoscibile e pronta a convertire interesse in contatto.',
        showcaseOutcome:
            'Presenza digitale essenziale, riconoscibile e pronta a convertire interesse in contatto.',
    },
    {
        ...sharedProjects.datahause,
        role: 'Digital product partner',
        description:
            'Il sito marketing di DataHause, società di data analytics e business intelligence, progettato per comunicare credibilità tecnica in modo accessibile.',
        highlights: [
            'Sistema component-driven per assemblare rapidamente le pagine',
            'Structured data JSON-LD per migliorare la visibilita search',
            'Sezione metriche animata per valorizzare risultati e numeri chiave',
            'Accessibilita WCAG AA sugli elementi interattivi',
        ],
        problem:
            'DataHause doveva spiegare servizi tecnici a un pubblico business senza rendere il sito freddo o complesso.',
        solution:
            'Ho costruito un impianto chiaro con sezioni strutturate, CTA leggibili e componenti riutilizzabili.',
        outcome:
            'Il sito aiuta i visitatori a capire rapidamente il valore del servizio e a muoversi verso il contatto.',
        showcaseOutcome:
            'Offerta tecnica resa chiara per il pubblico business e orientata al contatto.',
    },
    {
        ...sharedProjects.reclamiGasELuce,
        role: 'Digital product partner',
        description:
            'ReclamiGasELuce.it è una piattaforma digitale pensata per semplificare la gestione dei reclami verso fornitori di luce e gas. Il progetto nasce con l’obiettivo di trasformare un processo spesso complesso, frammentato e poco accessibile in un’esperienza guidata, chiara e automatizzata, dalla compilazione del reclamo fino all’invio formale tramite PEC o alla successiva gestione della pratica.',
        highlights: [
            'UX guidata per la compilazione del reclamo',
            'Flusso personalizzato in base a fornitore, problema e modello selezionato',
            'Pagamenti online integrati',
            'Possibilità di invio autonomo o delegato tramite PEC',
            'Integrazione con Notion come CRM e backoffice operativo',
            'Gestione utenti con area personale e accesso tramite credenziali',
            'Upload documenti e archiviazione file',
            'Integrazione con firma digitale e prenotazione consulenze',
            'Tracciamento analytics tramite Google Tag Manager e Meta Pixel',
            'Architettura pensata per scalare verso servizi aggiuntivi e automazioni future',
        ],
        problem:
            'Gli utenti che devono presentare un reclamo al proprio fornitore di energia si trovano spesso davanti a moduli poco chiari, procedure diverse da azienda ad azienda e passaggi burocratici difficili da gestire in autonomia. Allo stesso tempo, il team interno aveva bisogno di un sistema più strutturato per raccogliere i dati, qualificare le pratiche, monitorare lo stato dei reclami e ridurre il lavoro manuale operativo.',
        solution:
            'È stata progettata e sviluppata una piattaforma web con un flusso guidato per la creazione del reclamo, basato su società, problematiche e modelli predefiniti. L’utente può compilare i dati necessari, caricare eventuali documenti, effettuare il pagamento online e scegliere se inviare autonomamente il reclamo o delegarne l’invio. La piattaforma integra strumenti esterni per la gestione dei pagamenti, l’invio email, la firma digitale, la prenotazione di consulenze e il tracciamento analytics. Il backoffice è collegato a Notion, utilizzato come CRM operativo per gestire le pratiche, assegnare ID identificativi e monitorare l’avanzamento dei casi.',
        outcome:
            'Il risultato è un MVP evoluto che digitalizza un processo tradizionalmente manuale, migliorando l’esperienza utente e riducendo il carico operativo del team. La piattaforma permette di raccogliere reclami in modo strutturato, automatizzare parte del processo di gestione e abilitare nuovi servizi come consulenze, conciliazione ARERA e gestione avanzata delle pratiche.',
        showcaseOutcome:
            'MVP evoluto che raccoglie reclami strutturati e riduce il lavoro operativo del team.',
    },
    {
        ...sharedProjects.dpulses2,
        role: 'Digital product partner',
        description:
            "La seconda versione del sito Dpulses, che accompagna il riposizionamento dello studio da presenza brand-first a piattaforma di sistemi AI per le operations B2B. Il sito spiega come i dati sparsi tra ERP, CRM, caselle email e fogli di calcolo diventano un unico layer decisionale, con un quiz di assessment AI come porta d'ingresso e un backend Strapi che lascia al cliente il pieno controllo dei contenuti.",
        highlights: [
            'Ricostruzione completa attorno al nuovo posizionamento, da vetrina di studio a sito di prodotto',
            'Quiz di assessment AI che guida il visitatore a individuare il proprio collo di bottiglia operativo e qualifica il lead',
            'Contenuti gestiti in Strapi: testi, case study e sezioni si aggiornano senza intervento dev',
            'Metriche chiave in evidenza fin dalla hero per rendere misurabile la proposta',
            'Sezioni solutions, before/after e case study per settore su componenti riutilizzabili',
            'Tabella comparativa e FAQ per sciogliere le obiezioni prima del contatto',
            'Quiz e form di contatto come punti di conversione, richiamati da CTA ricorrenti',
        ],
        problem:
            "Dopo il cambio di posizionamento il sito esistente non raccontava più cosa vende Dpulses: parlava di identità visiva mentre l'azienda proponeva sistemi AI per le operations, una vendita che ha bisogno di prove e numeri. Ogni modifica ai contenuti passava inoltre dallo sviluppo, rallentando un racconto commerciale che cambia spesso.",
        solution:
            "Ho riprogettato e ricostruito il sito attorno al nuovo racconto: hero con promessa e metriche chiave, sezione solutions sui tre problemi operativi risolti, case study per settore con risultati misurati e un quiz di assessment AI che porta il visitatore a scoprire il proprio collo di bottiglia operativo prima di lasciare i contatti. L'intero sito è gestito da Strapi, così il team aggiorna testi, case study e sezioni in autonomia.",
        outcome:
            "Dpulses ha un sito che rende comprensibile un'offerta tecnica complessa a un pubblico business, qualifica le richieste tramite il quiz prima della prima call e resta aggiornabile dal team senza passare dallo sviluppo.",
        showcaseOutcome:
            'Offerta AI resa comprensibile, lead qualificati dal quiz e contenuti aggiornabili in autonomia.',
    },
]

const enProjects: LocalizedProject[] = [
    {
        ...sharedProjects.cheDesignerSei,
        role: 'Digital product partner',
        description:
            'An interactive campaign experience for Talent Garden, built to promote design courses and capture qualified leads through a guided quiz.',
        highlights: [
            'Designed and built the full quiz flow with animated transitions',
            'Integrated HubSpot CMS for lead capture on result pages',
            "Achieved sub-second loading on Vercel's edge network",
            'Shipped end-to-end in under 3 weeks, from brief to production',
        ],
        problem:
            'Talent Garden needed to turn an education campaign into a measurable digital experience that people would actually complete.',
        solution:
            'I built an interactive quiz with personalized results, dynamic pages, and HubSpot lead capture.',
        outcome:
            'The campaign connected editorial experience, lead generation, and content autonomy in one web product.',
        showcaseOutcome:
            'Interactive experience, lead generation, and managed content in one web product.',
    },
    {
        ...sharedProjects.hubLombardini22,
        role: 'Digital product partner',
        description:
            "A showcase website for Lombardini22's innovation hub, with interactive animation, CMS-managed content, and an editorial structure aligned with the brand.",
        highlights: [
            'Built a physics-based hero animation with Matter.js',
            'Integrated Strapi so the team can publish content independently',
            'Implemented scroll-driven transitions for immersive reading',
            'Delivered a responsive layout for desktop and mobile use',
        ],
        problem:
            'Lombardini22 needed to present an innovation initiative through a distinctive digital experience that could stay easy to update.',
        solution:
            'I developed a Next.js site with a headless CMS, interactive animation, and reusable editorial components.',
        outcome:
            'The team can publish independently while keeping a polished, performant digital presence.',
        showcaseOutcome:
            'Independent publishing inside a distinctive, polished, and performant digital presence.',
    },
    {
        ...sharedProjects.dpulses,
        role: 'Digital product partner',
        description:
            'The company website for Dpulses, a brand-first studio that needed a fast, clear web presence aligned with a bold visual identity.',
        highlights: [
            'Translated the Figma concept into a production-ready Next.js build',
            'Optimized Core Web Vitals to green',
            'Built mobile-first across breakpoints',
            'Used Vercel preview deployments for client review',
        ],
        problem:
            'Dpulses needed to make its online positioning clear and credible without overcomplicating the message.',
        solution:
            'I turned the design into a fast, responsive site that could evolve smoothly during reviews.',
        outcome:
            'The brand now has a concise, recognizable presence ready to convert interest into contact.',
        showcaseOutcome:
            'A concise, recognizable digital presence ready to convert interest into contact.',
    },
    {
        ...sharedProjects.datahause,
        role: 'Digital product partner',
        description:
            'The marketing website for DataHause, a data analytics and BI consultancy, built to communicate technical credibility in accessible language.',
        highlights: [
            'Created a component-driven layout system for fast page assembly',
            'Implemented JSON-LD structured data for search visibility',
            'Built animated metrics to highlight business value',
            'Checked interactive elements against WCAG AA accessibility expectations',
        ],
        problem:
            'DataHause needed to explain technical services to business buyers without making the site feel cold or complex.',
        solution:
            'I built a clear structure with readable sections, visible CTAs, and reusable components.',
        outcome: 'The site helps visitors quickly understand the offer and move toward contact.',
        showcaseOutcome:
            'A technical offer made clear for business buyers and oriented toward contact.',
    },
    {
        ...sharedProjects.reclamiGasELuce,
        role: 'Digital product partner',
        description:
            'ReclamiGasELuce.it is a digital platform designed to simplify the management of complaints against gas and electricity suppliers. The project was created to turn a process that is often complex, fragmented, and hard to access into a guided, clear, and automated experience, from complaint completion through formal PEC submission or the later management of the case.',
        highlights: [
            'Guided UX for completing the complaint',
            'Personalized flow based on supplier, issue, and selected template',
            'Integrated online payments',
            'Option for autonomous or delegated PEC submission',
            'Notion integration as CRM and operational backoffice',
            'User management with personal area and credential-based access',
            'Document upload and file storage',
            'Digital signature and consultation booking integrations',
            'Analytics tracking through Google Tag Manager and Meta Pixel',
            'Architecture designed to scale toward additional services and future automation',
        ],
        problem:
            'Users who need to submit a complaint to their energy supplier often face unclear forms, procedures that vary from company to company, and bureaucratic steps that are difficult to manage independently. At the same time, the internal team needed a more structured system to collect data, qualify cases, monitor complaint status, and reduce manual operational work.',
        solution:
            'A web platform was designed and developed with a guided flow for creating a complaint, based on companies, issues, and predefined templates. Users can enter the required data, upload supporting documents, complete online payment, and choose whether to send the complaint themselves or delegate the submission. The platform integrates external tools for payments, email sending, digital signature, consultation booking, and analytics tracking. The backoffice is connected to Notion, used as an operational CRM to manage cases, assign identifying IDs, and monitor progress.',
        outcome:
            'The result is an evolved MVP that digitalizes a traditionally manual process, improving the user experience and reducing the team’s operational workload. The platform makes it possible to collect complaints in a structured way, automate part of the management process, and enable new services such as consultations, ARERA conciliation, and advanced case management.',
        showcaseOutcome:
            'An evolved MVP that collects structured complaints and reduces team workload.',
    },
    {
        ...sharedProjects.dpulses2,
        role: 'Digital product partner',
        description:
            "The second iteration of the Dpulses website, built around the studio's repositioning from a brand-first presence to AI systems for B2B operations. The site explains how data scattered across ERP, CRM, inboxes, and spreadsheets becomes a single decision layer, with an AI assessment quiz as the way in and a Strapi backend that hands the client full control of the content.",
        highlights: [
            'Rebuilt the site around a new positioning, from studio showcase to product site',
            'Built an AI assessment quiz that walks visitors to their own operational bottleneck and qualifies the lead',
            'Wired the site to Strapi so copy, case studies, and sections change with no dev involvement',
            'Led with headline metrics so the promise reads as measurable from the hero',
            'Built solutions, before/after, and per-industry case studies from reusable components',
            'Added a comparison table and FAQ to answer objections ahead of contact',
            'Funnelled CTAs into the quiz and the contact form as the two conversion points',
        ],
        problem:
            'After the repositioning the existing site no longer described what Dpulses sells: it spoke about visual identity while the company was selling AI systems for operations, a sale that needs evidence and numbers. Every content change also had to go through development, slowing down a commercial story that shifts often.',
        solution:
            'I redesigned and rebuilt the site around the new story: a hero carrying the promise and the key metrics, a solutions section covering the three operational problems solved, per-industry case studies with measured results, and an AI assessment quiz that leads visitors to their own operational bottleneck before they hand over their details. The whole site runs on Strapi, so the team updates copy, case studies, and sections on its own.',
        outcome:
            'Dpulses now has a site that makes a complex technical offer legible to business buyers, qualifies enquiries through the quiz before the first call, and stays editable by the team without going through development.',
        showcaseOutcome:
            'A complex AI offer made legible, leads qualified by the quiz, content owned by the client.',
    },
]

const it = {
    common: {
        skipToContent: 'Vai al contenuto',
        nav: {
            about: 'Chi sono',
            experiences: 'Esperienze',
            projects: 'Progetti',
            services: 'Servizi',
            books: 'Libreria',
            contacts: 'Contatti',
            bookCall: 'Consulenza gratuita',
            resume: 'CV',
            openMenu: 'Apri menu',
            closeMenu: 'Chiudi menu',
            switchLanguage: 'Cambia lingua',
        },
        footer: {
            tagline:
                'Creo siti e prodotti digitali che aiutano le aziende a farsi scegliere, lavorare meglio e crescere.',
            links: {
                about: 'Chi sono',
                experiences: 'Esperienze',
                projects: 'Progetti',
                blog: 'Blog',
                books: 'Libreria',
                contacts: 'Contatti',
                services: 'Servizi',
            },
            socials: {
                linkedin: 'LinkedIn',
                github: 'GitHub',
                email: 'Email',
            },
            privacySettings: 'Impostazioni privacy',
            rights: '',
        },
        cta: {
            book: 'Prenota una consulenza gratuita',
            bookMicrocopy: '30 minuti · senza impegno · nessun preventivo a sorpresa',
            tellProject: 'Raccontami il tuo progetto',
            project: 'Vedi il progetto',
            liveSite: 'Visita il sito',
            caseStudy: 'Vedi il progetto',
            backHome: 'Torna alla home',
            backProjects: 'Torna ai progetti',
            seePastWork: 'Guarda i lavori realizzati',
            previousProject: 'Progetto precedente',
            nextProject: 'Progetto successivo',
        },
    },
    metadata: {
        home: {
            title: 'Francesco Cipolla - Digital Product Partner',
            description:
                'Digital product partner e ingegnere informatico: esperienza in prodotti web, streaming, design e sistemi digitali.',
        },
        services: {
            title: 'Siti web e digitalizzazione per aziende - Francesco Cipolla',
            description:
                'Consulenza digitale, siti web per aziende, applicazioni web e automazioni per trasformare visite, processi e idee in risultati concreti.',
        },
        landing: {
            title: 'Sviluppatore web freelance a Trapani - Siti web per attività e professionisti',
            description:
                'Siti web, landing page e applicazioni per attività locali, studi professionali, ristoranti, strutture ricettive e startup di Trapani e provincia. Prima call gratuita, da remoto o in presenza.',
        },
        landingPrivacy: {
            title: 'Informativa privacy - Sviluppatore web a Trapani',
            description:
                'Come tratto i dati personali raccolti tramite il modulo di contatto, le prenotazioni e gli strumenti di analisi della pagina dedicata a Trapani e provincia.',
        },
        about: {
            title: 'Chi sono - Francesco Cipolla',
            description:
                'Digital product partner e ingegnere informatico: esperienza in prodotti web, streaming, design e sistemi digitali.',
        },
        projects: {
            title: 'Progetti - Francesco Cipolla',
            description:
                'Una selezione di progetti web, applicazioni e piattaforme digitali realizzate per aziende, studi e prodotti in produzione.',
        },
        contacts: {
            title: 'Contatti - Francesco Cipolla',
            description:
                'Contatta Francesco Cipolla o prenota una consulenza per parlare di siti, applicazioni, automazioni e progetti digitali.',
        },
        blog: {
            title: 'Blog - Francesco Cipolla',
            description: 'Appunti su prodotto digitale, sviluppo web, design e tecnologia.',
        },
        books: {
            title: 'Libreria - Francesco Cipolla',
            description:
                'Qualche libro che ho letto e che mi è piaciuto — business, design, crescita personale e narrativa. La mia libreria digitale, solo per divertimento.',
        },
    },
    books: {
        title: 'Libreria',
        lead: 'Qualche libro che ho letto e che mi è piaciuto: la mia libreria digitale, solo per divertimento. Sfilane uno dallo scaffale.',
        filterLabel: 'Filtra per categoria',
        filterAll: 'Tutti',
        close: 'Chiudi dettagli',
        spineLabel: '{title} di {author}. Apri i dettagli.',
        categories: {
            Business: 'Business',
            'Cibo & vino': 'Cibo & vino',
            Creatività: 'Creatività',
            'Crescita personale': 'Crescita personale',
            Design: 'Design',
            Economia: 'Economia',
            Marketing: 'Marketing',
            Narrativa: 'Narrativa',
            Scienza: 'Scienza',
            Sport: 'Sport',
            Viaggi: 'Viaggi',
        },
    },
    home: {
        heroDisclaimer:
            'Costruisco prodotti digitali, siti e sistemi web con Next.js, React e attenzione al risultato di business.',
        descriptions: [
            [{ text: 'digital product partner' }],
            [{ text: 'ingegnere informatico' }],
            [{ text: 'appassionato di design' }],
            [{ text: 'cestista della domenica' }],
            [{ text: 'kitesurfer principiante' }],
        ],
        experiencesTitle: 'esperienze',
        experiencesQualifier: { label: 'in azienda', placement: 'after' as const },
        projectsTitle: 'progetti freelance',
        contactsTitle: 'contatti',
        scheduleTitle: 'Prenota una consulenza',
        scrollDownAlt: 'Scorri verso il basso',
    },
    experiences: [
        {
            company: 'FIFA+',
            logo: '/companies/fifa.webp',
            position: 'Senior Front-end Engineer (Contractor)',
            period: 'Giu 2023 - Presente',
            description:
                'Sviluppo e manutenzione di una SPA React per lo streaming sportivo, incluse funzionalità core come il player.',
        },
        {
            company: 'Globant',
            logo: '/companies/globant.webp',
            position: 'Senior Web UI Developer',
            period: 'Ago 2023 - Presente',
            description:
                "Dopo l'acquisizione della divisione CHILI Tech da parte di Globant, continuo a contribuire agli stessi prodotti streaming.",
        },
        {
            company: 'CHILI',
            logo: '/companies/chili.webp',
            position: 'Senior Front-end Engineer',
            period: 'Nov 2021 - Dic 2024',
            description:
                'Sviluppo e manutenzione del sito web e della Smart TV app su dispositivi Samsung, LG, Sony e altri.',
        },
        {
            company: 'Softlab S.p.A.',
            logo: '/companies/softlab.webp',
            position: 'Front-end Engineer',
            period: 'Nov 2017 - Nov 2021',
            description:
                'Sviluppo di applicazioni enterprise per un grande gruppo assicurativo e ruolo di vice team leader frontend.',
        },
    ],
    services: {
        hero: {
            eyebrow: 'Siti, web app e automazioni AI',
            title: 'Non ti serve un sito più bello. Ti serve un sito che porti clienti.',
            lead: 'Se ti trovano online ma non capiscono subito perché scegliere te, ogni visita è un’occasione persa.',
            secondary:
                'Aiuto aziende e professionisti a trasformare le visite in contatti, i processi manuali in ore risparmiate e le idee in prodotti.',
        },
        proof: {
            eyebrow: 'Esperienza su prodotti e aziende reali',
            names: [
                'FIFA+',
                'CHILI',
                'Talent Garden',
                'Lombardini22',
                'Groupama',
                'Reclami Gas e Luce',
                'Dpulses',
                'DataHause',
            ],
            stats: [
                { value: '8+', label: 'anni su prodotti web in produzione' },
                { value: '20+', label: 'progetti web consegnati' },
                { value: 'IT/EN', label: 'lavoro con clienti italiani e internazionali' },
            ],
        },
        profile: {
            eyebrow: 'Chi sono',
            title: 'Lavori con una persona sola, dall’idea alla messa online.',
            description:
                'Da oltre 8 anni costruisco prodotti web che vanno in produzione: piattaforme di streaming, siti aziendali e applicazioni su misura. Unisco visione di prodotto, cura dell’interfaccia e basi tecniche solide, così non devi coordinare più figure diverse.',
            imageAlt: 'Francesco Cipolla, ingegnere informatico e digital product partner',
            imageCaption: 'Francesco Cipolla / prodotto, design, sviluppo',
        },
        serviceIntro: {
            eyebrow: 'Soluzioni',
            title: 'Parto dal problema che riconosci, non dalla soluzione tecnica.',
            description:
                'Scegliamo insieme il pezzo digitale più piccolo e concreto che porta un risultato, senza costruire più del necessario.',
            ctaLabel: 'Parliamo del tuo caso',
            ctaHelperTitle: 'Non devi scegliere nulla.',
            ctaHelper: 'In call capiamo insieme da dove partire.',
        },
        buckets: [
            {
                title: 'Growth',
                label: 'Convertire meglio online',
                plainLabel: 'Farti contattare meglio',
                situation:
                    "La tua presenza online c'è, ma non dice abbastanza in fretta cosa fai e perché scegliere te. Chi arriva, se ne va.",
                description:
                    'Siti web, landing page e percorsi digitali che spiegano il valore, aumentano la fiducia e rendono più facile contattarti.',
            },
            {
                title: 'Operations',
                label: 'Ridurre lavoro manuale',
                plainLabel: 'Risparmiare tempo operativo',
                situation:
                    'Preventivi, richieste e dati rimbalzano tra email, fogli e chat invece di stare in un unico posto. Il team perde ore in copia-incolla.',
                description:
                    'Applicazioni interne, dashboard, integrazioni e automazioni per collegare strumenti e rendere i processi più fluidi.',
            },
            {
                title: 'Product',
                label: 'Lanciare idee digitali',
                plainLabel: "Lanciare un'idea digitale",
                situation:
                    'Hai in testa un portale, una dashboard o un nuovo strumento digitale, ma manca chi lo trasformi da idea a prodotto che la gente usa davvero.',
                description:
                    'MVP, portali clienti e web app costruiti con attenzione a UX, solidità tecnica e possibilità di evolvere nel tempo.',
            },
            {
                title: 'Support',
                label: 'Migliorare quello che hai',
                plainLabel: 'Migliorare quello che hai già',
                situation:
                    "Hai già un sito, un'app o un flusso di lavoro, ma è lento, fragile o non fa più quello che ti serve.",
                description:
                    'Interventi su prodotti esistenti: correzioni, miglioramenti e nuove funzionalità senza ripartire da zero.',
            },
        ],
        capabilities: {
            eyebrow: 'Cosa costruisco',
            title: "Dalla prima landing page all'app che usano i tuoi clienti.",
            description:
                'La soluzione tecnica la scegliamo sul tuo problema — questi sono i mattoni con cui la costruisco.',
            items: [
                {
                    key: 'websites',
                    name: 'Siti web & Landing page',
                    description:
                        'Pagine veloci e chiare, pensate per trasformare i visitatori in contatti.',
                },
                {
                    key: 'webApps',
                    name: 'Web app & Portali',
                    description:
                        'MVP, portali clienti e aree riservate su misura, pronti a crescere.',
                },
                {
                    key: 'mobile',
                    name: 'App mobile cross-platform',
                    description: "Un'unica app per iOS e Android: un solo sviluppo, meno costi.",
                },
                {
                    key: 'ai',
                    name: 'Automazioni AI',
                    description:
                        "Attività ripetitive automatizzate dove l'AI fa davvero risparmiare tempo.",
                },
            ],
        },
        cases: {
            eyebrow: 'Casi selezionati',
            title: 'Progetti reali che puoi visitare online.',
            description:
                'Ogni progetto parte da un bisogno diverso: acquisire contatti, raccontare un brand, pubblicare contenuti o rendere chiara una proposta tecnica.',
            seeAllCta: 'Vedi tutti i progetti',
        },
        process: {
            eyebrow: 'Metodo',
            title: 'Un percorso semplice, dall’idea alla produzione.',
            steps: [
                {
                    title: 'Consulenza iniziale',
                    description:
                        'Capisco obiettivi, vincoli, pubblico e qual è il problema vero da risolvere.',
                },
                {
                    title: 'Mappa della soluzione',
                    description:
                        'Definiamo priorità, contenuti, funzionalità e primo rilascio utile.',
                },
                {
                    title: 'Sviluppo iterativo',
                    description:
                        'Progetto e sviluppo con review frequenti, preview online e scelte tecniche spiegate in modo chiaro.',
                },
                {
                    title: 'Lancio e miglioramento',
                    description:
                        'Portiamo online, misuriamo le azioni importanti e decidiamo cosa ottimizzare dopo.',
                },
            ],
        },
        faq: {
            eyebrow: 'Domande frequenti',
            title: 'Prima della consulenza.',
            items: [
                {
                    question: 'Lavori solo su siti web?',
                    answer: 'No. Il sito è spesso il punto di partenza, ma posso lavorare anche su applicazioni web, dashboard, aree riservate, integrazioni e automazioni.',
                },
                {
                    question: 'Puoi seguire anche UX e struttura dei contenuti?',
                    answer: 'Sì. Posso aiutarti a chiarire flussi, gerarchia dei contenuti e interfacce. Se serve una direzione visual specialistica, la definiamo nel progetto.',
                },
                {
                    question: 'Come funziona la consulenza iniziale?',
                    answer: 'Parliamo del problema, dello stato attuale, degli obiettivi e del primo risultato utile. Da lì preparo una proposta coerente con scope e priorità.',
                },
                {
                    question: 'Parliamo di budget nella call?',
                    answer: 'Sì, ma senza pacchetti preconfezionati. Prima capiamo il perimetro, poi ti propongo la strada più breve per ottenere un risultato.',
                },
                {
                    question: 'Puoi lavorare con team o agenzie già esistenti?',
                    answer: 'Sì. Posso integrarmi in processi esistenti oppure gestire direttamente le parti digitali concordate.',
                },
            ],
        },
        booking: {
            eyebrow: 'Prossimo passo',
            title: 'Parliamone: porta il tuo problema, esci con una direzione.',
            description:
                "Senza impegno e senza preventivi a sorpresa. Sito, processo o idea: dimmi dov'è il blocco.",
            callDuration: '30 minuti',
            callIntro:
                'Una chiacchierata, non una presentazione di vendita. Se non sono la persona giusta, te lo dico subito.',
            formLinkLabel: 'Preferisci scrivere? Vai al form →',
        },
    },
    landing: {
        nav: {
            cta: 'Prenota una call',
        },
        footer: {
            note: 'Sviluppatore web freelance per Trapani e provincia.',
            rights: 'Tutti i diritti riservati.',
            privacy: 'Informativa privacy',
        },
        seo: {
            name: 'Francesco Cipolla, sviluppatore web freelance a Trapani',
            description:
                'Siti web, landing page, web app e automazioni per attività locali, studi professionali, strutture ricettive e startup di Trapani e provincia. Da remoto o in presenza.',
            serviceTypes: [
                'Realizzazione siti web',
                'Sviluppo web app',
                'Landing page',
                'Automazioni',
                'Consulenza digitale',
            ],
        },
        hero: {
            eyebrow: 'Sviluppatore web freelance · Trapani e provincia',
            title: 'Un sito web che porta clienti alla tua attività a Trapani.',
            lead: 'Se chi ti cerca online non capisce subito cosa fai e perché scegliere te, ogni visita è un cliente perso. Creo siti chiari e veloci per attività e professionisti di Trapani, Marsala, Mazara del Vallo, Alcamo, Erice, Castelvetrano e di tutta la provincia.',
            secondary:
                'Lavoro da remoto e, quando serve, di persona in provincia di Trapani. Parli sempre con me, dalla prima call alla messa online.',
        },
        proof: {
            eyebrow: 'Esperienza su prodotti e aziende reali',
        },
        serviceIntro: {
            eyebrow: 'Per chi lavoro',
            title: 'Parto dalla tua attività, non dalla tecnologia.',
            description:
                'Che tu abbia un negozio a Trapani, uno studio a Marsala o un’idea da lanciare, scegliamo insieme il pezzo digitale più piccolo e concreto che porta un risultato, senza costruire più del necessario.',
            ctaLabel: 'Parliamo della tua attività',
            ctaHelperTitle: 'Non devi sapere cosa chiedere.',
            ctaHelper: 'In call capiamo insieme da dove partire.',
        },
        audiences: [
            {
                title: 'Attività locali e PMI',
                situation:
                    'Un negozio, un artigiano, un’officina o una piccola azienda del territorio che vuole farsi trovare su Google e ricevere richieste invece di telefonate perse.',
            },
            {
                title: 'Studi professionali',
                situation:
                    'Avvocati, commercialisti, medici e architetti: un sito sobrio e autorevole che spiega cosa fai, come lavori e come fissare una consulenza.',
            },
            {
                title: 'Ristorazione, ospitalità e commercio',
                situation:
                    'Ristoranti, B&B, cantine, strutture ricettive e negozi: menu, camere e prodotti presentati bene, con contatti a portata di pollice, anche per i turisti stranieri.',
            },
            {
                title: 'Startup e prodotti digitali',
                situation:
                    'Un’idea che deve diventare un MVP, una web app o un portale clienti: costruiamo la prima versione che gli utenti usano davvero.',
            },
        ],
        capabilities: {
            eyebrow: 'Cosa costruisco',
            title: 'Dal sito vetrina all’applicazione su misura.',
            description:
                'La soluzione tecnica la scegliamo sul tuo problema. Questi sono i mattoni con cui la costruisco.',
            items: [
                {
                    key: 'websites',
                    name: 'Siti web e landing page',
                    description:
                        'Pagine veloci, chiare e pensate per le ricerche locali, con un obiettivo preciso: farti chiamare o scrivere.',
                },
                {
                    key: 'webApps',
                    name: 'Web app e portali',
                    description:
                        'Aree riservate, prenotazioni, gestionali leggeri e portali clienti su misura, pronti a crescere.',
                },
                {
                    key: 'mobile',
                    name: 'App mobile',
                    description: 'Un’unica app per iOS e Android: un solo sviluppo, meno costi.',
                },
                {
                    key: 'ai',
                    name: 'Automazioni',
                    description:
                        'Richieste, preventivi e dati che si gestiscono da soli, dove l’automazione fa davvero risparmiare tempo.',
                },
            ],
        },
        cases: {
            eyebrow: 'Lavori realizzati',
            title: 'Progetti veri, andati in produzione.',
            description:
                'Una selezione dei progetti che ho consegnato. Ognuno parte da un bisogno diverso: acquisire contatti, raccontare un brand, pubblicare contenuti o rendere chiara un’offerta.',
        },
        process: {
            eyebrow: 'Come lavoriamo',
            title: 'Un percorso semplice, dalla call alla messa online.',
            steps: [
                {
                    title: 'Call gratuita',
                    description:
                        'Parliamo della tua attività, dei clienti che vuoi raggiungere e del problema vero da risolvere.',
                },
                {
                    title: 'Proposta su misura',
                    description:
                        'Definiamo priorità, contenuti e primo rilascio utile. Ricevi un preventivo chiaro, costruito sul tuo caso.',
                },
                {
                    title: 'Sviluppo con anteprime',
                    description:
                        'Progetto e sviluppo con anteprime online frequenti, così vedi il sito crescere e puoi correggere la rotta.',
                },
                {
                    title: 'Online e assistenza',
                    description:
                        'Pubblichiamo, misuriamo le azioni importanti e decidiamo insieme cosa migliorare dopo.',
                },
            ],
        },
        profile: {
            eyebrow: 'Chi sono',
            title: 'Un solo referente, dall’idea alla messa online.',
            description:
                'Sono Francesco Cipolla, sviluppatore web freelance. Da oltre 8 anni costruisco prodotti web che vanno in produzione, dalle piattaforme di streaming ai siti aziendali. Oggi metto la stessa cura al servizio di attività e professionisti di Trapani e provincia: niente intermediari, niente gergo tecnico, solo cose che funzionano.',
            imageAlt: 'Francesco Cipolla, sviluppatore web freelance',
            imageCaption: 'Francesco Cipolla / sviluppatore web freelance',
            stats: [
                { value: '8+', label: 'anni su prodotti web in produzione' },
                { value: '20+', label: 'progetti web consegnati' },
                { value: 'IT/EN', label: 'lavoro con clienti italiani e internazionali' },
            ],
        },
        faq: {
            eyebrow: 'Domande frequenti',
            title: 'Prima di prenotare la call.',
            items: [
                {
                    question: 'Quanto costa un sito web per un’attività a Trapani?',
                    answer: 'Dipende da cosa ti serve davvero: una pagina semplice per farti trovare è molto diversa da un sito con prenotazioni o un’area riservata. Per questo non pubblico listini. Dopo una call gratuita di 30 minuti preparo un preventivo su misura, chiaro e senza sorprese, con le priorità e il primo risultato utile.',
                },
                {
                    question: 'Lavori solo da remoto o anche in presenza?',
                    answer: 'Entrambe le cose. Quasi tutto il lavoro si fa bene a distanza, con call e anteprime online. Se preferisci incontrarci, posso venire da te in provincia di Trapani: Marsala, Mazara del Vallo, Alcamo, Erice, Castelvetrano e dintorni.',
                },
                {
                    question: 'Quanto tempo serve per avere il sito online?',
                    answer: 'Per un sito vetrina o una landing page di solito servono alcune settimane dal via libera, a patto che testi e foto arrivino in tempo. Portali e web app si pianificano a tappe, partendo da un primo rilascio utile. Durante la call ti dico una stima realistica per il tuo caso.',
                },
                {
                    question: 'Chi si occupa di testi, foto e logo?',
                    answer: 'Ti aiuto a strutturare e scrivere i contenuti che contano. Per foto professionali o un logo nuovo posso coordinarmi con chi già lavora con te, oppure indicarti professionisti del territorio se non ne hai.',
                },
                {
                    question: 'Il mio sito sarà trovabile su Google?',
                    answer: 'Costruisco ogni sito con basi solide per i motori di ricerca: struttura chiara, velocità e contenuti pensati per le ricerche locali, come “avvocato a Trapani” o “ristorante a Erice”. Nessuno può garantire una posizione, ma ti metto nelle condizioni migliori per essere trovato.',
                },
                {
                    question: 'E dopo la messa online, chi si occupa della manutenzione?',
                    answer: 'Resto il tuo riferimento per aggiornamenti, correzioni e piccole modifiche. Decidiamo insieme come gestire il sito dopo il lancio, in base a quanto vuoi essere autonomo.',
                },
                {
                    question: 'Lavori con studi professionali, ristoranti e strutture ricettive?',
                    answer: 'Sì, sono tra i casi più frequenti: un sito sobrio e autorevole per uno studio, menu e contatti chiari per un locale, camere e servizi presentati bene per una struttura, in italiano e in inglese per i turisti.',
                },
                {
                    question: 'Ho già un sito vecchio o lento: si può sistemare?',
                    answer: 'Sì. Dopo una prima analisi decidiamo se conviene migliorarlo o rifarlo, senza ripartire da zero quando non serve.',
                },
            ],
        },
        booking: {
            eyebrow: 'Prossimo passo',
            title: 'Parliamone: porta la tua attività, esci con una direzione.',
            description:
                'Una call gratuita di 30 minuti, senza impegno. Se ha senso lavorare insieme, dopo la call preparo un preventivo su misura.',
            callDuration: '30 minuti',
            callIntro:
                'Una chiacchierata, non una presentazione di vendita. Se non sono la persona giusta, te lo dico subito.',
            formLinkLabel: 'Preferisci scrivere? Vai al modulo ↓',
        },
        form: {
            eyebrow: 'Preferisci scrivere?',
            title: 'Raccontami la tua attività.',
            intro: 'Bastano due righe su cosa fai e su cosa vorresti dal tuo sito. Rispondo entro 24 ore, sempre io.',
            emailLead: 'Oppure scrivimi direttamente a',
            success: {
                title: 'Messaggio ricevuto.',
                body: 'Ti rispondo entro 24 ore. Se hai fretta, puoi prenotare subito una call dal calendario in questa pagina.',
            },
            consent: {
                text: 'Inviando il modulo i tuoi dati saranno usati solo per rispondere alla tua richiesta.',
                linkLabel: 'Leggi l’informativa privacy',
            },
        },
        privacy: {
            eyebrow: 'Informativa',
            title: 'Informativa sulla privacy',
            updated: 'Ultimo aggiornamento: 2 dicembre 2026',
            intro: 'Questa pagina spiega quali dati personali raccolgo quando usi la pagina dedicata ai servizi web per Trapani e provincia, perché li uso e quali sono i tuoi diritti, ai sensi del Regolamento UE 2016/679 (GDPR).',
            backLabel: 'Torna alla pagina',
            contactLead: 'Per qualsiasi richiesta scrivi a',
            sections: [
                {
                    title: 'Titolare del trattamento',
                    paragraphs: [
                        'Il titolare del trattamento è Francesco Cipolla, sviluppatore web freelance.',
                    ],
                    contact: true,
                },
                {
                    title: 'Quali dati raccolgo',
                    paragraphs: [
                        'Raccolgo solo i dati che mi lasci tu o che servono al funzionamento della pagina:',
                    ],
                    items: [
                        'Modulo di contatto: nome, indirizzo email, nome dell’azienda (facoltativo), tipo di esigenza e testo del messaggio. Il messaggio mi arriva via email tramite il servizio Resend.',
                        'Prenotazione della call: nome, email e le informazioni che inserisci nel calendario di Cal.com, che si carica all’interno della pagina.',
                        'Dati di navigazione e statistiche: pagine visitate e azioni compiute (ad esempio il clic su “Prenota una call”), rilevati con Google Analytics e Vercel Analytics solo se accetti i cookie di analisi.',
                    ],
                },
                {
                    title: 'Perché li uso e su quale base',
                    items: [
                        'Rispondere ai messaggi del modulo e gestire la prenotazione della call: sono attività richieste da te prima di un eventuale incarico (art. 6.1.b GDPR).',
                        'Statistiche sull’uso della pagina, per capire cosa funziona e migliorarla: solo con il tuo consenso (art. 6.1.a GDPR), che puoi negare o revocare in ogni momento.',
                        'Sicurezza e prevenzione degli abusi, ad esempio limitando l’invio ripetuto del modulo: legittimo interesse (art. 6.1.f GDPR).',
                    ],
                },
                {
                    title: 'Con chi condivido i dati',
                    paragraphs: [
                        'Non vendo i tuoi dati. Per far funzionare la pagina mi appoggio a fornitori di servizi, che trattano i dati per le finalità indicate sopra:',
                    ],
                    items: [
                        'Vercel, per l’hosting della pagina (e per Vercel Analytics, solo con consenso).',
                        'Resend, per l’invio via email dei messaggi del modulo.',
                        'Cal.com, per le prenotazioni.',
                        'Google, per Google Analytics, solo con consenso.',
                    ],
                },
                {
                    title: 'Trasferimenti fuori dall’Unione europea',
                    paragraphs: [
                        'Alcuni di questi fornitori possono trattare dati anche fuori dallo Spazio economico europeo. In questi casi il trasferimento avviene con le garanzie previste dal GDPR, ad esempio le clausole contrattuali standard o una decisione di adeguatezza della Commissione europea.',
                    ],
                },
                {
                    title: 'Per quanto tempo conservo i dati',
                    items: [
                        'Messaggi del modulo e scambi via email: fino a 12 mesi dall’ultimo contatto, salvo che si trasformino in un rapporto di lavoro o che la legge richieda di conservarli più a lungo.',
                        'Prenotazioni: per il tempo indicato da Cal.com e comunque solo per gestire l’appuntamento e il successivo contatto.',
                        'Preferenza sui cookie: 180 giorni.',
                        'Dati di Google Analytics e Vercel Analytics: secondo le impostazioni di conservazione dei rispettivi servizi.',
                    ],
                },
                {
                    title: 'Cookie e consenso',
                    paragraphs: [
                        'Uso un cookie tecnico, chiamato analytics_consent, per ricordare la tua scelta. Google Analytics e Vercel Analytics si attivano solo se accetti. Puoi cambiare idea in qualsiasi momento da “Impostazioni privacy” in fondo alla pagina.',
                        'Il calendario di prenotazione è un servizio di Cal.com incorporato nella pagina: quando si carica, Cal.com può ricevere il tuo indirizzo IP e informazioni sul browser e usare propri cookie tecnici.',
                    ],
                },
                {
                    title: 'I tuoi diritti',
                    paragraphs: [
                        'Puoi chiedere l’accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento, la portabilità e opporti al trattamento. Puoi revocare il consenso in qualsiasi momento, senza che questo pregiudichi i trattamenti già effettuati. Hai inoltre il diritto di presentare reclamo al Garante per la protezione dei dati personali.',
                    ],
                    contact: true,
                },
                {
                    title: 'Conferimento dei dati e aggiornamenti',
                    paragraphs: [
                        'Compilare il modulo è facoltativo, ma senza nome ed email non posso risponderti. Non prendo decisioni basate su trattamenti automatizzati e non faccio profilazione. Se i trattamenti cambiano, aggiorno questa pagina e la data in alto.',
                    ],
                },
            ],
        },
    },
    projectsPage: {
        eyebrow: 'Portfolio selezionato',
        intro: 'Una selezione di progetti pubblici: siti, piattaforme, MVP e sistemi digitali costruiti con attenzione a prodotto, interfaccia e sviluppo.',
    },
    projects: itProjects,
    projectPage: {
        overview: 'Panoramica',
        highlights: 'Punti chiave',
        problem: 'Problema',
        solution: 'Soluzione',
        outcome: 'Risultato',
        gallery: 'Galleria',
        galleryView: 'Formato',
        galleryDesktop: 'Desktop',
        galleryMobile: 'Mobile',
        galleryPrevious: 'Media precedente',
        galleryNext: 'Media successivo',
        galleryImageAlt: 'Galleria di {title}, immagine {index}',
    },
    blog: {
        title: 'Blog',
        empty: 'Nessun articolo pubblicato.',
    },
    notFound: {
        title: 'perso?',
        label: '404',
        description: 'La pagina che cercavi non esiste o è stata spostata altrove.',
    },
    error: errorCopy.it,
    consent: {
        title: 'Privacy e analytics',
        description:
            'Uso Google Analytics solo se accetti, per capire quali pagine e azioni aiutano davvero i visitatori. Puoi rifiutare e usare il sito normalmente.',
        accept: 'Accetta analytics',
        reject: 'Rifiuta',
    },
    contact: {
        page: {
            eyebrow: 'Scegli il canale',
            intro: 'Email, LinkedIn o GitHub per un contatto diretto. Qui sotto trovi il form e il calendario, se preferisci partire da lì.',
            opensInNewTab: 'si apre in una nuova scheda',
            booking: {
                eyebrow: '30 minuti',
                description:
                    "Scegli uno slot e portami il problema così com'è: niente da preparare, nessun preventivo a sorpresa. In mezz'ora capiamo se e come posso aiutarti.",
            },
        },
        form: {
            eyebrow: 'Scrivimi',
            title: 'Dimmi come posso aiutarti.',
            intro: 'Più contesto mi dai, più la risposta sarà utile: bastano due righe sul problema e sul risultato che vuoi ottenere. Rispondo entro 24 ore, sempre io.',
            fields: {
                name: 'Nome',
                namePlaceholder: 'Mario Rossi',
                email: 'Email',
                emailPlaceholder: 'mario@azienda.it',
                company: 'Azienda (opzionale)',
                companyPlaceholder: 'Nome azienda',
                topic: 'Di cosa hai bisogno?',
                message: 'Messaggio',
                messagePlaceholder: 'Descrivi brevemente il tuo progetto o problema...',
                submit: 'Invia il messaggio',
                submitting: 'Invio in corso...',
            },
            topics: {
                growth: 'Farmi trovare e contattare meglio online',
                operations: 'Ridurre il lavoro manuale nei processi',
                product: 'Costruire un prodotto o app web',
                support: 'Supporto tecnico su un progetto esistente',
                other: 'Altro',
            },
            success: {
                title: 'Messaggio ricevuto.',
                body: 'Ti rispondo entro 24 ore. Se il progetto è urgente, usa il calendario qui sotto per fissare subito una call.',
            },
            errors: {
                required: 'Campo obbligatorio',
                emailInvalid: 'Inserisci un indirizzo email valido',
                messageTooShort: 'Il messaggio è troppo corto (minimo 10 caratteri)',
                messageTooLong: 'Il messaggio è troppo lungo (massimo 5000 caratteri)',
                generic:
                    'Si è verificato un errore. Riprova o scrivimi direttamente a info@francescocipolla.com.',
            },
        },
    },
}

/**
 * The content contract, derived from the Italian literal rather than hand-written.
 *
 * `it` is the schema: adding a string there makes `en` fail to compile until it
 * is translated, which a separately-maintained type could never enforce. Only
 * the handful of fields whose inferred type is too narrow (or too wide) are
 * restated below — everything else follows the literal.
 */
type DerivedContent = typeof it

/** One block of the landing's privacy notice. `it` leaves out the fields a
 *  section doesn't use, which inference would otherwise pin to `never[]`/`true`. */
type PrivacySection = {
    title: string
    paragraphs?: string[]
    items?: string[]
    /** Appends the "write to {email}" line after the section's own text. */
    contact?: boolean
}

export type SiteContent = Omit<DerivedContent, 'metadata' | 'books' | 'home' | 'landing'> & {
    landing: Omit<DerivedContent['landing'], 'privacy'> & {
        privacy: Omit<DerivedContent['landing']['privacy'], 'sections'> & {
            sections: PrivacySection[]
        }
    }
    /** Inference would collapse these to their literal shape and lose `Metadata`. */
    metadata: Record<keyof DerivedContent['metadata'], Metadata>
    books: Omit<DerivedContent['books'], 'categories'> & {
        /**
         * Display labels for the categories in `books.json`, keyed by the raw
         * (Italian) value stored there — the data keeps one key per category so
         * filtering never depends on the locale.
         */
        categories: Record<string, string>
    }
    home: Omit<DerivedContent['home'], 'descriptions' | 'experiencesQualifier'> & {
        /** Segments are a mixed array — only some carry a `color`. */
        descriptions: { text: string; color?: string }[][]
        /**
         * Qualifier anchored to a corner of the giant experiences heading, to
         * distinguish employed work from the freelance section below.
         * `placement` follows the language's adjective order: English puts the
         * adjective before the noun (rendered top-left), Italian after it
         * (bottom-right).
         */
        experiencesQualifier: { label: string; placement: 'before' | 'after' }
    }
}

const en: SiteContent = {
    common: {
        skipToContent: 'Skip to content',
        nav: {
            about: 'About',
            experiences: 'Experience',
            projects: 'Projects',
            services: 'Services',
            books: 'Bookshelf',
            contacts: 'Contacts',
            bookCall: 'Free call',
            resume: 'Resume',
            openMenu: 'Open menu',
            closeMenu: 'Close menu',
            switchLanguage: 'Switch language',
        },
        footer: {
            tagline:
                'I build websites and digital products that help businesses get chosen, work better, and grow.',
            links: {
                about: 'About',
                experiences: 'Experience',
                projects: 'Projects',
                blog: 'Blog',
                books: 'Bookshelf',
                contacts: 'Contacts',
                services: 'Services',
            },
            socials: {
                linkedin: 'LinkedIn',
                github: 'GitHub',
                email: 'Email',
            },
            privacySettings: 'Privacy settings',
            rights: '',
        },
        cta: {
            book: 'Book a free call',
            bookMicrocopy: '30 minutes · no commitment · no surprise quotes',
            tellProject: 'Tell me about your project',
            project: 'View project',
            liveSite: 'Visit live site',
            caseStudy: 'See the project',
            backHome: 'Back to home',
            backProjects: 'Back to projects',
            seePastWork: 'See past work',
            previousProject: 'Previous project',
            nextProject: 'Next project',
        },
    },
    metadata: {
        home: {
            title: 'Francesco Cipolla - Digital Product Partner',
            description:
                'Digital product partner and senior engineer with experience across web products, streaming platforms, design, and business systems.',
        },
        services: {
            title: 'Websites and digitalization for businesses - Francesco Cipolla',
            description:
                'Digital consulting, business websites, web applications, and automation for turning visits, workflows, and ideas into measurable outcomes.',
        },
        landing: {
            title: 'Freelance web developer in Trapani - Websites for businesses and professionals',
            description:
                'Websites, landing pages, and applications for local businesses, professional practices, restaurants, hospitality venues, and startups in Trapani and its province. Free first call, remote or on site.',
        },
        landingPrivacy: {
            title: 'Privacy notice - Web developer in Trapani',
            description:
                'How I handle personal data collected through the contact form, bookings, and analytics tools on the page dedicated to Trapani and its province.',
        },
        about: {
            title: 'About - Francesco Cipolla',
            description:
                'Digital product partner and senior engineer with experience across web products, streaming platforms, design, and business systems.',
        },
        projects: {
            title: 'Projects - Francesco Cipolla',
            description:
                'A selection of websites, applications, and digital platforms built for companies, studios, and production products.',
        },
        contacts: {
            title: 'Contacts - Francesco Cipolla',
            description:
                'Contact Francesco Cipolla or book a project discovery call for websites, applications, automation, and digital product work.',
        },
        blog: {
            title: 'Blog - Francesco Cipolla',
            description: 'Notes on digital product, frontend engineering, design, and technology.',
        },
        books: {
            title: 'Bookshelf - Francesco Cipolla',
            description:
                "A few books I've read and enjoyed — business, design, personal growth, and fiction. My digital library, just for fun.",
        },
    },
    books: {
        title: 'Bookshelf',
        lead: "A few books I've read and enjoyed: my digital library, just for fun. Pull one off the shelf.",
        filterLabel: 'Filter by category',
        filterAll: 'All',
        close: 'Close details',
        spineLabel: '{title} by {author}. Open details.',
        categories: {
            Business: 'Business',
            'Cibo & vino': 'Food & wine',
            Creatività: 'Creativity',
            'Crescita personale': 'Personal growth',
            Design: 'Design',
            Economia: 'Economics',
            Marketing: 'Marketing',
            Narrativa: 'Fiction',
            Scienza: 'Science',
            Sport: 'Sport',
            Viaggi: 'Travel',
        },
    },
    home: {
        heroDisclaimer:
            'I build digital products, websites, and business systems with Next.js, React, and a practical focus on outcomes.',
        descriptions: [
            [{ text: 'digital product partner' }],
            [{ text: 'senior software engineer' }],
            [{ text: 'design enthusiast' }],
            [{ text: 'weekend baller' }],
            [{ text: 'beginner kitesurfer' }],
        ],
        experiencesTitle: 'experiences',
        experiencesQualifier: { label: 'corporate', placement: 'before' },
        projectsTitle: 'freelance projects',
        contactsTitle: 'contacts',
        scheduleTitle: 'Book a project discovery call',
        scrollDownAlt: 'Scroll down',
    },
    experiences: [
        {
            company: 'FIFA+',
            logo: '/companies/fifa.webp',
            position: 'Senior Front-end Engineer (Contractor)',
            period: 'Jun 2023 - Present',
            description:
                'Development and maintenance of a React SPA for sports streaming, including core features such as the player.',
        },
        {
            company: 'Globant',
            logo: '/companies/globant.webp',
            position: 'Senior Web UI Developer',
            period: 'Aug 2023 - Present',
            description:
                "After Globant acquired CHILI Tech's business division, I continue contributing to the same streaming products.",
        },
        {
            company: 'CHILI',
            logo: '/companies/chili.webp',
            position: 'Senior Front-end Engineer',
            period: 'Nov 2021 - Dec 2024',
            description:
                "Developed and maintained the company's website and Smart TV app across Samsung, LG, Sony, and other devices.",
        },
        {
            company: 'Softlab S.p.A.',
            logo: '/companies/softlab.webp',
            position: 'Front-end Engineer',
            period: 'Nov 2017 - Nov 2021',
            description:
                'Built enterprise applications for a major insurance group and served as frontend vice-team leader.',
        },
    ],
    services: {
        hero: {
            eyebrow: 'Websites that bring clients',
            title: 'You do not need a prettier website. You need one that brings clients.',
            lead: 'If people find you online but do not quickly understand why they should choose you, every visit is a missed opportunity.',
            secondary:
                'I design and build Websites, Apps, and AI Automations to help businesses get chosen, work better, and grow.',
        },
        proof: {
            eyebrow: 'On real products and clients',
            names: [
                'FIFA+',
                'CHILI',
                'Talent Garden',
                'Lombardini22',
                'Groupama',
                'Reclami Gas e Luce',
                'Dpulses',
                'DataHause',
            ],
            stats: [
                { value: '8+', label: 'years on production web products' },
                { value: '20+', label: 'web projects delivered' },
                { value: 'IT/EN', label: 'work with Italian and international clients' },
            ],
        },
        profile: {
            eyebrow: 'About me',
            title: 'Digital partner for businesses that want to grow online.',
            description:
                'I have spent 8+ years working on production web products, streaming platforms, business websites, and digital applications. I combine product thinking, interface care, and solid engineering to help companies turn ideas, workflows, and online presence into useful systems.',
            imageAlt: 'Francesco Cipolla, senior engineer and digital product partner',
            imageCaption: 'Francesco Cipolla / product, design, engineering',
        },
        serviceIntro: {
            eyebrow: 'Solutions',
            title: 'I start from the problem you recognise, not the technical solution.',
            description:
                'I start from the business problem you can recognize immediately. Then we choose together the simplest digital piece to build value.',
            ctaLabel: 'Talk through your case',
            ctaHelperTitle: 'You don’t need to figure it out first.',
            ctaHelper: 'We’ll work out where to start together on a call.',
        },
        buckets: [
            {
                title: 'Growth',
                label: 'Convert better online',
                plainLabel: 'Get contacted more easily',
                situation:
                    'Your online presence exists, but it does not clearly explain what you do, who it is for, and why people should contact you — every visit becomes a missed opportunity.',
                description:
                    'Websites, landing pages, and digital journeys that explain the value, build trust, and make it easier to contact you.',
            },
            {
                title: 'Operations',
                label: 'Reduce manual work',
                plainLabel: 'Save operational time',
                situation:
                    'Quotes, requests, data, and updates move through emails, spreadsheets, and messages instead of one reliable system — your team loses hours on work that could be automated.',
                description:
                    'Internal apps, dashboards, integrations, and automation that connect tools and make processes easier to manage.',
            },
            {
                title: 'Product',
                label: 'Launch digital ideas',
                plainLabel: 'Launch a digital idea',
                situation:
                    'You know a portal, dashboard, or digital experience would help the business, but you need someone to turn it into a real product people can actually use.',
                description:
                    'MVPs, customer portals, and web apps built with clear UX, solid engineering, and room to evolve.',
            },
            {
                title: 'Support',
                label: 'Improve what you already have',
                plainLabel: 'Improve what you already have',
                situation:
                    'You already have a site, an app, or a workflow, but it is slow, fragile, or no longer does what you need.',
                description:
                    'Work on existing products: fixes, improvements, and new features without starting from scratch.',
            },
        ],
        capabilities: {
            eyebrow: 'What I build',
            title: 'From your first landing page to the app your customers use.',
            description:
                'We pick the technical solution around your problem — these are the building blocks I work with.',
            items: [
                {
                    key: 'websites',
                    name: 'Websites & Landing pages',
                    description: 'Fast, clear pages designed to turn visitors into contacts.',
                },
                {
                    key: 'webApps',
                    name: 'Web apps & Portals',
                    description:
                        'MVPs, customer portals, and private areas built to grow with you.',
                },
                {
                    key: 'mobile',
                    name: 'Cross-platform mobile apps',
                    description: 'One app for iOS and Android: one codebase, lower cost.',
                },
                {
                    key: 'ai',
                    name: 'AI automations',
                    description: 'Repetitive tasks automated where AI genuinely saves time.',
                },
            ],
        },
        cases: {
            eyebrow: 'Selected cases',
            title: 'Public projects that show the method.',
            description:
                'Each project starts from a different need: capturing leads, presenting a brand, publishing content, or making a technical offer clear.',
            seeAllCta: 'See all projects',
        },
        process: {
            eyebrow: 'Process',
            title: 'A simple path from idea to production.',
            steps: [
                {
                    title: 'Discovery call',
                    description:
                        'I understand goals, constraints, audience, and the real problem before talking about a solution.',
                },
                {
                    title: 'Solution map',
                    description:
                        'We define priorities, content, features, and the first useful release.',
                },
                {
                    title: 'Iterative build',
                    description:
                        'I design and develop with frequent reviews, online previews, and clear technical decisions.',
                },
                {
                    title: 'Launch and improve',
                    description:
                        'We go live, measure the important actions, and decide what to optimize next.',
                },
            ],
        },
        faq: {
            eyebrow: 'FAQ',
            title: 'Before the discovery call.',
            items: [
                {
                    question: 'Do you only work on websites?',
                    answer: 'No. A website is often the starting point, but I can also work on web apps, dashboards, private areas, integrations, and automation.',
                },
                {
                    question: 'Can you help with UX and content structure?',
                    answer: 'Yes. I can help clarify flows, content hierarchy, and interfaces. If specialist visual direction is needed, we define that inside the project.',
                },
                {
                    question: 'How does the first call work?',
                    answer: 'We discuss the problem, current situation, goals, and first useful outcome. From there I prepare a proposal aligned with scope and priorities.',
                },
                {
                    question: 'Do we discuss budget on the call?',
                    answer: 'Yes, but without forcing predefined solutions. The goal is to understand the scope and propose the leanest path to value.',
                },
                {
                    question: 'Can you work with existing teams or agencies?',
                    answer: 'Yes. I can integrate into existing processes or directly handle the agreed digital parts.',
                },
            ],
        },
        booking: {
            eyebrow: 'Next step',
            title: 'Book a project discovery call and let’s see what digital can unlock for your business.',
            description:
                '30 minutes, no commitment. Bring the problem: website, workflow, idea, or project in progress.',
            callDuration: '30 minutes',
            callIntro:
                'Every project starts with a conversation. Tell me where you are stuck: in 30 minutes we work out if and how I can help.',
            formLinkLabel: 'Prefer to write? Go to the form →',
        },
    },
    landing: {
        nav: {
            cta: 'Book a call',
        },
        footer: {
            note: 'Freelance web developer for Trapani and its province.',
            rights: 'All rights reserved.',
            privacy: 'Privacy notice',
        },
        seo: {
            name: 'Francesco Cipolla, freelance web developer in Trapani',
            description:
                'Websites, landing pages, web apps, and automation for local businesses, professional practices, hospitality venues, and startups in Trapani and its province. Remote or on site.',
            serviceTypes: [
                'Website development',
                'Web application development',
                'Landing pages',
                'Automation',
                'Digital consulting',
            ],
        },
        hero: {
            eyebrow: 'Freelance web developer · Trapani and province',
            title: 'A website that brings clients to your business in Trapani.',
            lead: 'If people find you online but do not quickly see what you do and why they should choose you, every visit is a lost client. I build clear, fast websites for businesses and professionals in Trapani, Marsala, Mazara del Vallo, Alcamo, Erice, Castelvetrano, and across the whole province.',
            secondary:
                'I work remotely and, when it helps, in person across the province of Trapani. You always deal with me, from the first call to launch.',
        },
        proof: {
            eyebrow: 'Experience on real products and clients',
        },
        serviceIntro: {
            eyebrow: 'Who I work with',
            title: 'I start from your business, not from the technology.',
            description:
                'Whether you run a shop in Trapani, a practice in Marsala, or have an idea to launch, we pick together the smallest, most concrete digital piece that delivers a result, without building more than needed.',
            ctaLabel: 'Let’s talk about your business',
            ctaHelperTitle: 'You don’t need to know what to ask for.',
            ctaHelper: 'On the call we work out where to start together.',
        },
        audiences: [
            {
                title: 'Local businesses and SMEs',
                situation:
                    'A shop, a craftsperson, a workshop, or a small company that wants to be found on Google and get enquiries instead of missed phone calls.',
            },
            {
                title: 'Professional practices',
                situation:
                    'Lawyers, accountants, doctors, and architects: a sober, credible website that explains what you do, how you work, and how to book a consultation.',
            },
            {
                title: 'Restaurants, hospitality and retail',
                situation:
                    'Restaurants, B&Bs, wineries, hotels, and shops: menus, rooms, and products presented well, with contacts a thumb away, including for foreign visitors.',
            },
            {
                title: 'Startups and digital products',
                situation:
                    'An idea that needs to become an MVP, a web app, or a customer portal: we build the first version people actually use.',
            },
        ],
        capabilities: {
            eyebrow: 'What I build',
            title: 'From a showcase site to a custom application.',
            description:
                'We choose the technical solution around your problem. These are the building blocks I work with.',
            items: [
                {
                    key: 'websites',
                    name: 'Websites & landing pages',
                    description:
                        'Fast, clear pages built for local search, with one goal: getting people to call or write.',
                },
                {
                    key: 'webApps',
                    name: 'Web apps & portals',
                    description:
                        'Private areas, bookings, lightweight back offices, and customer portals built to grow with you.',
                },
                {
                    key: 'mobile',
                    name: 'Mobile apps',
                    description: 'One app for iOS and Android: one codebase, lower cost.',
                },
                {
                    key: 'ai',
                    name: 'Automation',
                    description:
                        'Requests, quotes, and data that handle themselves, where automation genuinely saves time.',
                },
            ],
        },
        cases: {
            eyebrow: 'Past work',
            title: 'Real projects that went into production.',
            description:
                'A selection of projects I delivered. Each starts from a different need: capturing leads, presenting a brand, publishing content, or making an offer clear.',
        },
        process: {
            eyebrow: 'How we work',
            title: 'A simple path from the call to launch.',
            steps: [
                {
                    title: 'Free call',
                    description:
                        'We talk about your business, the clients you want to reach, and the real problem to solve.',
                },
                {
                    title: 'Tailored proposal',
                    description:
                        'We define priorities, content, and the first useful release. You get a clear quote built around your case.',
                },
                {
                    title: 'Build with previews',
                    description:
                        'I design and develop with frequent online previews, so you see the site take shape and can steer it.',
                },
                {
                    title: 'Launch and support',
                    description:
                        'We go live, measure the actions that matter, and decide together what to improve next.',
                },
            ],
        },
        profile: {
            eyebrow: 'About me',
            title: 'One point of contact, from idea to launch.',
            description:
                'I am Francesco Cipolla, a freelance web developer. For 8+ years I have built web products that ship, from streaming platforms to business websites. Today I bring the same care to businesses and professionals in Trapani and its province: no middlemen, no jargon, just things that work.',
            imageAlt: 'Francesco Cipolla, freelance web developer',
            imageCaption: 'Francesco Cipolla / freelance web developer',
            stats: [
                { value: '8+', label: 'years on production web products' },
                { value: '20+', label: 'web projects delivered' },
                { value: 'IT/EN', label: 'work with Italian and international clients' },
            ],
        },
        faq: {
            eyebrow: 'FAQ',
            title: 'Before you book the call.',
            items: [
                {
                    question: 'How much does a website for a business in Trapani cost?',
                    answer: 'It depends on what you really need: a simple page to get found is very different from a site with bookings or a private area. That is why I do not publish price lists. After a free 30-minute call I prepare a tailored quote, clear and with no surprises, with priorities and the first useful result.',
                },
                {
                    question: 'Do you work only remotely, or also in person?',
                    answer: 'Both. Most of the work goes very well at a distance, with calls and online previews. If you prefer to meet, I can come to you in the province of Trapani: Marsala, Mazara del Vallo, Alcamo, Erice, Castelvetrano, and nearby.',
                },
                {
                    question: 'How long does it take to get the website online?',
                    answer: 'A showcase site or landing page usually takes a few weeks from the go-ahead, as long as texts and photos arrive on time. Portals and web apps are planned in stages, starting from a first useful release. On the call I give you a realistic estimate for your case.',
                },
                {
                    question: 'Who takes care of texts, photos, and logo?',
                    answer: 'I help you structure and write the content that matters. For professional photos or a new logo I can coordinate with whoever already works with you, or point you to local professionals if you have none.',
                },
                {
                    question: 'Will my website be findable on Google?',
                    answer: 'I build every site on solid search foundations: clear structure, speed, and content shaped for local searches like “lawyer in Trapani” or “restaurant in Erice”. Nobody can guarantee a ranking, but I put you in the best position to be found.',
                },
                {
                    question: 'Who handles maintenance after launch?',
                    answer: 'I stay your point of contact for updates, fixes, and small changes. We decide together how to run the site after launch, depending on how independent you want to be.',
                },
                {
                    question:
                        'Do you work with professional practices, restaurants, and hospitality venues?',
                    answer: 'Yes, they are among the most common cases: a sober, credible site for a practice, clear menus and contacts for a venue, rooms and services presented well for an accommodation, in Italian and English for visitors.',
                },
                {
                    question: 'I already have an old or slow website: can it be fixed?',
                    answer: 'Yes. After a first review we decide whether it is worth improving or rebuilding, without starting from scratch when it is not needed.',
                },
            ],
        },
        booking: {
            eyebrow: 'Next step',
            title: 'Let’s talk: bring your business, leave with a direction.',
            description:
                'A free 30-minute call, no commitment. If it makes sense to work together, I prepare a tailored quote after the call.',
            callDuration: '30 minutes',
            callIntro:
                'A conversation, not a sales pitch. If I am not the right person, I will tell you straight away.',
            formLinkLabel: 'Prefer to write? Go to the form ↓',
        },
        form: {
            eyebrow: 'Prefer to write?',
            title: 'Tell me about your business.',
            intro: 'Two lines about what you do and what you would like from your website are enough. I reply within 24 hours, and it is always me.',
            emailLead: 'Or write to me directly at',
            success: {
                title: 'Message received.',
                body: 'I will reply within 24 hours. If you are in a hurry, you can book a call right away from the calendar on this page.',
            },
            consent: {
                text: 'By sending the form your details will be used only to reply to your request.',
                linkLabel: 'Read the privacy notice',
            },
        },
        privacy: {
            eyebrow: 'Notice',
            title: 'Privacy notice',
            updated: 'Last updated: 2 December 2026',
            intro: 'This page explains which personal data I collect when you use the page dedicated to web services for Trapani and its province, why I use it, and what your rights are, under Regulation (EU) 2016/679 (GDPR).',
            backLabel: 'Back to the page',
            contactLead: 'For any request, write to',
            sections: [
                {
                    title: 'Data controller',
                    paragraphs: [
                        'The data controller is Francesco Cipolla, freelance web developer.',
                    ],
                    contact: true,
                },
                {
                    title: 'What data I collect',
                    paragraphs: ['I only collect what you give me or what the page needs to work:'],
                    items: [
                        'Contact form: name, email address, company name (optional), type of need, and the text of your message. The message reaches me by email through the Resend service.',
                        'Call booking: name, email, and the details you enter in the Cal.com calendar, which loads inside the page.',
                        'Browsing data and statistics: pages visited and actions taken (for example clicking “Book a call”), collected with Google Analytics and Vercel Analytics only if you accept analytics cookies.',
                    ],
                },
                {
                    title: 'Why I use it and on what basis',
                    items: [
                        'Replying to form messages and managing the call booking: these are steps you ask for before any engagement (Art. 6.1.b GDPR).',
                        'Statistics on how the page is used, to understand what works and improve it: only with your consent (Art. 6.1.a GDPR), which you can refuse or withdraw at any time.',
                        'Security and abuse prevention, for example limiting repeated form submissions: legitimate interest (Art. 6.1.f GDPR).',
                    ],
                },
                {
                    title: 'Who I share data with',
                    paragraphs: [
                        'I do not sell your data. To make the page work I rely on service providers, who process data for the purposes above:',
                    ],
                    items: [
                        'Vercel, for hosting the page (and for Vercel Analytics, only with consent).',
                        'Resend, for delivering form messages by email.',
                        'Cal.com, for bookings.',
                        'Google, for Google Analytics, only with consent.',
                    ],
                },
                {
                    title: 'Transfers outside the European Union',
                    paragraphs: [
                        'Some of these providers may also process data outside the European Economic Area. In those cases the transfer relies on the safeguards provided by the GDPR, such as standard contractual clauses or a European Commission adequacy decision.',
                    ],
                },
                {
                    title: 'How long I keep data',
                    items: [
                        'Form messages and email exchanges: up to 12 months after the last contact, unless they turn into a working relationship or the law requires keeping them longer.',
                        'Bookings: for the period set by Cal.com, and only to manage the appointment and follow-up.',
                        'Cookie preference: 180 days.',
                        'Google Analytics and Vercel Analytics data: according to the retention settings of those services.',
                    ],
                },
                {
                    title: 'Cookies and consent',
                    paragraphs: [
                        'I use one technical cookie, called analytics_consent, to remember your choice. Google Analytics and Vercel Analytics only run if you accept. You can change your mind at any time from “Privacy settings” at the bottom of the page.',
                        'The booking calendar is a Cal.com service embedded in the page: when it loads, Cal.com may receive your IP address and browser information and use its own technical cookies.',
                    ],
                },
                {
                    title: 'Your rights',
                    paragraphs: [
                        'You can ask for access to your data, rectification, erasure, restriction of processing, and portability, and you can object to processing. You can withdraw consent at any time, without affecting processing already carried out. You also have the right to lodge a complaint with the Italian data protection authority (Garante per la protezione dei dati personali).',
                    ],
                    contact: true,
                },
                {
                    title: 'Providing data and updates',
                    paragraphs: [
                        'Filling in the form is optional, but without a name and email I cannot reply. I do not make decisions based on automated processing and I do not profile. If the processing changes, I update this page and the date above.',
                    ],
                },
            ],
        },
    },
    projectsPage: {
        eyebrow: 'Selected portfolio',
        intro: 'A selection of public projects: websites, platforms, MVPs, and digital systems built with attention to product, interface, and engineering.',
    },
    projects: enProjects,
    projectPage: {
        overview: 'Overview',
        highlights: 'Highlights',
        problem: 'Problem',
        solution: 'Solution',
        outcome: 'Outcome',
        gallery: 'Gallery',
        galleryView: 'Format',
        galleryDesktop: 'Desktop',
        galleryMobile: 'Mobile',
        galleryPrevious: 'Previous media',
        galleryNext: 'Next media',
        galleryImageAlt: '{title} gallery, image {index}',
    },
    blog: {
        title: 'Blog',
        empty: 'No posts published yet.',
    },
    notFound: {
        title: 'lost?',
        label: '404',
        description: "The page you were looking for doesn't exist, or it moved somewhere else.",
    },
    error: errorCopy.en,
    consent: {
        title: 'Privacy and analytics',
        description:
            'I use Google Analytics only if you accept it, to understand which pages and actions are actually useful to visitors. You can reject it and use the site normally.',
        accept: 'Accept analytics',
        reject: 'Reject',
    },
    contact: {
        page: {
            eyebrow: 'Pick your channel',
            intro: "Email, LinkedIn, or GitHub for a direct line. Below you'll find the form and the calendar, if you'd rather start there.",
            opensInNewTab: 'opens in a new tab',
            booking: {
                eyebrow: '30 minutes',
                description:
                    'Pick a slot and bring the problem as it is: nothing to prepare, no surprise quotes. In half an hour we work out if and how I can help.',
            },
        },
        form: {
            eyebrow: 'Write to me',
            title: 'Tell me how I can help.',
            intro: 'The more context you give me, the more useful my reply: a couple of lines on the problem and the outcome you want is enough. I reply within 24 hours, always personally.',
            fields: {
                name: 'Name',
                namePlaceholder: 'John Smith',
                email: 'Email',
                emailPlaceholder: 'john@company.com',
                company: 'Company (optional)',
                companyPlaceholder: 'Company name',
                topic: 'What do you need?',
                message: 'Message',
                messagePlaceholder: 'Briefly describe your project or challenge...',
                submit: 'Send message',
                submitting: 'Sending...',
            },
            topics: {
                growth: 'Get found and contacted more online',
                operations: 'Reduce manual work in processes',
                product: 'Build a product or web app',
                support: 'Technical support on an existing project',
                other: 'Something else',
            },
            success: {
                title: 'Message received.',
                body: "I'll get back to you within 24 hours. If it's urgent, use the calendar below to book a call straight away.",
            },
            errors: {
                required: 'This field is required',
                emailInvalid: 'Please enter a valid email address',
                messageTooShort: 'Message is too short (minimum 10 characters)',
                messageTooLong: 'Message is too long (maximum 5000 characters)',
                generic:
                    'Something went wrong. Please try again or email me directly at info@francescocipolla.com.',
            },
        },
    },
}

export const siteContent: Record<Locale, SiteContent> = { it, en }

export function getLocalizedProjects(locale: Locale) {
    return siteContent[locale].projects
}

export function getLocalizedProject(locale: Locale, slug: string) {
    return getLocalizedProjects(locale).find((project) => project.slug === slug)
}

export function getProjectSlugs(locale: Locale) {
    return getLocalizedProjects(locale).map((project) => project.slug)
}

export function localizedPath(locale: Locale, path = '') {
    const normalized = path.startsWith('/') ? path : `/${path}`
    return `/${locale}${normalized === '/' ? '' : normalized}`
}

export function absoluteLocalizedUrl(locale: Locale, path = '') {
    return `${baseUrl}${localizedPath(locale, path)}`
}

export { baseUrl }
