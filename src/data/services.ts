import type { SEOServiceItem } from '../types/index.ts';

export const SEO_SERVICES: SEOServiceItem[] = [
  {
    id: 'technical-seo',
    code: 'A',
    slug: 'technical-seo',
    title: 'Technical SEO',
    shortDescription:
      'Crawlability, indexation control, Core Web Vitals, site architecture, canonicals, and structured data foundations.',
    introduction:
      'Technical SEO ensures search engines and AI crawlers can efficiently discover, render, index, and understand every strategic page on your website without crawl waste or structural friction.',
    problemsAddressed: [
      'Important service or clinic pages failing to index cleanly',
      'Duplicate URLs, broken redirects, and canonical conflicts diluting relevance',
      'Slow page speed, layout shift, and poor mobile usability',
      'Missing or invalid Schema.org structured data'
    ],
    optimizationProcess: [
      'Full site crawl and log/indexation diagnostics via Search Console',
      'URL structure, canonicalization, and XML sitemap optimization',
      'Core Web Vitals and rendering performance review',
      'Schema markup implementation and validation'
    ],
    deliverables: [
      'Technical SEO Audit & Prioritized Action Roadmap',
      'Indexation, Robots.txt & Sitemap Remediation Specs',
      'JSON-LD Structured Data Blueprint',
      'Core Web Vitals & Mobile Usability Recommendations'
    ],
    strategicBenefits: [
      'Cleaner indexation of revenue-generating and consultation pages',
      'Stronger technical foundation for both Google Search and AI crawlers',
      'Reduced crawl budget waste on large or multi-location websites'
    ],
    faqs: [
      {
        question: 'How long does a technical SEO implementation take?',
        answer:
          'Audits are typically completed within 1–2 weeks, with implementation phased according to your development resources and site complexity.'
      },
      {
        question: 'Do you coordinate directly with web developers?',
        answer:
          'Yes. Every technical recommendation is delivered with clear developer-ready specifications and post-deployment verification.'
      }
    ]
  },
  {
    id: 'on-page-seo',
    code: 'B',
    slug: 'on-page-seo',
    title: 'On-Page SEO',
    shortDescription:
      'Search-intent alignment, heading hierarchy, metadata crafting, semantic topical depth, and internal linking.',
    introduction:
      'On-Page SEO aligns every landing page with how prospective customers search—improving topical clarity, user engagement, and organic click-through relevance.',
    problemsAddressed: [
      'Service pages targeting broad or mismatched keywords',
      'Weak title tags, meta descriptions, and fragmented H1–H3 structure',
      'Orphaned pages lacking strategic internal links',
      'Thin copy that fails to address customer questions'
    ],
    optimizationProcess: [
      'Page-by-page keyword and search intent mapping',
      'Metadata, heading hierarchy, and semantic copy refinement',
      'Contextual internal linking across service hubs and sub-pages',
      'Image alt text and UX readability improvements'
    ],
    deliverables: [
      'Page-Level Keyword & Intent Matrix',
      'Optimized Title Tags, Meta Descriptions & Heading Outlines',
      'Internal Linking Architecture Plan'
    ],
    strategicBenefits: [
      'Higher topical relevance for priority commercial and local keywords',
      'Clearer user pathways from informational queries to enquiry forms',
      'Stronger semantic context for search and answer engines'
    ],
    faqs: [
      {
        question: 'Will On-Page SEO alter my brand voice?',
        answer:
          'No. Optimizations preserve your professional tone while making services clearer for both human visitors and search engines.'
      }
    ]
  },
  {
    id: 'off-page-seo',
    code: 'C',
    slug: 'off-page-seo',
    title: 'Off-Page SEO',
    shortDescription:
      'Ethical authority building, digital citations, brand mentions, and industry-relevant link acquisition.',
    introduction:
      'Off-Page SEO strengthens domain credibility and brand authority across external publications, directories, and industry ecosystems using sustainable, white-hat practices.',
    problemsAddressed: [
      'Low domain authority compared to established local or national competitors',
      'Inconsistent business citations and brand mentions across directories',
      'Over-reliance on low-quality or outdated backlink profiles'
    ],
    optimizationProcess: [
      'Backlink profile and competitor authority gap audit',
      'Toxic/spam link assessment where required',
      'Relevant editorial outreach, PR mentions, and authoritative directory citations'
    ],
    deliverables: [
      'Competitor Authority & Backlink Gap Report',
      'Citation Consistency & Directory Plan',
      'Monthly Ethical Link & Brand Mention Tracking'
    ],
    strategicBenefits: [
      'Sustainable authority growth without risky link schemes',
      'Improved brand trust signals across search engines and AI models'
    ],
    faqs: [
      {
        question: 'Do you use automated link building or PBNs?',
        answer:
          'Never. All off-page work focuses exclusively on legitimate editorial relevance, business citations, and credible brand visibility.'
      }
    ]
  },
  {
    id: 'local-seo',
    code: 'D',
    slug: 'local-seo',
    title: 'Local SEO',
    shortDescription:
      'City, borough, and service-area organic visibility for clinics, trades, and multi-location businesses.',
    introduction:
      'Local SEO helps regional businesses and multi-location practices appear prominently when nearby customers search for high-intent local services.',
    problemsAddressed: [
      'Low visibility in city, postcode, and "near me" local searches',
      'Competing location pages cannibalizing each other',
      'Inconsistent Name, Address, and Phone (NAP) details across the web'
    ],
    optimizationProcess: [
      'Local market and service-area keyword research',
      'Location landing page architecture and LocalBusiness schema',
      'NAP citation cleanup and local authority building'
    ],
    deliverables: [
      'Local Keyword & Service-Area Map',
      'Location Page Optimization Templates',
      'Local Citation Audit & Remediation Log'
    ],
    strategicBenefits: [
      'Stronger discovery among ready-to-book local customers',
      'Consistent geographic signals across UK, Indian, and international markets'
    ],
    faqs: [
      {
        question: 'Can you support businesses serving multiple boroughs or cities?',
        answer:
          'Yes. Having worked extensively on London and UK multi-area service websites, I design clean location architectures that avoid duplicate content.'
      }
    ]
  },
  {
    id: 'gbp-optimization',
    code: 'E',
    slug: 'google-business-profile-optimization',
    title: 'Google Business Profile Optimization',
    shortDescription:
      'Category precision, service listings, local posting cadence, and Map Pack visibility best practices.',
    introduction:
      'Your Google Business Profile is often the first interaction a local customer has with your business. Proper configuration improves accuracy, trust, and local map visibility.',
    problemsAddressed: [
      'Suboptimal primary and secondary business categories',
      'Incomplete service descriptions, attributes, and tracking parameters',
      'Inconsistent profile activity and missed local conversion cues'
    ],
    optimizationProcess: [
      'Category, attribute, and service catalog optimization',
      'Website-to-GBP landing page alignment and UTM tracking',
      'Review acquisition workflow guidance and Q&A structuring'
    ],
    deliverables: [
      'Complete GBP Audit & Optimization Checklist',
      'Category & Service Description Framework',
      'Ongoing Profile Update & Review Best Practices'
    ],
    strategicBenefits: [
      'Accurate business representation in Google Maps and Local Pack results',
      'Clearer call, direction, and website visit attribution'
    ],
    faqs: [
      {
        question: 'Do you optimize GBP for healthcare and service businesses?',
        answer:
          'Yes—especially medical clinics, dental practices, plumbing, and local service providers where Map Pack visibility drives direct enquiries.'
      }
    ]
  },
  {
    id: 'healthcare-seo',
    code: 'F',
    slug: 'healthcare-seo',
    title: 'Healthcare SEO',
    shortDescription:
      'Patient-first, trust-focused organic search strategy for medical clinics, private GPs, and specialists.',
    introduction:
      'Healthcare websites operate in high-trust medical categories where accuracy, clear clinician credentials, technical reliability, and patient-focused explanations are essential.',
    problemsAddressed: [
      'Medical consultation pages lacking clear clinical context or trust cues',
      'Unclear separation between diagnostic, symptom, and treatment pages',
      'Intense competition from healthcare directories and hospital groups'
    ],
    optimizationProcess: [
      'Clinical service taxonomy and patient-intent keyword mapping',
      'Medical entity clarity, author/clinician attribution, and MedicalClinic schema',
      'Local clinic visibility and ethical patient-journey optimization'
    ],
    deliverables: [
      'Healthcare Search & Patient Intent Architecture',
      'Clinical Page Optimization Guidelines',
      'Healthcare Schema & Local Trust Checklist'
    ],
    strategicBenefits: [
      'Higher visibility for private consultations, diagnostics, and specialist clinics',
      'Content structured around clarity, credibility, and patient usability'
    ],
    faqs: [
      {
        question: 'What healthcare niches have you worked in?',
        answer:
          'Private GP clinics, gynaecology, dermatology, cardiology, ophthalmology, sexual health screening, and general medical practices.'
      }
    ]
  },
  {
    id: 'dental-seo',
    code: 'G',
    slug: 'dental-seo',
    title: 'Dental SEO',
    shortDescription:
      'Treatment-focused and local clinic SEO for general, cosmetic, implant, orthodontic, and emergency dentists.',
    introduction:
      'Dental SEO requires balancing high-intent local clinic searches with specific high-value treatments like dental implants, orthodontics, teeth whitening, hygiene, and emergency dental care.',
    problemsAddressed: [
      'Generic treatment pages struggling against competing local practices',
      'Weak visibility for urgent or high-value restorative dental terms',
      'Disconnected local clinic and practitioner pages'
    ],
    optimizationProcess: [
      'Treatment-by-treatment keyword and local borough mapping',
      'Dentist / MedicalClinic structured data and FAQ optimization',
      'Google Business Profile and local dental directory alignment'
    ],
    deliverables: [
      'Dental Treatment Keyword Matrix',
      'Treatment Page Content & FAQ Blueprints',
      'Local Dental SEO & GBP Action Plan'
    ],
    strategicBenefits: [
      'Targeted organic reach for high-priority dental treatments',
      'Stronger local presence in competitive urban catchments like London and major metros'
    ],
    faqs: [
      {
        question: 'Have you worked on UK dental websites?',
        answer:
          'Yes—over 15 dental practice and specialist treatment websites across London and the UK are represented in my portfolio.'
      }
    ]
  },
  {
    id: 'seo-audit',
    code: 'H',
    slug: 'seo-audit',
    title: 'SEO Audit',
    shortDescription:
      'Diagnostic deep-dive into technical health, content gaps, indexation, competitors, and search opportunities.',
    introduction:
      'An actionable SEO Audit uncovers the exact technical, on-page, and strategic factors holding back organic growth—translated into a clear, prioritized execution plan.',
    problemsAddressed: [
      'Stagnant or declining organic impressions with unclear root causes',
      'Post-redesign or migration traffic drops',
      'Uncertainty on where to focus limited marketing and developer time'
    ],
    optimizationProcess: [
      'Full technical crawl, Search Console inspection, and Core Web Vitals check',
      'On-page quality, keyword cannibalization, and content gap review',
      'Competitor benchmarking and authority profile audit'
    ],
    deliverables: [
      'Comprehensive Multi-Point SEO Audit Document',
      'Prioritized 90-Day Remediation Roadmap',
      'Walkthrough Consultation Call'
    ],
    strategicBenefits: [
      'Objective clarity before committing to ongoing SEO retainers or site changes',
      'Immediate identification of high-impact technical fixes'
    ],
    faqs: [
      {
        question: 'Can I book a standalone SEO Audit before an ongoing retainer?',
        answer:
          'Yes. Many businesses begin with a thorough audit to establish a clear baseline and roadmap.'
      }
    ]
  },
  {
    id: 'keyword-research',
    code: 'I',
    slug: 'keyword-research',
    title: 'Keyword Research & SEO Strategy',
    shortDescription:
      'Commercial, local, and informational keyword intelligence mapped directly to your buyer journey.',
    introduction:
      'Effective SEO starts with understanding the exact language, questions, and comparison terms your target audience uses across different regions and decision stages.',
    problemsAddressed: [
      'Creating content that attracts irrelevant traffic rather than qualified leads',
      'Keyword cannibalization across multiple service pages',
      'Missing regional phrasing differences across India, UK, US, and Australia'
    ],
    optimizationProcess: [
      'Seed discovery, competitor gap mining, and SERP intent verification',
      'Clustering terms into primary landing pages vs. supporting guides',
      'Regional localization (UK vs. India vs. international search behavior)'
    ],
    deliverables: [
      'Structured Keyword & Topic Cluster Workbook',
      'Page-to-Keyword Mapping Architecture',
      '90-Day Content & Optimization Priority Plan'
    ],
    strategicBenefits: [
      'Focused effort on keywords aligned with real business enquiries',
      'Zero guesswork in website navigation and content planning'
    ],
    faqs: [
      {
        question: 'Do you adapt keyword research for UK vs. Indian English?',
        answer:
          'Yes. Spelling, terminology, and local modifiers are carefully tailored to each target market.'
      }
    ]
  },
  {
    id: 'seo-content-strategy',
    code: 'J',
    slug: 'seo-content-strategy',
    title: 'SEO Content Strategy',
    shortDescription:
      'Topic clusters, service-page briefs, editorial guidelines, and search-intent content architecture.',
    introduction:
      'Content SEO bridges user questions and business solutions—building topical authority through well-researched service pages, guides, and structured resources.',
    problemsAddressed: [
      'Publishing blog posts with no strategic link back to core services',
      'Thin service pages lacking clear explanations and FAQs',
      'Outdated content losing relevance to fresher competitors'
    ],
    optimizationProcess: [
      'Content inventory and performance/gap audit',
      'Hub-and-spoke topic cluster design',
      'Detailed SEO briefs for writers and subject-matter experts'
    ],
    deliverables: [
      'Topical Authority & Content Calendar',
      'Detailed Page & Article SEO Briefs',
      'Content Refresh & Consolidation Plan'
    ],
    strategicBenefits: [
      'Consistent topical depth across core business services',
      'Content designed to satisfy both human readers and search algorithms'
    ],
    faqs: [
      {
        question: 'Do you create briefs for medical or technical reviewers?',
        answer:
          'Yes. Briefs include clear structural headings, target entities, and questions so domain experts can review or write efficiently.'
      }
    ]
  },
  {
    id: 'aeo',
    code: 'K',
    slug: 'aeo-answer-engine-optimization',
    title: 'AEO — Answer Engine Optimization',
    shortDescription:
      'Structuring direct answers, FAQs, definitions, and schema so answer engines surface accurate brand information.',
    introduction:
      'Answer Engine Optimization (AEO) focuses on formatting your expertise into clear, unambiguous, verifiable answers that search features, voice assistants, and AI answer interfaces can parse reliably.',
    problemsAddressed: [
      'Burying key answers inside long, unstructured marketing paragraphs',
      'Missing FAQ, HowTo, and entity schema signals',
      'Losing visibility on zero-click and question-based searches'
    ],
    optimizationProcess: [
      'Audience question mining across customer enquiries and search queries',
      'Concise answer-first content formatting and descriptive subheadings',
      'FAQPage, Service, and Organization structured data alignment'
    ],
    deliverables: [
      'Question-Intent Research Matrix',
      'AEO Content Structuring & FAQ Blueprint',
      'Structured Data Implementation Spec'
    ],
    strategicBenefits: [
      'Clearer visibility for direct question queries',
      'Stronger factual clarity for automated search summaries'
    ],
    faqs: [
      {
        question: 'Can AEO guarantee featured snippets or AI answers?',
        answer:
          'No ethical SEO specialist guarantees specific algorithmic placements, but structured, authoritative answers significantly improve eligibility and clarity.'
      }
    ]
  },
  {
    id: 'geo',
    code: 'L',
    slug: 'geo-generative-engine-optimization',
    title: 'GEO — Generative Engine Optimization',
    shortDescription:
      'Entity consistency, semantic authority, and citation-ready clarity for generative AI search platforms.',
    introduction:
      'Generative Engine Optimization (GEO) prepares your brand, services, and subject-matter expertise to be accurately understood and represented across generative search experiences.',
    problemsAddressed: [
      'Inconsistent brand, founder, or service descriptions across the web',
      'Lack of machine-readable structured data connecting your brand entity',
      'Generic copy without verifiable context or clear topical focus'
    ],
    optimizationProcess: [
      'Entity audit across website, LinkedIn, Google Business Profile, and citations',
      'Semantic content enrichment with verifiable facts and clear scope',
      'JSON-LD graph linking Person, Organization, Service, and Article entities'
    ],
    deliverables: [
      'Brand Entity & Semantic Consistency Audit',
      'Connected JSON-LD Knowledge Graph Spec',
      'GEO Content & Authority Recommendations'
    ],
    strategicBenefits: [
      'Consistent brand representation across traditional and AI-assisted search',
      'Stronger topical clarity for specialized services'
    ],
    faqs: [
      {
        question: 'How does GEO differ from traditional SEO?',
        answer:
          'Traditional SEO focuses heavily on page rankings and keywords, while GEO reinforces entity identity, semantic context, and verifiable clarity across broader knowledge sources.'
      }
    ]
  },
  {
    id: 'ai-search-optimization',
    code: 'M',
    slug: 'ai-search-visibility-optimization',
    title: 'AI Search Visibility Optimization',
    shortDescription:
      'Integrated technical accessibility, semantic SEO, and organic traffic growth strategy for the AI search era.',
    introduction:
      'AI Search Visibility Optimization brings together technical accessibility, semantic SEO, AEO, and GEO into a unified, sustainable organic growth strategy.',
    problemsAddressed: [
      'Uncertainty around adapting existing SEO roadmaps for AI-assisted search',
      'AI crawlers blocked or hindered by rendering/structural issues',
      'Fragmented execution across technical, content, and authority channels'
    ],
    optimizationProcess: [
      'AI crawler accessibility & technical indexation check',
      'Unified organic growth roadmap combining traditional SEO, AEO, and GEO',
      'Ongoing Search Console, referral, and visibility monitoring'
    ],
    deliverables: [
      'Integrated SEO + AI Search Visibility Roadmap',
      'Technical Crawler & Structured Data Audit',
      'Quarterly Strategy & Continuous Optimization Reviews'
    ],
    strategicBenefits: [
      'Future-ready organic presence without abandoning proven SEO fundamentals',
      'Sustainable traffic and enquiry growth built on real expertise'
    ],
    faqs: [
      {
        question: 'Do I need to abandon traditional SEO for AI search optimization?',
        answer:
          'Not at all. Sound technical SEO, clear content architecture, and credible authority remain the foundation of AI search visibility.'
      }
    ]
  }
];

