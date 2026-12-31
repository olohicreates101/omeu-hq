import { OMEU_CONTACT_EMAIL } from '../lib/calBooking'

export const LEGAL_SITE_URL = 'https://olohicreates101.github.io/omeu-hq/'

export const LEGAL_POLICIES = [
  {
    id: 'privacy-policy',
    slug: 'privacy-policy',
    hash: '#/legal/privacy-policy',
    navLabel: 'Privacy Policy',
    title: 'Privacy Policy',
    lastUpdated: 'December 31, 2026',
    intro: [
      'At Omeu HQ, we value your privacy and are committed to protecting the personal information you share with us.',
      'This Privacy Policy explains how we collect, use, store, disclose and protect your information when you visit our website, contact us, submit an inquiry or engage our services.',
    ],
    sections: [
      {
        heading: '1. Information We Collect',
        blocks: [
          { type: 'paragraph', text: 'We may collect the following categories of information:' },
          { type: 'subheading', text: 'Personal Information' },
          {
            type: 'list',
            items: [
              'Full name.',
              'Email address.',
              'Phone number.',
              'Country and business location.',
              'Company or organisation name.',
              'Job title or professional role.',
            ],
          },
          { type: 'subheading', text: 'Business Information' },
          {
            type: 'list',
            items: [
              'Business description.',
              'Project requirements.',
              'Product information.',
              'Business goals and challenges.',
              'Documents or materials voluntarily submitted to us.',
            ],
          },
          { type: 'subheading', text: 'Technical Information' },
          { type: 'paragraph', text: 'When you visit our website, we may automatically collect:' },
          {
            type: 'list',
            items: [
              'IP address.',
              'Browser type and version.',
              'Device information.',
              'Website usage information.',
              'Pages visited and time spent on the website.',
              'Referral sources.',
            ],
          },
        ],
      },
      {
        heading: '2. How We Use Your Information',
        blocks: [
          { type: 'paragraph', text: 'We use collected information to:' },
          {
            type: 'list',
            items: [
              'Respond to inquiries and consultation requests.',
              'Evaluate potential projects and business opportunities.',
              'Prepare proposals and service quotations.',
              'Deliver our consultancy and product design services.',
              'Communicate project updates.',
              'Improve our website and user experience.',
              'Meet legal and regulatory obligations.',
              'Protect our business against fraudulent or unauthorised activities.',
            ],
          },
        ],
      },
      {
        heading: '3. How We Share Your Information',
        blocks: [
          { type: 'paragraph', text: 'We do not sell your personal information.' },
          {
            type: 'paragraph',
            text: 'We may share relevant information with trusted third-party service providers who support our operations, including hosting providers, analytics platforms, communication tools and payment processors.',
          },
          {
            type: 'paragraph',
            text: 'We may also disclose information where required by applicable law or a lawful regulatory request.',
          },
        ],
      },
      {
        heading: '4. Data Storage and Security',
        blocks: [
          {
            type: 'paragraph',
            text: 'We implement reasonable technical and organisational measures to protect the information entrusted to us.',
          },
          {
            type: 'paragraph',
            text: 'However, no method of electronic transmission or storage is completely secure. We cannot guarantee absolute security.',
          },
        ],
      },
      {
        heading: '5. Data Retention',
        blocks: [
          {
            type: 'paragraph',
            text: 'We retain personal information only for as long as reasonably necessary to fulfil the purposes described in this policy, meet contractual obligations and comply with applicable legal requirements.',
          },
        ],
      },
      {
        heading: '6. Your Privacy Rights',
        blocks: [
          { type: 'paragraph', text: 'Subject to applicable law, you may have the right to:' },
          {
            type: 'list',
            items: [
              'Request access to your personal information.',
              'Request corrections to inaccurate information.',
              'Request deletion of personal information.',
              'Object to certain processing activities.',
              'Withdraw consent where processing relies on consent.',
              'Request a copy of your information.',
              'Lodge a complaint with the relevant data protection authority.',
            ],
          },
        ],
      },
      {
        heading: '7. Third-Party Websites',
        blocks: [
          {
            type: 'paragraph',
            text: 'Our website may contain links to external websites. We are not responsible for the privacy practices or content of those websites.',
          },
          {
            type: 'paragraph',
            text: 'We encourage visitors to review their respective privacy policies.',
          },
        ],
      },
      {
        heading: '8. Changes to This Policy',
        blocks: [
          {
            type: 'paragraph',
            text: 'We may update this Privacy Policy periodically. Any changes will be published on this page with an updated revision date.',
          },
        ],
      },
      {
        heading: '9. Contact Us',
        blocks: [
          {
            type: 'paragraph',
            text: 'For questions, requests or concerns regarding this Privacy Policy, contact:',
          },
          {
            type: 'contact',
            lines: [
              { label: 'Omeu HQ', bold: true },
              { label: 'Email:', value: OMEU_CONTACT_EMAIL, href: `mailto:${OMEU_CONTACT_EMAIL}` },
              { label: 'Website:', value: LEGAL_SITE_URL, href: LEGAL_SITE_URL },
              { label: 'Business Address:', value: '[Insert Business Address]' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'terms',
    slug: 'terms',
    hash: '#/legal/terms',
    navLabel: 'Terms & Conditions',
    title: 'Terms and Conditions',
    lastUpdated: 'December 31, 2026',
    intro: [
      'Welcome to Omeu HQ.',
      'These Terms and Conditions govern your access to and use of the Omeu HQ website.',
      'By accessing or using our website, you agree to these terms. If you do not agree, please discontinue use of the website.',
    ],
    sections: [
      {
        heading: '1. About Omeu HQ',
        blocks: [
          { type: 'paragraph', text: 'Omeu HQ is a product consultancy providing services including:' },
          {
            type: 'list',
            items: [
              'Product audits.',
              'Product discovery.',
              'Product strategy.',
              'Product design.',
              'Product redesign.',
              'Strategic consultations.',
              'Ongoing product consultancy and retainers.',
            ],
          },
        ],
      },
      {
        heading: '2. Website Usage',
        blocks: [
          { type: 'paragraph', text: 'You agree to use our website lawfully and responsibly.' },
          { type: 'paragraph', text: 'You must not:' },
          {
            type: 'list',
            items: [
              'Use the website for fraudulent or unlawful purposes.',
              'Attempt to gain unauthorised access to our systems.',
              'Disrupt website functionality.',
              'Copy or reproduce website content without permission.',
              'Submit false, misleading or fraudulent information.',
            ],
          },
        ],
      },
      {
        heading: '3. Services and Engagements',
        blocks: [
          {
            type: 'paragraph',
            text: 'Information presented on our website is intended to provide an overview of our services.',
          },
          {
            type: 'paragraph',
            text: 'Submitting an inquiry or consultation request does not automatically establish a contractual relationship.',
          },
          {
            type: 'paragraph',
            text: 'Specific project engagements are subject to separate proposals, agreements and statements of work.',
          },
        ],
      },
      {
        heading: '4. Pricing and Quotations',
        blocks: [
          { type: 'paragraph', text: 'Prices displayed on our website may represent starting prices.' },
          {
            type: 'paragraph',
            text: 'Final project fees depend on the scope, complexity, deliverables, timeline and requirements of each engagement.',
          },
          {
            type: 'paragraph',
            text: 'All formal quotations will specify the applicable fees and payment terms.',
          },
        ],
      },
      {
        heading: '5. Intellectual Property',
        blocks: [
          {
            type: 'paragraph',
            text: 'Unless otherwise stated, the content on our website, including text, graphics, branding, visual materials and original resources, belongs to Omeu HQ or its respective licensors.',
          },
          {
            type: 'paragraph',
            text: 'You may not reproduce, distribute or commercially exploit our materials without prior written permission.',
          },
          {
            type: 'paragraph',
            text: 'Ownership of client-specific deliverables is governed by the relevant project agreement.',
          },
        ],
      },
      {
        heading: '6. Third-Party Services',
        blocks: [
          {
            type: 'paragraph',
            text: 'Our website may integrate or link to third-party platforms.',
          },
          {
            type: 'paragraph',
            text: 'Omeu HQ is not responsible for the availability, security or independent practices of these external services.',
          },
        ],
      },
      {
        heading: '7. Limitation of Liability',
        blocks: [
          {
            type: 'paragraph',
            text: 'To the extent permitted by applicable law, Omeu HQ shall not be liable for indirect or consequential losses arising from the use of our website.',
          },
          {
            type: 'paragraph',
            text: 'Nothing in these terms excludes liability that cannot legally be excluded.',
          },
        ],
      },
      {
        heading: '8. Changes to These Terms',
        blocks: [
          {
            type: 'paragraph',
            text: 'We reserve the right to update these Terms and Conditions.',
          },
          {
            type: 'paragraph',
            text: 'Updated versions will be published on this page.',
          },
        ],
      },
      {
        heading: '9. Governing Law',
        blocks: [
          {
            type: 'paragraph',
            text: 'These terms are governed by the applicable laws of the Federal Republic of Nigeria, subject to any mandatory laws that apply to users in other jurisdictions.',
          },
        ],
      },
      {
        heading: '10. Contact',
        blocks: [
          { type: 'paragraph', text: 'For questions concerning these terms:' },
          {
            type: 'contact',
            lines: [
              { label: 'Email:', value: OMEU_CONTACT_EMAIL, href: `mailto:${OMEU_CONTACT_EMAIL}` },
              { label: 'Omeu HQ', bold: true },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'cookies',
    slug: 'cookies',
    hash: '#/legal/cookies',
    navLabel: 'Cookie Policy',
    title: 'Cookie Policy',
    lastUpdated: 'December 31, 2026',
    intro: [
      'This Cookie Policy explains how Omeu HQ uses cookies and similar technologies on its website.',
    ],
    sections: [
      {
        heading: '1. What Are Cookies?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cookies are small text files stored on your device when you visit a website.',
          },
          {
            type: 'paragraph',
            text: 'They help websites remember certain information about visitors and improve browsing experiences.',
          },
        ],
      },
      {
        heading: '2. Types of Cookies We May Use',
        blocks: [
          { type: 'subheading', text: 'Essential Cookies' },
          {
            type: 'paragraph',
            text: 'These support core website functionality, security and navigation.',
          },
          { type: 'subheading', text: 'Analytics Cookies' },
          {
            type: 'paragraph',
            text: 'These help us understand how visitors interact with our website, including pages visited and general usage patterns.',
          },
          { type: 'subheading', text: 'Functional Cookies' },
          {
            type: 'paragraph',
            text: 'These remember certain visitor preferences to improve the browsing experience.',
          },
          { type: 'subheading', text: 'Marketing Cookies' },
          {
            type: 'paragraph',
            text: 'Where implemented and permitted, these may help measure advertising effectiveness and deliver relevant marketing content.',
          },
        ],
      },
      {
        heading: '3. Managing Cookies',
        blocks: [
          {
            type: 'paragraph',
            text: 'You can manage or disable cookies through your browser settings.',
          },
          {
            type: 'paragraph',
            text: 'Where required by applicable law, we will request consent before placing non-essential cookies.',
          },
          {
            type: 'paragraph',
            text: 'Disabling certain cookies may affect website functionality.',
          },
        ],
      },
      {
        heading: '4. Third-Party Cookies',
        blocks: [
          {
            type: 'paragraph',
            text: 'Some third-party services integrated into our website may place their own cookies.',
          },
          {
            type: 'paragraph',
            text: 'These services operate under their respective privacy and cookie policies.',
          },
        ],
      },
      {
        heading: '5. Changes to This Policy',
        blocks: [
          {
            type: 'paragraph',
            text: 'We may update this policy to reflect changes in our website functionality or legal requirements.',
          },
        ],
      },
      {
        heading: '6. Contact',
        blocks: [
          { type: 'paragraph', text: 'For questions regarding our use of cookies:' },
          {
            type: 'contact',
            lines: [
              { label: 'Email:', value: OMEU_CONTACT_EMAIL, href: `mailto:${OMEU_CONTACT_EMAIL}` },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'pricing-policy',
    slug: 'pricing-policy',
    hash: '#/legal/pricing-policy',
    navLabel: 'Pricing Policy',
    title: 'Pricing & Geographic Pricing Policy',
    lastUpdated: 'December 31, 2026',
    intro: [
      'At Omeu HQ, our pricing structure is designed to accommodate the different markets and businesses we serve.',
      'We operate a geographic pricing model that considers the primary business market of each client.',
    ],
    sections: [
      {
        heading: '1. Geographic Pricing',
        blocks: [
          {
            type: 'paragraph',
            text: 'Our service pricing is categorised into two primary markets:',
          },
          { type: 'subheading', text: 'Nigerian Market' },
          {
            type: 'paragraph',
            text: 'Businesses primarily operating within Nigeria are subject to our Nigerian Naira pricing structure.',
          },
          { type: 'subheading', text: 'International Market' },
          {
            type: 'paragraph',
            text: 'Businesses primarily operating outside Nigeria are subject to our international USD pricing structure.',
          },
        ],
      },
      {
        heading: '2. How We Determine Your Pricing Category',
        blocks: [
          { type: 'paragraph', text: 'We may consider the following information:' },
          {
            type: 'list',
            items: [
              'Primary business location.',
              'Business registration or operating address.',
              'Main customer market.',
              'Primary market of operation.',
              'Relevant billing information.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Our website may use IP-based geolocation to suggest a pricing region.',
          },
          {
            type: 'paragraph',
            text: "However, IP location alone does not determine a client's final pricing category.",
          },
          {
            type: 'paragraph',
            text: 'Where necessary, we may request additional information to confirm the appropriate market classification.',
          },
        ],
      },
      {
        heading: '3. Currency and Payments',
        blocks: [
          {
            type: 'paragraph',
            text: 'Clients may request to pay in an available alternative currency.',
          },
          {
            type: 'paragraph',
            text: "The applicable service price remains determined by the client's geographic pricing category.",
          },
          { type: 'paragraph', text: 'For example:' },
          {
            type: 'list',
            items: [
              'A Nigerian business paying in USD remains subject to Nigerian pricing.',
              'An international business paying in Naira remains subject to international pricing.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Currency conversions will use an agreed exchange rate at the time of invoicing.',
          },
          {
            type: 'paragraph',
            text: 'The applicable exchange rate and converted amount will be communicated before payment.',
          },
        ],
      },
      {
        heading: '4. Service Pricing',
        blocks: [
          {
            type: 'paragraph',
            text: 'Prices displayed on our website are generally starting prices.',
          },
          { type: 'paragraph', text: 'Final quotations depend on:' },
          {
            type: 'list',
            items: [
              'Project complexity.',
              'Scope of work.',
              'Required deliverables.',
              'Project duration.',
              'Research requirements.',
              'Technical and operational considerations.',
            ],
          },
        ],
      },
      {
        heading: '5. Custom Quotations',
        blocks: [
          {
            type: 'paragraph',
            text: 'For projects requiring specialised or extensive work, Omeu HQ may provide customised quotations.',
          },
          {
            type: 'paragraph',
            text: 'A quotation is valid for the period specified in the proposal.',
          },
        ],
      },
      {
        heading: '6. Pricing Updates',
        blocks: [
          {
            type: 'paragraph',
            text: 'Omeu HQ reserves the right to review and update its pricing.',
          },
          {
            type: 'paragraph',
            text: 'Changes will not automatically affect projects already covered by signed agreements unless otherwise agreed.',
          },
        ],
      },
      {
        heading: '7. Contact',
        blocks: [
          { type: 'paragraph', text: 'For pricing questions or clarification:' },
          {
            type: 'contact',
            lines: [
              { label: 'Email:', value: OMEU_CONTACT_EMAIL, href: `mailto:${OMEU_CONTACT_EMAIL}` },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'payment-policy',
    slug: 'payment-policy',
    hash: '#/legal/payment-policy',
    navLabel: 'Payment Policy',
    title: 'Payment Policy',
    lastUpdated: 'December 31, 2026',
    intro: [
      "This policy outlines the payment requirements for clients engaging Omeu HQ's consultancy services.",
    ],
    sections: [
      {
        heading: '1. Project Payments',
        blocks: [
          {
            type: 'paragraph',
            text: 'Unless otherwise specified in a signed agreement, project engagements require an initial deposit before work begins.',
          },
          {
            type: 'paragraph',
            text: 'The payment structure will be communicated in the project proposal or agreement.',
          },
        ],
      },
      {
        heading: '2. Payment Schedule',
        blocks: [
          {
            type: 'paragraph',
            text: 'Depending on project size and duration, payments may be structured as:',
          },
          {
            type: 'list',
            items: [
              'Initial deposit.',
              'Milestone-based instalments.',
              'Final payment upon completion.',
            ],
          },
          {
            type: 'paragraph',
            text: 'The applicable schedule will be agreed upon before commencement.',
          },
        ],
      },
      {
        heading: '3. Accepted Payment Methods',
        blocks: [
          {
            type: 'paragraph',
            text: 'Omeu HQ will communicate available payment methods during the onboarding and invoicing process.',
          },
          {
            type: 'paragraph',
            text: 'Accepted payment methods may include bank transfers and approved digital payment platforms.',
          },
        ],
      },
      {
        heading: '4. Currency',
        blocks: [
          {
            type: 'paragraph',
            text: 'Payments may be accepted in supported currencies.',
          },
          {
            type: 'paragraph',
            text: 'Where an alternative currency is used, the applicable conversion rate will be communicated before payment.',
          },
        ],
      },
      {
        heading: '5. Late Payments',
        blocks: [
          {
            type: 'paragraph',
            text: 'Payments not received by the agreed deadline may result in:',
          },
          {
            type: 'list',
            items: [
              'Temporary suspension of work.',
              'Delayed project delivery.',
              'Rescheduling of project milestones.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Any applicable late-payment charges must be specified in the project agreement.',
          },
        ],
      },
      {
        heading: '6. Additional Work',
        blocks: [
          {
            type: 'paragraph',
            text: 'Requests outside the agreed project scope may attract additional fees.',
          },
          {
            type: 'paragraph',
            text: 'Additional work will require written approval and an agreed cost before commencement.',
          },
        ],
      },
      {
        heading: '7. Invoices and Receipts',
        blocks: [
          {
            type: 'paragraph',
            text: 'Clients will receive invoices outlining the relevant service, applicable fees, payment schedule and due dates.',
          },
          {
            type: 'paragraph',
            text: 'Payment confirmations or receipts will be provided where applicable.',
          },
        ],
      },
      {
        heading: '8. Contact',
        blocks: [
          { type: 'paragraph', text: 'For payment-related inquiries:' },
          {
            type: 'contact',
            lines: [
              { label: 'Email:', value: OMEU_CONTACT_EMAIL, href: `mailto:${OMEU_CONTACT_EMAIL}` },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'refund-policy',
    slug: 'refund-policy',
    hash: '#/legal/refund-policy',
    navLabel: 'Refund Policy',
    title: 'Refund & Cancellation Policy',
    lastUpdated: 'December 31, 2026',
    intro: [
      'At Omeu HQ, we aim to maintain transparent and fair working relationships with our clients.',
      'This policy outlines the conditions governing cancellations, refunds and project termination.',
    ],
    sections: [
      {
        heading: '1. Project Deposits',
        blocks: [
          {
            type: 'paragraph',
            text: 'Deposits secure project availability and may cover initial administrative, planning and preparation activities.',
          },
          {
            type: 'paragraph',
            text: 'The refundability of a deposit will depend on the applicable project agreement and work already undertaken.',
          },
        ],
      },
      {
        heading: '2. Client-Initiated Cancellations',
        blocks: [
          {
            type: 'paragraph',
            text: 'Clients wishing to cancel an engagement must submit a written cancellation request.',
          },
          { type: 'paragraph', text: 'Any refund due will be assessed based on:' },
          {
            type: 'list',
            items: [
              'Work already completed.',
              'Resources already committed.',
              'Expenses incurred.',
              'Contractual cancellation terms.',
            ],
          },
        ],
      },
      {
        heading: '3. Work Already Delivered',
        blocks: [
          {
            type: 'paragraph',
            text: 'Fees relating to completed and accepted deliverables are generally non-refundable, subject to applicable consumer protection laws and contractual obligations.',
          },
        ],
      },
      {
        heading: '4. Project Delays',
        blocks: [
          {
            type: 'paragraph',
            text: 'Where a client delays feedback, approvals or required materials, project timelines may be adjusted.',
          },
          {
            type: 'paragraph',
            text: 'Extended delays may require rescheduling or formal review of the engagement.',
          },
        ],
      },
      {
        heading: '5. Omeu HQ-Initiated Termination',
        blocks: [
          {
            type: 'paragraph',
            text: 'Omeu HQ reserves the right to terminate an engagement where:',
          },
          {
            type: 'list',
            items: [
              'Contractual obligations are repeatedly breached.',
              'Payments remain outstanding.',
              'The client engages in unlawful or abusive conduct.',
              'Required cooperation is consistently unavailable.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Where termination occurs, outstanding payments and any applicable refunds will be assessed according to the project agreement and applicable law.',
          },
        ],
      },
      {
        heading: '6. Refund Requests',
        blocks: [
          { type: 'paragraph', text: 'Refund requests must be submitted in writing to:' },
          {
            type: 'contact',
            lines: [
              { label: 'Email:', value: OMEU_CONTACT_EMAIL, href: `mailto:${OMEU_CONTACT_EMAIL}` },
            ],
          },
          {
            type: 'paragraph',
            text: 'Requests will be reviewed individually, taking into account the relevant agreement and applicable legal requirements.',
          },
        ],
      },
      {
        heading: '7. Legal Rights',
        blocks: [
          {
            type: 'paragraph',
            text: 'Nothing in this policy limits any statutory rights available to clients under applicable consumer protection laws.',
          },
        ],
      },
      {
        heading: '8. Contact',
        blocks: [
          { type: 'paragraph', text: 'For cancellation or refund inquiries:' },
          {
            type: 'contact',
            lines: [
              { label: 'Email:', value: OMEU_CONTACT_EMAIL, href: `mailto:${OMEU_CONTACT_EMAIL}` },
            ],
          },
        ],
      },
    ],
  },
]
