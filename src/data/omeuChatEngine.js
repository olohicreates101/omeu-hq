export const SERVICE_SUMMARIES = [
  {
    id: 'audits',
    num: '01',
    title: 'Product Audits',
    price: '$750 / ₦200k',
    timeline: 'One Time',
    summary: 'Spot UX friction & quick wins',
    bookingLabel: 'Product Audits ($750 / ₦200,000)',
  },
  {
    id: 'discovery',
    num: '02',
    title: 'Product Discovery',
    price: '$2,000 / ₦450k',
    timeline: '2–3 weeks',
    summary: 'Validate what to build first',
    bookingLabel: 'Product Discovery ($2,000 / ₦450,000)',
  },
  {
    id: 'design',
    num: '03',
    title: 'Product Design',
    price: '$6,000+ / ₦800k+',
    timeline: '4–6 weeks',
    summary: 'Flows, UI & dev handoff',
    bookingLabel: 'Product Design ($6,000+ / ₦800,000+)',
  },
  {
    id: 'redesign',
    num: '04',
    title: 'Product Redesign',
    price: '$7,000+ / ₦800k+',
    timeline: '4–6 weeks',
    summary: 'Overhaul existing UX & UI',
    bookingLabel: 'Product Redesign ($7,000+ / ₦800,000+)',
  },
  {
    id: 'consultation',
    num: '05',
    title: 'Strategic Consultation',
    price: '$150 / ₦75k',
    timeline: '1–2 sessions',
    summary: '60-min focused guidance',
    bookingLabel: 'Strategic Consultation ($150 / ₦75,000)',
  },
  {
    id: 'partnership',
    num: '06',
    title: 'Product Partnership',
    price: '$3,000/mo · Scope',
    timeline: 'Min. 3 months',
    summary: 'Embedded ongoing design',
    bookingLabel: 'Product Partnership (Retainer)',
  },
]

const DOMAIN_PATTERNS = [
  {
    id: 'fintech',
    label: 'fintech',
    keywords: ['fintech', 'payment', 'wallet', 'bank', 'lending', 'crypto', 'checkout', 'kyc', 'billing', 'invoice', 'finance', 'savings'],
  },
  {
    id: 'mobility',
    label: 'mobility & transit',
    keywords: ['transit', 'transport', 'bus', 'brt', 'ride', 'ryde', 'commut', 'logistics', 'fleet', 'delivery', 'map', 'route'],
  },
  {
    id: 'fitness',
    label: 'health & fitness',
    keywords: ['fitlif', 'fitness', 'workout', 'health', 'wellness', 'coach', 'habit', 'nutrition', 'gym', 'medical', 'patient'],
  },
  {
    id: 'ecommerce',
    label: 'commerce',
    keywords: ['ecommerce', 'e-commerce', 'shop', 'store', 'cart', 'marketplace', 'retail', 'catalog', 'product page'],
  },
  {
    id: 'saas',
    label: 'B2B SaaS',
    keywords: ['saas', 'b2b', 'dashboard', 'workflow', 'crm', 'erp', 'enterprise', 'admin', 'analytics', 'workspace', 'portal'],
  },
  {
    id: 'ai',
    label: 'AI product',
    keywords: ['ai ', ' ai', 'llm', 'agent', 'copilot', 'prompt', 'automation', 'chatbot', 'ml', 'model'],
  },
]

const STAGE_PATTERNS = [
  {
    id: 'early',
    keywords: ['idea', 'mvp', 'early', 'zero to one', '0-1', 'pre-seed', 'seed', 'launch', 'before building', 'validate', 'new product', 'prototype'],
  },
  {
    id: 'live',
    keywords: ['existing', 'live', 'launched', 'drop-off', 'dropoff', 'churn', 'retention', 'redesign', 'audit', 'scale', 'growth', 'users leave'],
  },
]

let replySeq = 0
function nextId(prefix = 'assistant') {
  replySeq += 1
  return `${prefix}-${Date.now()}-${replySeq}`
}

