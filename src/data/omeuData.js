import starsIcon from '../assets/stars.svg'
import paletteRoundIcon from '../assets/palette-round.svg'
import routingIcon from '../assets/routing.svg'
import objectScanIcon from '../assets/object-scan.svg'
import compassIcon from '../assets/compass.svg'
import compassBigIcon from '../assets/compass-big.svg'
import usersGroupIcon from '../assets/users-group.svg'
import settingsMinimalisticIcon from '../assets/settings-minimalistic.svg'
import rydeMockup from '../assets/ryde-mockup.png'
import fitlifMockup from '../assets/fitlif-mockup.png'
import magniferBugIcon from '../assets/magnifer-bug-rounded.svg'
import cartPlusIcon from '../assets/cart-plus.svg'
import lightbulbIcon from '../assets/lightbulb.svg'
import translation2Icon from '../assets/translation-2.svg'

export const HERO_SERVICES = [
  {
    id: 'strategy',
    label: 'Product Strategy',
    icon: starsIcon,
    positionClass: 'left-0 top-[139px] w-[174px]',
    headline: 'Product Strategy & Discovery',
    paragraphs: [
      'Great choice!',
      'We help you make informed product decisions by identifying opportunities, validating ideas, understanding your market & what to build next.',
      'Our product discovery services include discovery, research, idea validation, product definition and prioritization.',
    ],
    ctaPrompt: 'Have a product idea or need a strategic direction? Let’s talk',
    matchingPricingId: 'discovery',
  },
  {
    id: 'design',
    label: 'Product Design',
    icon: paletteRoundIcon,
    positionClass: 'left-[381px] top-[19px] w-[156px]',
    headline: 'Product Design & Systems',
    paragraphs: [
      'Great choice!',
      'We transform product ideas and strategies into intuitive, functional digital experiences that people love to use.',
      'Our services include UI/UX design, interaction design, wireframing, prototyping and design systems.',
    ],
    ctaPrompt: "Ready to bring your product vision to life? Let's work together.",
    matchingPricingId: 'design',
  },
  {
    id: 'ux',
    label: 'User Experience',
    icon: routingIcon,
    positionClass: 'left-[182px] top-[444px] w-[193px]',
    headline: 'User Experience & Audits',
    paragraphs: [
      'Great choice!',
      'We help you understand how people experience your product, identify usability challenges and uncover opportunities to make their interactions simpler and more effective.',
      'Our UX services include user research, product audits, usability evaluations and experience optimisation.',
    ],
    ctaPrompt: "Ready to create a better product experience? Let's talk.",
    matchingPricingId: 'audits',
  },
]

export const SERVICES_PAGE_ITEMS = [
  {
    id: 'audits',
    title: 'Product Audits',
    description:
      'Discover why your product underperforms. We assess user experience, key journeys, and usability to identify friction and missed opportunities.',
    price: '$ 750',
    ngnPrice: '₦ 200,000',
    timeline: 'One Time',
    bookingLabel: 'Product Audits ($750 / ₦200,000)',
  },
  {
    id: 'discovery',
    title: 'Product Discovery',
    description:
      'Know what to build before development. We research target customers, uncover their problems, and validate opportunities to clarify product direction.',
    price: '$ 2000',
    ngnPrice: '₦ 450,000',
    timeline: '2-3 weeks',
    bookingLabel: 'Product Discovery ($2,000 / ₦450,000)',
  },
  {
    id: 'design',
    title: 'Product Design',
    description:
      'Turn your product ideas into experiences people can use. We translate product requirements into intuitive user flows, wireframes, interfaces and interactive prototypes.',
    price: '$ 6,000',
    ngnPrice: '₦ 800,000+',
    timeline: 'Typically 4-6 weeks',
    bookingLabel: 'Product Design ($6,000+ / ₦800,000+)',
  },
  {
    id: 'redesign',
    title: 'Product Redesign',
    description:
      'Give your existing products a more effective user experience. We identify weakness in your current experience and rethink the journeys, interactions and interfaces that need improvements.',
    price: '$ 7,000',
    ngnPrice: '₦ 800,000+',
    timeline: 'Typically 4-6 weeks',
    bookingLabel: 'Product Redesign ($7,000+ / ₦800,000+)',
  },
  {
    id: 'consultation',
    title: 'Strategic Consultation',
    description:
      'Make better decisions about what your product needs next. We help you examine product challenges, evaluate opportunities and think through important business & product decisions',
    price: '$ 150',
    ngnPrice: '₦ 75,000',
    timeline: '1-2 sessions',
    bookingLabel: 'Strategic Consultation ($150 / ₦75,000)',
  },
  {
    id: 'retainers',
    title: 'Retainers',
    description:
      'Get consistent product expertise as business grows. We work alongside your team to support product design, reviews, discovery and ongoing improvements',
    price: '$ 3,000',
    ngnPrice: 'Scope-dependent',
    timeline: 'minimum of 3 months',
    bookingLabel: 'Product Partnership (Retainer)',
  },
]

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'audits', label: 'Product Audits', icon: objectScanIcon },
  { id: 'discovery', label: 'Product Discovery', icon: compassIcon },
  { id: 'design', label: 'Product Design', icon: paletteRoundIcon },
]