export const CORE_HOME_SERVICES = [
  {
    id: 'technical-seo',
    title: 'Technical SEO',
    description: 'Crawlability, indexation health, site speed, canonicals, and schema foundations.',
    link: '/services#technical-seo'
  },
  {
    id: 'on-page-seo',
    title: 'On-Page SEO',
    description: 'Search-intent alignment, heading hierarchy, metadata, and internal linking.',
    link: '/services#on-page-seo'
  },
  {
    id: 'off-page-seo',
    title: 'Off-Page SEO',
    description: 'Ethical authority building, brand citations, and industry-relevant mentions.',
    link: '/services#off-page-seo'
  },
  {
    id: 'local-seo',
    title: 'Local SEO',
    description: 'City, borough, and service-area organic visibility for regional businesses.',
    link: '/services#local-seo'
  },
  {
    id: 'gbp-optimization',
    title: 'Google Business Profile Optimization',
    description: 'Category precision, service completeness, and local map presence.',
    link: '/services#gbp-optimization'
  },
  {
    id: 'healthcare-seo',
    title: 'Healthcare SEO',
    description: 'Trust-centered search strategy for medical clinics, GPs, and specialists.',
    link: '/services#healthcare-seo'
  },
  {
    id: 'dental-seo',
    title: 'Dental SEO',
    description: 'Local and treatment-level SEO for general, cosmetic, and emergency dentists.',
    link: '/services#dental-seo'
  },
  {
    id: 'keyword-research',
    title: 'Keyword Research & SEO Strategy',
    description: 'Commercial and informational keyword mapping tailored to target markets.',
    link: '/services#keyword-research'
  },
  {
    id: 'seo-audit',
    title: 'SEO Audits',
    description: 'Comprehensive diagnostics uncovering technical, content, and authority gaps.',
    link: '/services#seo-audit'
  },
  {
    id: 'seo-content-strategy',
    title: 'Content SEO',
    description: 'Topic clusters, service-page briefs, and intent-aligned editorial structure.',
    link: '/services#seo-content-strategy'
  },
  {
    id: 'aeo',
    title: 'AEO — Answer Engine Optimization',
    description: 'Clear, structured answers and FAQ schema built for answer engines.',
    link: '/services#aeo'
  },
  {
    id: 'geo',
    title: 'GEO — Generative Engine Optimization',
    description: 'Entity consistency and citation-ready clarity for generative search.',
    link: '/services#geo'
  },
  {
    id: 'ai-search-optimization',
    title: 'AI Search Visibility Optimization',
    description: 'Unified semantic SEO and technical accessibility for AI-driven discovery.',
    link: '/services#ai-search-optimization'
  },
  {
    id: 'organic-growth',
    title: 'Organic Traffic Growth Strategy',
    description: 'Long-term multi-market roadmaps focused on sustainable enquiry growth.',
    link: '/services'
  }
];