function extractSignals(rawText) {
  const q = rawText.toLowerCase()
  const domain = DOMAIN_PATTERNS.find((d) => d.keywords.some((k) => q.includes(k))) || null
  const stage = STAGE_PATTERNS.find((s) => s.keywords.some((k) => q.includes(k))) || null
  return {
    domain,
    stage: stage ? stage.id : null,
    mentionsChurn: /(drop[\s-]?off|churn|abandon|retention|activate|activation|signup|onboard|bounce)/.test(q),
    mentionsConversion: /(convert|conversion|funnel|checkout|booking|pay|upgrade|pricing|revenue)/.test(q),
    mentionsClarity: /(confus|clutter|complex|messy|hard to use|ux|ui|usability|redesign|ugly|dated|broken|overhaul)/.test(q),
    mentionsDirection: /(roadmap|priorit|feature|stuck|unsure|decide|direction|what to build|strategy)/.test(q),
    mentionsLean: /(small team|solo|lean|no designer|founder|no pm|wear many hats|fast|sprint)/.test(q),
    mentionsEngineering: /(engineer|dev|developer|handoff|code|ship|build|react|figma)/.test(q),
    mentionsAsync: /(no call|async|email|write|without call|form|brief)/.test(q),
  }
}

function getDomainProofPoint(domainId) {
  if (domainId === 'mobility') {
    return 'With RYDE, cleaning up live bus tracking, route discovery, and ticketing flows turned urban transit into a predictable everyday experience.'
  }
  if (domainId === 'fitness') {
    return 'With FITLIF, simplifying onboarding and adding a daily streak loop helped curb week-two drop-off.'
  }
  if (domainId === 'fintech') {
    return 'In fintech, opaque fee disclosures, unclear verification steps, and cluttered dashboards quietly erode user trust before funds ever move.'
  }
  if (domainId === 'saas') {
    return 'In B2B SaaS, users typically abandon in the first few minutes—before they ever experience the core workflow.'
  }
  if (domainId === 'ecommerce') {
    return 'Across commerce checkouts, multi-step form friction and surprise cost reveals are the biggest causes of cart abandonment.'
  }
  return ''
}