export const PROJECTS = [
  {
    id: 'ryde',
    category: 'design',
    featuredOnAll: true,
    badgeLabel: 'Product Design (1)',
    badgeIcon: paletteRoundIcon,
    title: 'RYDE - Smart Transit',
    description:
      'Reimagining the Lagos BRT experience through a connected transit platform that improves commuters visibility, driver coordination & Transport operations',
    type: 'phone',
    image: rydeMockup,
    tall: true,
    details: {
      challenge:
        'Commuters lacked real-time visibility into bus arrivals and route changes, while drivers and dispatchers operated with fragmented coordination.',
      outcome:
        'Designed a unified commuter mobile experience and operations flow covering live bus tracking, route discovery, ticketing, and service updates.',
      deliverables: ['Commuter Mobile App UI', 'Live Transit Map Experience', 'Ticketing & Trip Flows'],
    },
  },
  {
    id: 'fitlif',
    category: 'design',
    featuredOnAll: true,
    badgeLabel: 'Product Design (2)',
    badgeIcon: paletteRoundIcon,
    title: 'FITLIF - Reducing Drop-off and Churn',
    description:
      'Exploring how thoughtful product experiences, engagements & mechanism reward systems can help users build consistent fitness habit and increase retention.',
    type: 'phone',
    image: fitlifMockup,
    tall: true,
    details: {
      challenge:
        'Users signed up with high motivation but dropped off in week two due to overwhelming onboarding and low daily feedback.',
      outcome:
        'Created a streak-driven daily action loop, bite-sized workout prompts, and progressive reward levels to sustain momentum.',
      deliverables: ['Habit & Streak Architecture', 'Dark-Mode Mobile UI', 'Engagement & Reward Flows'],
    },
  },
  {
    id: 'trust-savings',
    category: 'audits',
    badgeLabel: 'Product Audits (1)',
    badgeIcon: objectScanIcon,
    title: 'Understanding Trust in Digital Savings Platforms',
    description:
      'Investigating how usability, financial transparency & product communication influence users’ confidence in digital savings platforms.',
    type: 'illustration',
    image: magniferBugIcon,
    tall: false,
    details: {
      challenge:
        'Prospective savers hesitated before funding accounts due to ambiguous fee disclosures and unclear withdrawal expectations.',
      outcome:
        'Audited onboarding, deposit flows, and copy hierarchy—surfacing concrete UX recommendations to strengthen user confidence.',
      deliverables: ['Heuristic & Trust Audit', 'Friction Map', 'Prioritized Recommendations'],
    },
  },
  {
    id: 'checkout-abandonment',
    category: 'audits',
    badgeLabel: 'Product Audits (2)',
    badgeIcon: objectScanIcon,
    title: 'Why Shoppers Abandon Online Checkouts',
    description:
      'Investigating the friction points, usability issues and trust barriers that prevents customers from completing purchases on e-commerce platforms.',
    type: 'illustration',
    image: cartPlusIcon,
    tall: false,
    details: {
      challenge:
        'High cart-to-checkout drop-off across mobile and desktop storefronts during shipping calculation and payment confirmation.',
      outcome:
        'Pinpointed multi-step form friction, unexpected cost reveals, and error recovery gaps with a clear remediation roadmap.',
      deliverables: ['Checkout Funnel Walkthrough', 'Usability Findings Report', 'Conversion Quick Wins'],
    },
  },
  {
    id: 'founder-decisions',
    category: 'discovery',
    badgeLabel: 'Product Discovery (1)',
    badgeIcon: compassIcon,
    title: 'How Early-Stage Founders Decide What to Build',
    description:
      'Exploring how early-stage founders identify opportunities, validate ideas & prioritize product decisions when resources are limited',
    type: 'illustration',
    image: lightbulbIcon,
    tall: false,
    details: {
      challenge:
        'Early-stage teams often build features based on assumptions rather than validated user pain, burning runway on low-impact scope.',
      outcome:
        'Synthesized founder decision patterns into a lightweight discovery and prioritization framework tailored for lean teams.',
      deliverables: ['Founder Interviews', 'Opportunity Matrix', 'Validation Playbook'],
    },
  },
  {
    id: 'disconnected-channels',
    category: 'discovery',
    badgeLabel: 'Product Discovery (2)',
    badgeIcon: compassIcon,
    title: 'Managing Operations Across Disconnected Channels',
    description:
      'Investigating how small business manage orders, payments & customer relationships across social media messaging platforms & manual processing',
    type: 'illustration',
    image: translation2Icon,
    tall: false,
    details: {
      challenge:
        'Merchants juggled Instagram DMs, WhatsApp chats, and spreadsheets, leading to missed orders and slow payment reconciliation.',
      outcome:
        'Mapped end-to-end operational workflows to define a unified order-capture and customer-tracking product concept.',
      deliverables: ['Merchant Field Research', 'Workflow Mapping', 'MVP Product Definition'],
    },
  },
]