export function buildServiceReply(serviceId) {
  switch (serviceId) {
    case 'audits':
    case 'ux':
      return {
        id: nextId('svc-audits'),
        sender: 'assistant',
        topicId: 'service-audits',
        stage: 'live',
        paragraphs: [
          'Product Audits ($750 / ₦200,000 · One Time): We run a complete walkthrough and UX/UI evaluation of your product to uncover why users drop off or get stuck.',
          'You leave with an actionable audit report prioritizing exact usability fixes and high-leverage improvements—typically wrapped up cleanly as a one-time engagement.',
        ],
        actions: [
          { label: 'Schedule Audit Call', type: 'book', service: 'Product Audits ($750)' },
          { label: 'Send Brief', type: 'brief', service: 'Product Audits ($750)' },
          { label: 'Open Services Page', type: 'services' },
        ],
        suggestions: ['Compare Discovery vs Audits', 'How does working together work?'],
      }

    case 'discovery':
    case 'strategy':
      return {
        id: nextId('svc-discovery'),
        sender: 'assistant',
        topicId: 'service-discovery',
        stage: 'early',
        paragraphs: [
          'Product Discovery ($2,000 / ₦450,000 · 2–3 weeks): Before writing production code, we run user and market research, customer interviews, and problem validation so you know exactly what is worth building—saving significant engineering cost.',
          'You finish the 2–3 week engagement with validated product requirements, opportunity assessment, and a prioritized roadmap.',
        ],
        actions: [
          { label: 'Schedule Discovery Call', type: 'book', service: 'Product Discovery ($2,000)' },
          { label: 'Send Brief', type: 'brief', service: 'Product Discovery ($2,000)' },
          { label: 'Open Services Page', type: 'services' },
        ],
        suggestions: ['What does Product Design cost?', 'Tell me about RYDE'],
      }

    case 'design':
      return {
        id: nextId('svc-design'),
        sender: 'assistant',
        topicId: 'service-design',
        stage: 'early',
        paragraphs: [
          'Product Design ($6,000+ / ₦800,000+ · Typically 4–6 weeks): We turn validated requirements into intuitive user flows, a reusable component design system, high-fidelity UI, and interactive prototypes.',
          'Over 4–6 weeks, we deliver clean, developer-ready Figma files so engineering can ship without guesswork.',
        ],
        actions: [
          { label: 'Schedule Project Call', type: 'book', service: 'Product Design ($6,000+)' },
          { label: 'See RYDE & FITLIF', type: 'projects' },
          { label: 'Send Brief', type: 'brief', service: 'Product Design ($6,000+)' },
        ],
        suggestions: ['How does Product Redesign differ?', 'What about ongoing Partnership?'],
      }

    case 'redesign':
      return {
        id: nextId('svc-redesign'),
        sender: 'assistant',
        topicId: 'service-redesign',
        stage: 'live',
        paragraphs: [
          'Product Redesign ($7,000+ / ₦800,000+ · Typically 4–6 weeks): Ideal when an existing product has accumulated UX debt, confusing flows, or an outdated interface that holds retention back.',
          'Over 4–6 weeks, we audit what is broken, rebuild the user journeys and UI system, and deliver interactive prototypes with developer-ready handoff.',
        ],
        actions: [
          { label: 'Schedule Redesign Call', type: 'book', service: 'Product Redesign ($7,000+)' },
          { label: 'See Case Studies', type: 'projects' },
          { label: 'Send Brief', type: 'brief', service: 'Product Redesign ($7,000+)' },
        ],
        suggestions: ['Start with a $750 Audit first?', 'Tell me about FITLIF'],
      }

    case 'consultation':
      return {
        id: nextId('svc-consult'),
        sender: 'assistant',
        topicId: 'service-consultation',
        stage: 'early',
        paragraphs: [
          'Strategic Consultation ($150 / ₦75,000 per session · 1–2 sessions): Need fast clarity before making a tough product call? Includes a pre-session review of your challenge followed by a focused 60-minute working session.',
          'You walk away with concrete product guidance and clear next actions—no multi-week commitment required.',
        ],
        actions: [
          { label: 'Book a Session', type: 'book', service: 'Strategic Consultation ($150/session)' },
          { label: 'Send Brief', type: 'brief', service: 'Strategic Consultation ($150/session)' },
        ],
        suggestions: ['Compare all timelines', 'What does Product Discovery include?'],
      }

    case 'partnership':
    default:
      return {
        id: nextId('svc-partnership'),
        sender: 'assistant',
        topicId: 'service-partnership',
        stage: 'live',
        paragraphs: [
          'Product Partnership / Retainers ($3,000/mo globally · scope-dependent in Naira · Min. 3 months): Embedded strategy, discovery, UX reviews, and continuous product design alongside your team without full-time hiring overhead.',
          'Works best when your engineering team is actively shipping and wants consistent, high-conviction product decisions every week.',
        ],
        actions: [
          { label: 'Discuss Partnership', type: 'book', service: 'Product Partnership ($3,000/mo)' },
          { label: 'Send Brief', type: 'brief', service: 'Product Partnership ($3,000/mo)' },
        ],
        suggestions: ['Compare one-time vs retainer', 'How does working together work?'],
      }
  }
}

const FRAMEWORK_MATCHERS = [
  { name: 'Next.js', pattern: /\bnext(\.js|js)?\b/ },
  { name: 'React Native', pattern: /\breact\s+native\b/ },
  { name: 'React', pattern: /\breact\b/ },
  { name: 'Vue', pattern: /\bvue(\.js|js)?\b/ },
  { name: 'Nuxt', pattern: /\bnuxt(\.js|js)?\b/ },
  { name: 'Svelte', pattern: /\bsvelte(kit)?\b/ },
  { name: 'Angular', pattern: /\bangular\b/ },
  { name: 'Flutter', pattern: /\bflutter\b/ },
  { name: 'Tailwind CSS', pattern: /\btailwind\b/ },
  { name: 'TypeScript', pattern: /\btypescript\b/ },
  { name: 'Webflow', pattern: /\bwebflow\b/ },
  { name: 'Framer', pattern: /\bframer\b/ },
  { name: 'Shopify', pattern: /\bshopify\b/ },
  { name: 'WordPress', pattern: /\bwordpress\b/ },
  { name: 'Laravel', pattern: /\blaravel\b/ },
  { name: 'Django', pattern: /\bdjango\b/ },
  { name: 'Rails', pattern: /\brails\b/ },
  { name: 'Node.js', pattern: /\bnode(\.js|js)?\b/ },
]