export const PRICING_TIERS = [
  {
    id: 'audits',
    badge: 'Product Audits',
    icon: objectScanIcon,
    price: '$ 750 one time',
    ngnPrice: '₦ 200,000 one time',
    description:
      "Understand what's holding your product back. We evaluate your product experience, identify friction points and uncover opportunities for improvement.",
    cta: 'Book a Product Audit',
    features: [
      'Comprehensive product walkthrough',
      'UX and UI evaluation',
      'Usability and experience issues identified',
      'Actionable product audit report',
    ],
    layout: 'card',
    column: 'left',
  },
  {
    id: 'discovery',
    badge: 'Product Discovery',
    icon: compassBigIcon,
    price: '$ 2,000 project based',
    ngnPrice: '₦ 450,000 project based',
    description:
      'Turn an early-stage idea or an unclear product direction into a well-defined opportunity. We help you understand your users, validate problems and determine what is worth building.',
    cta: 'Book a Discovery Call',
    features: [
      'User and market research',
      'User interviews and insights',
      'Problem identification and validation',
      'Opportunity assessment',
      'Product requirements and recommendations',
      'Prioritised product direction',
    ],
    layout: 'card',
    column: 'right',
  },
  {
    id: 'design',
    badge: 'Product Design',
    icon: paletteRoundIcon,
    price: '$ 6,000+ Project Based',
    ngnPrice: '₦ 800,000+ Project Based',
    description:
      'Your dedicated product strategy and design partner, helping you make better product decisions and move your product forward without building an entire in-house team.',
    cta: 'Start a Product Design Project',
    features: [
      'Product requirements review',
      'User flows and information architecture',
      'Design system and reusable UI components',
      'Interactive prototypes',
      'High-fidelity UI/UX designs',
      'Developer-ready design handoff',
    ],
    layout: 'card',
    column: 'left',
  },
  {
    id: 'redesign',
    badge: 'Product Redesign',
    icon: paletteRoundIcon,
    price: '$ 7,000+ Project Based',
    ngnPrice: '₦ 800,000+ Project Based',
    description:
      'Turn your product vision into an intuitive, functional digital experience. We translate product requirements and user needs into thoughtful interfaces that are easy to navigate and built around real problems.',
    cta: 'Redesign Your Product',
    features: [
      'Existing product and UX assessment',
      'User journey, user flow and experience improvements',
      'High-fidelity UI/UX redesigns',
      'Design systems and reusable components',
      'Interactive prototypes and developer-ready handoff',
    ],
    layout: 'card',
    column: 'right',
  },
  {
    id: 'partnership',
    badge: 'Product Partnership',
    icon: usersGroupIcon,
    price: '$ 3,000/Per Month',
    ngnPrice: 'Scope-dependent · Monthly',
    ngnNote: 'Retainers remain scope-dependent.',
    description:
      'Turn your product vision into an intuitive, functional digital experience. We translate product requirements and user needs into thoughtful interfaces that are easy to navigate and built around real problems.',
    cta: 'Become a Product Partner',
    features: [
      'Product requirements review',
      'User flows and information architecture',
      'Design system and reusable UI components',
      'Interactive prototypes',
      'High-fidelity UI/UX designs',
      'Developer-ready design handoff',
    ],
    layout: 'wide-featured',
  },
  {
    id: 'consultation',
    badge: 'Strategic Consultation',
    icon: settingsMinimalisticIcon,
    price: '$ 150 Per Session',
    ngnPrice: '₦ 75,000 Per Session',
    description:
      'Need clarity on a product decision? Get direct, expert guidance to help you evaluate challenges, explore opportunities and determine your next steps.',
    cta: 'Book a Consultation',
    features: [
      'Pre-session review of your challenge',
      '60-minute consultation session',
      'Expert product guidance and recommendations',
      'Practical next steps and action points',
    ],
    layout: 'wide-light',
  },
]