export function generateOmeuReply(rawInput, context = {}) {
  const input = rawInput.trim()
  const q = input.toLowerCase()
  const signals = extractSignals(input)
  const activeDomain = signals.domain || context.lastDomain || null
  const activeStage = signals.stage || context.lastStage || null
  const lastTopic = context.lastTopic || null

  // Playful / personality prompts
  if (/(can you dance|\bdance\b|boogie|breakdance|ballet)/.test(q)) {
    return {
      id: nextId('play-dance'),
      sender: 'assistant',
      topicId: 'playful',
      domain: activeDomain,
      stage: activeStage,
      paragraphs: [
        'Ooh no, I can’t dance—but I can make some lovely splits in design! 😉',
        'Got a crowded screen or tangled user flow you want us to break down cleanly?',
      ],
      actions: [
        { label: 'See RYDE & FITLIF', type: 'projects' },
        { label: 'Schedule a Call', type: 'book', service: 'Discovery Call' },
      ],
      suggestions: ['How do you handle Product Redesign?', 'Tell me about RYDE'],
    }
  }

  if (/(can you sing|\bsing\b|\brap\b|backflip|\bcook\b)/.test(q)) {
    return {
      id: nextId('play-other'),
      sender: 'assistant',
      topicId: 'playful',
      domain: activeDomain,
      stage: activeStage,
      paragraphs: [
        'Definitely not on stage—my moves are all in user flows, information architecture, and clean design systems.',
        'Tell me what you’re building and I’ll help map out the cleanest next step.',
      ],
      actions: [
        { label: 'Open Services Page', type: 'services' },
        { label: 'Schedule a Call', type: 'book', service: 'Discovery Call' },
      ],
    }
  }

  if (/(tell.*joke|funny|make me laugh)/.test(q)) {
    return {
      id: nextId('play-joke'),
      sender: 'assistant',
      topicId: 'playful',
      domain: activeDomain,
      stage: activeStage,
      paragraphs: [
        'A founder added five more features to fix low retention. Turns out users couldn’t find the main button on screen one.',
        'That’s usually why a $750 Product Audit pays for itself fast.',
      ],
      actions: [
        { label: 'Book a Product Audit', type: 'book', service: 'Product Audits ($750)' },
        { label: 'See Case Studies', type: 'projects' },
      ],
    }
  }

  if (/^(thanks|thank you|ty|appreciate it|cool|awesome|nice|great|love it|lol|haha)\b/.test(q)) {
    return {
      id: nextId('warm-ack'),
      sender: 'assistant',
      topicId: lastTopic || 'about-omeu',
      domain: activeDomain,
      stage: activeStage,
      paragraphs: [
        'Anytime! Whenever you want to talk through your product, timeline, or next design sprint, I’m right here.',
      ],
      actions: [
        { label: 'Book Discovery Call', type: 'book', service: 'Discovery Call' },
        { label: 'Send Brief', type: 'brief', service: 'Discovery Call' },
      ],
    }
  }

  // Frameworks, tech stacks & design methodologies
  const matchedFrameworks = FRAMEWORK_MATCHERS.filter((f) => f.pattern.test(q)).map((f) => f.name)
  if (
    matchedFrameworks.length > 0 ||
    /(framework|tech stack|technology stack|\bstack\b|what do you build with|jtbd|jobs to be done|design thinking|double diamond)/.test(q)
  ) {
    const mentionsMethodology = /(design framework|ux framework|jtbd|jobs to be done|design thinking|double diamond|methodology|process framework)/.test(q)
    if (mentionsMethodology && matchedFrameworks.length === 0) {
      return {
        id: nextId('fw-design'),
        sender: 'assistant',
        topicId: 'frameworks',
        domain: activeDomain,
        stage: activeStage,
        paragraphs: [
          'On the product and research side, we use Jobs-to-be-Done (JTBD), user-journey mapping, heuristic audits, and modular Figma design systems—adapting them to your product stage instead of forcing textbook bloat.',
          'Every framework we pick serves one goal: clearer decisions and faster execution.',
        ],
        actions: [
          { label: 'Explore Product Discovery', type: 'book', service: 'Product Discovery ($2,000)' },
          { label: 'Open Services Page', type: 'services' },
        ],
        suggestions: ['What timelines look like?', 'What about engineering stacks?'],
      }
    }

    const namedList = matchedFrameworks.join(', ')
    return {
      id: nextId('fw-tech'),
      sender: 'assistant',
      topicId: 'frameworks',
      domain: activeDomain,
      stage: activeStage,
      paragraphs: [
        matchedFrameworks.length > 0
          ? `We work smoothly with teams building on ${namedList}—as well as any modern web or mobile stack.`
          : 'We’re framework-agnostic on the engineering side—React, Next.js, Flutter, React Native, Vue, Laravel, Webflow, or Framer all pair cleanly with our work.',
        'We focus on product architecture, UX/UI, interactive Figma prototypes, and tokenized developer handoff so your engineers can ship straight into production with zero friction.',
      ],
      actions: [
        { label: 'Schedule a Call', type: 'book', service: 'Product Design ($6,000+)' },
        { label: 'See RYDE & FITLIF', type: 'projects' },
        { label: 'Send Brief', type: 'brief', service: 'Product Design ($6,000+)' },
      ],
      suggestions: ['What do deliverables look like?', 'Compare timelines & pricing'],
    }
  }

  // Direct match if a service card label is clicked or typed directly
  if (/^explore product audits/.test(q) || /^product audits\b/.test(q)) return buildServiceReply('audits')
  if (/^explore product discovery/.test(q) || /^product discovery\b/.test(q)) return buildServiceReply('discovery')
  if (/^explore product design/.test(q) || /^product design\b/.test(q)) return buildServiceReply('design')
  if (/^explore product redesign/.test(q) || /^product redesign\b/.test(q)) return buildServiceReply('redesign')
  if (/^explore strategic consultation/.test(q) || /^strategic consultation\b/.test(q)) return buildServiceReply('consultation')
  if (/^explore product partnership/.test(q) || /^product partnership\b/.test(q) || /^retainer/.test(q)) return buildServiceReply('partnership')

  // 1. Follow-up intent
  if (/^(more|tell me more|go deeper|explain|expand|why|what do i get|deliverables|details)\b/.test(q) && lastTopic) {
    if (lastTopic.includes('service') || lastTopic.includes('pricing') || lastTopic === 'timelines') {
      return {
        id: nextId('followup'),
        sender: 'assistant',
        topicId: lastTopic,
        domain: activeDomain,
        stage: activeStage,
        paragraphs: [
          'Every engagement starts with a discovery call to lock in scope, clear milestones, and handoff deliverables before design begins.',
          'Want to walk through your timeline and pick the leanest option?',
        ],
        actions: [
          { label: 'Schedule a Call', type: 'book', service: 'Discovery Call' },
          { label: 'Send Brief', type: 'brief', service: 'Discovery Call' },
        ],
      }
    }
  }

  // 2. Compare / Timelines across all services
  if (/(timeline|how long|duration|turnaround|weeks|months|compare|which service|don'?t know|not sure)/.test(q)) {
    return {
      id: nextId('timelines'),
      sender: 'assistant',
      topicId: 'timelines',
      domain: activeDomain,
      stage: activeStage,
      paragraphs: [
        'Here is how our timelines break down: Strategic Consultation (1–2 sessions · $150), Product Audits (One Time · $750), Product Discovery (2–3 weeks · $2,000), Product Design & Product Redesign (Typically 4–6 weeks · $6,000+ / $7,000+), and Product Partnership (Min. 3 months · $3,000/mo).',
        'If you are unsure where to start, tell me whether your product is already live or still an idea and I will recommend the best fit.',
      ],
      actions: [
        { label: 'Schedule a Call', type: 'book', service: 'Discovery Call' },
        { label: 'Send Brief', type: 'brief', service: 'Discovery Call' },
        { label: 'Open Services Page', type: 'services' },
      ],
      suggestions: ['Start with a $750 Audit', 'We have an early idea'],
    }
  }

  // 3. Process / How does working with Omeu HQ work?
  if (/(how does working|process|workflow|how we work|working together)/.test(q)) {
    return {
      id: nextId('process'),
      sender: 'assistant',
      topicId: 'process',
      domain: activeDomain,
      stage: activeStage,
      paragraphs: [
        'We start with a discovery call—or an async brief—to understand your business, users, and primary bottleneck.',
        'From there we recommend the right engagement, align on scope, pricing, and timeline (from 1–2 consultation sessions up to 4–6 week build sprints), and get started as soon as both sides agree.',
      ],
      actions: [
        { label: 'Schedule a Call', type: 'book', service: 'Discovery Call' },
        { label: 'Send Brief', type: 'brief', service: 'Discovery Call' },
      ],
      suggestions: ['Compare timelines & pricing', 'Show RYDE & FITLIF work'],
    }
  }

  // 4. Case studies (RYDE, FITLIF, projects)
  if (/(ryde|fitlif|case stud|portfolio|project|sample|example|show.*work)/.test(q)) {
    if (q.includes('ryde')) {
      return {
        id: nextId('ryde'),
        sender: 'assistant',
        topicId: 'project-ryde',
        domain: { id: 'mobility', label: 'mobility & transit' },
        stage: 'live',
        paragraphs: [
          'RYDE reimagines the Lagos BRT commuter experience—unifying live bus tracking, route discovery, QR ticketing, and clearer trip flows.',
          'You can jump straight to Selected Projects below to review it.',
        ],
        actions: [
          { label: 'View RYDE', type: 'projects', projectId: 'ryde' },
          { label: 'Schedule a Call', type: 'book', service: 'Discovery Call' },
        ],
        suggestions: ['Tell me about FITLIF', 'What does Product Design cost?'],
      }
    }
    if (q.includes('fitlif')) {
      return {
        id: nextId('fitlif'),
        sender: 'assistant',
        topicId: 'project-fitlif',
        domain: { id: 'fitness', label: 'health & fitness' },
        stage: 'live',
        paragraphs: [
          'FITLIF tackles week-two retention drop-off with a streak-driven daily action loop, bite-sized workout prompts, and reward systems.',
          'You can view the design breakdown in Selected Projects below.',
        ],
        actions: [
          { label: 'View FITLIF', type: 'projects', projectId: 'fitlif' },
          { label: 'Schedule a Call', type: 'book', service: 'Discovery Call' },
        ],
        suggestions: ['Tell me about RYDE', 'Explore Product Audits ($750)'],
      }
    }
    return {
      id: nextId('projects'),
      sender: 'assistant',
      topicId: 'projects',
      domain: activeDomain,
      stage: activeStage,
      paragraphs: [
        'Our featured Product Design case studies are RYDE (smart Lagos BRT transit) and FITLIF (habit retention & reduced drop-off).',
        'Scroll to Selected Projects to inspect them, or tell us about what you are building.',
      ],
      actions: [
        { label: 'View Selected Projects', type: 'projects' },
        { label: 'Schedule a Call', type: 'book', service: 'Discovery Call' },
      ],
      suggestions: ['Tell me about RYDE', 'Tell me about FITLIF'],
    }
  }

  // 5. Pricing Policy & Cost overview (supports USD + Naira / NGN / market policy queries)
  if (/(pricing policy|exchange rate|invoice|payment currency|which currency|nigerian market|international market)/.test(q)) {
    return {
      id: nextId('pricing-policy'),
      sender: 'assistant',
      topicId: 'pricing',
      domain: activeDomain,
      stage: activeStage,
      paragraphs: [
        'We price by your client business market, not nationality or preferred payment currency: Nigerian-market clients follow the Naira rate card, and international-market clients follow the USD rate card.',
        'If you pay in an alternative currency, we apply the agreed prevailing exchange rate stated directly on your invoice.',
      ],
      actions: [
        { label: 'Schedule a Call', type: 'book', service: 'Discovery Call' },
        { label: 'Send Brief', type: 'brief', service: 'Discovery Call' },
      ],
      suggestions: ['Show Naira starting rates', 'Show USD starting rates'],
    }
  }

  if (/(price|pricing|cost|how much|budget|fee|rate|naira|ngn|₦|75,?000|200,?000|450,?000|800,?000|750|2,?000|6,?000|7,?000|3,?000|150)/.test(q)) {
    const wantsNaira = /(naira|ngn|₦|75,?000|200,?000|450,?000|800,?000|nigeria)/.test(q)
    const preselectedTier = q.includes('audit')
      ? 'Product Audits ($750 / ₦200,000)'
      : q.includes('discovery')
        ? 'Product Discovery ($2,000 / ₦450,000)'
        : q.includes('redesign')
          ? 'Product Redesign ($7,000+ / ₦800,000+)'
          : q.includes('design')
            ? 'Product Design ($6,000+ / ₦800,000+)'
            : q.includes('consult') || q.includes('150') || q.includes('75,000')
              ? 'Strategic Consultation ($150 / ₦75,000)'
              : q.includes('partner') || q.includes('retainer')
                ? 'Product Partnership (Retainer)'
                : 'Discovery Call'

    return {
      id: nextId('pricing'),
      sender: 'assistant',
      topicId: 'pricing',
      domain: activeDomain,
      stage: activeStage,
      paragraphs: wantsNaira
        ? [
            'For Nigerian-market businesses (₦ rate card): Strategic Consultation (₦75,000), Product Audit (₦200,000), Product Discovery (₦450,000), Product Design (₦800,000+), Product Redesign (₦800,000+), while Retainers remain scope-dependent.',
            'Alternative currency payments use the agreed prevailing exchange rate stated on your invoice.',
          ]
        : [
            'We price by your business market (not payment currency): International USD starts at $150 Consultation, $750 Audits, $2,000 Discovery, $6,000+ Design, $7,000+ Redesign, and $3,000/mo Partnership. Nigerian-market rates start at ₦75k Consultation, ₦200k Audits, ₦450k Discovery, ₦800k+ Design/Redesign (Retainers scope-dependent).',
            'Tell us your business market and product stage and we will recommend the cleanest starting engagement.',
          ],
      actions: [
        { label: 'Schedule a Call', type: 'book', service: preselectedTier },
        { label: 'Send Brief', type: 'brief', service: preselectedTier },
        { label: 'Open Services Page', type: 'services' },
      ],
      suggestions: ['How do USD & Naira rates work?', 'Which service fits an early idea?'],
    }
  }

  // 6. Booking, Cal.com, or async brief
  if (/(book|call|schedule|cal\.com|meeting|talk|contact|email|consult|brief)/.test(q)) {
    if (signals.mentionsAsync) {
      return {
        id: nextId('brief'),
        sender: 'assistant',
        topicId: 'brief',
        domain: activeDomain,
        stage: activeStage,
        paragraphs: [
          'No call required. Switch to Brief above or tap below—your note goes directly to omeuhq.consultancy@gmail.com.',
        ],
        actions: [
          { label: 'Open Brief Form', type: 'brief', service: 'Discovery Call' },
          { label: 'Book Discovery Call', type: 'book', service: 'Discovery Call' },
        ],
      }
    }
    return {
      id: nextId('booking'),
      sender: 'assistant',
      topicId: 'booking',
      domain: activeDomain,
      stage: activeStage,
      paragraphs: [
        'Pick a live slot on Cal.com using Book Call above, or switch to Brief if you would rather send details asynchronously by email.',
      ],
      actions: [
        { label: 'Book Discovery Call', type: 'book', service: 'Discovery Call' },
        { label: 'Send Async Brief', type: 'brief', service: 'Discovery Call' },
      ],
    }
  }

  // 7. Symptom & Domain-Aware Matching
  if (activeDomain || activeStage || signals.mentionsChurn || signals.mentionsConversion || signals.mentionsClarity || signals.mentionsDirection) {
    const contextParts = []
    if (activeDomain) contextParts.push(activeDomain.label)
    if (activeStage === 'early') contextParts.push('early-stage')
    if (activeStage === 'live') contextParts.push('live product')
    const introLabel = contextParts.length > 0 ? contextParts.join(' · ') : 'your product'

    let diagnosis =
      'When products stall, it usually comes down to unvalidated assumptions or friction inside key user journeys.'
    let recommendedTier = 'Product Audits ($750)'

    if (activeStage === 'early' || signals.mentionsDirection) {
      recommendedTier = 'Product Discovery ($2,000)'
      diagnosis = `For ${introLabel}, Product Discovery ($2,000 · 2–3 weeks) helps you validate the real problem and lock in priorities before committing engineering resources.`
    } else if (signals.mentionsClarity && q.includes('redesign')) {
      recommendedTier = 'Product Redesign ($7,000+)'
      diagnosis = `For ${introLabel}, Product Redesign ($7,000+ · 4–6 weeks) restructures confusing user flows and modernizes the entire interface from end to end.`
    } else if (signals.mentionsChurn || signals.mentionsConversion || signals.mentionsClarity) {
      recommendedTier = 'Product Audits ($750)'
      diagnosis = `For ${introLabel}, a one-time Product Audit ($750) is the fastest starting point—we evaluate key journeys and pinpoint exactly where users hesitate or abandon.`
    } else if (signals.mentionsLean || signals.mentionsEngineering) {
      recommendedTier = 'Product Partnership ($3,000/mo)'
      diagnosis = `For lean teams shipping continuously, Product Partnership ($3,000/mo · min. 3 months) embeds ongoing research and dev-ready UI directly alongside engineering.`
    }

    const proof = activeDomain ? getDomainProofPoint(activeDomain.id) : ''
    return {
      id: nextId('diag'),
      sender: 'assistant',
      topicId: `diagnosed-${activeStage || 'general'}`,
      domain: activeDomain,
      stage: activeStage,
      paragraphs: [diagnosis, ...(proof ? [proof] : ['Want to talk through your product on a quick call?'])],
      actions: [
        { label: 'Schedule a Call', type: 'book', service: recommendedTier },
        { label: 'Send Brief', type: 'brief', service: recommendedTier },
        { label: 'See Case Studies', type: 'projects' },
      ],
    }
  }

  // 8. What Omeu HQ does / Greetings
  if (/(what does omeu|who are you|about omeu|what do you do|your services)/.test(q) || /^(hi|hello|hey|yo|good morning|good afternoon|good evening)\b/.test(q)) {
    return {
      id: nextId('about'),
      sender: 'assistant',
      topicId: 'about-omeu',
      domain: activeDomain,
      stage: activeStage,
      paragraphs: [
        'Omeu HQ helps founders make better decisions about their products and businesses—from Product Audits ($750 · One Time) and Discovery ($2,000 · 2–3 weeks) to full Product Design ($6,000+ · 4–6 weeks).',
        'Pick a service or tell me a sentence about what you are building and I will recommend the best path.',
      ],
      actions: [
        { label: 'Open Services Page', type: 'services' },
        { label: 'See RYDE & FITLIF', type: 'projects' },
        { label: 'Schedule a Call', type: 'book', service: 'Discovery Call' },
      ],
      suggestions: ['Compare timelines & pricing', 'How does working together work?'],
    }
  }

  // 9. Clarifying fallback
  return {
    id: nextId('clarify'),
    sender: 'assistant',
    topicId: 'clarify',
    domain: activeDomain,
    stage: activeStage,
    paragraphs: [
      `Got it—${input.length > 85 ? 'that sounds like a meaningful product challenge' : `regarding "${input}"`}. Are you validating an early idea, auditing a live product for drop-off, or looking for full design/redesign?`,
      'Share your stage and I can point you to the right scope and timeline.',
    ],
    actions: [
      { label: 'Open Services Page', type: 'services' },
      { label: 'Schedule a Call', type: 'book', service: 'Discovery Call' },
      { label: 'Send Brief', type: 'brief', service: 'Discovery Call' },
    ],
    suggestions: ['Compare timelines & pricing', 'Show RYDE & FITLIF work'],
  }
}