export const FAQ_ITEMS = [
  {
    id: 'cost',
    question: 'How much does our services it cost?',
    answer:
      'Our starting rates in USD / Naira are: Strategic Consultation at $150 (₦75,000) per session, Product Audits at $750 (₦200,000), Product Discovery at $2,000 (₦450,000), Product Design at $6,000+ (₦800,000+), and Product Redesign at $7,000+ (₦800,000+). Product Partnership retainers start at $3,000/mo globally and remain scope-dependent in Naira. Final pricing depends on complexity and scope.',
  },
  {
    id: 'pricing-policy',
    question: 'How do Naira and USD rates work across clients?',
    answer:
      "We price according to the client's business market—not nationality or preferred payment currency. Nigerian-market businesses use the Nigerian Naira rate card, while international-market businesses use the USD rate card. Paying in an alternative currency uses the agreed prevailing exchange rate stated clearly on your invoice.",
  },
  {
    id: 'timeline',
    question: 'How long does a project take?',
    answer:
      "Timelines vary depending on the service, project scope and complexity. During our initial discussions, we'll establish a realistic timeline and key milestones before work begins.",
  },
  {
    id: 'process',
    question: 'How does working with Omeu HQ work?',
    answer:
      'We start with a discovery call to understand your business, challenges and goals. From there, we recommend the right engagement, define the scope, deliverables, pricing and timeline, and begin once everything is agreed upon.',
  },
  {
    id: 'existing-product',
    question: 'Can I work with Omeu HQ if I already have an existing product?',
    answer:
      'Absolutely. We work with both founders developing new product ideas and businesses looking to improve existing products. Whether you need strategic direction, a product audit, experience improvements or a complete redesign, we can help.',
  },
  {
    id: 'unsure-service',
    question: "What happens if I don't know which service I need?",
    answer:
      "You don't have to figure that out before speaking with us. Book a discovery call, tell us about your product and the challenges you're facing, and we'll help identify the right starting point.",
  },
]
