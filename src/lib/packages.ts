// Single source of truth for the Apex lineup. Cards, comparison table, CTA ladder, footer,
// booking page and the Service/Offer structured data all read from here.

export type PackageSlug = 'strategy' | 'momentum' | 'advantage';

export type ApexPackage = {
  slug: PackageSlug;
  name: string;
  price: number;
  tagline: string;
  bestFor?: string;
  summary?: string;
  inheritsFrom?: string;
  features: string[];
  note?: string;
  promise: string;
  cta: string;
  featured?: boolean;
};

export const formatPrice = (price: number) => `$${price.toLocaleString('en-CA')}`;

export const UPGRADE_CREDIT = 'Start with Strategy. If you upgrade within 30 days, your $249 is credited in full.';

export const packages: ApexPackage[] = [
  {
    slug: 'strategy',
    name: 'Apex Strategy',
    price: 249,
    tagline: '“Tell me what to do.”',
    summary:
      'A 2-hour session that turns your profile into a written, step-by-step plan for the rest of high school and beyond, tailored to where you are now.',
    features: [
      'Pre-session intake questionnaire',
      '2-hour 1-on-1 strategy session',
      'Full profile review: academics, extracurriculars, strengths and gaps',
      'University and program targeting (reach / match / safe list)',
      'Written Apex Roadmap, delivered within 3 business days: habits to fix first, the goal to build around, exactly how to land research, an internship, or a passion project, and what your week should look like',
      'Scholarship shortlist matched to the profile',
      'Full access to the Apex resource library (templates, timelines, scholarship database)',
    ],
    promise: 'Know exactly where you stand and what to do next.',
    cta: 'Get My Roadmap',
  },
  {
    slug: 'momentum',
    name: 'Apex Momentum',
    price: 1199,
    tagline: '“Keep me on track while I do it.”',
    bestFor: 'Grades 9–11 building their profile',
    inheritsFrom: 'Apex Strategy, plus 1.5–3 months of coaching',
    features: [
      'Dedicated, personalized coaching for your roadmap',
      'Milestone tracking against the roadmap',
      '24/7 message support',
      'Ongoing community support in Discord',
      'Accountability support with daily check-ins and schedule building',
      'Brainstorming support for scholarship and university application questions',
      'Networking guidance: learn how to reach out to university students, researchers, and industry professionals',
      'Passion project guidance: scoping, planning, progress check-ins',
      'Updated roadmap at the end of the program with the next-phase plan',
    ],
    promise: 'A plan only works if you follow it. We make sure you do.',
    cta: 'Start Momentum',
  },
  {
    slug: 'advantage',
    name: 'Apex Advantage',
    price: 2999,
    tagline: '“Help me actually do it.”',
    bestFor: 'Grades 11–12 heading into applications',
    inheritsFrom: 'Apex Momentum over an extended 3–6 month coaching term, plus',
    features: [
      'Ongoing coaching and accountability to put your roadmap into action and build your profile throughout the extended term',
      'Application question brainstorming: work with your mentor to shape a strong, personal response to each application question',
      'Essay and supplementary application editing: get multiple rounds of feedback and edits to strengthen your writing while keeping it your own',
      'Scholarship application guidance: get support with scholarship essays and a strategy for choosing and approaching references',
      'Mock interview practice: practice answering questions clearly and confidently, with feedback to help you improve',
      'Ongoing community support in Discord',
    ],
    note: 'Starting in Grades 9–11? Your coaching focuses on building your profile first. Application editing and scholarship application support are saved for Grade 12, when application season opens.',
    promise: 'Don’t just know what to do. Get support actually doing it.',
    cta: 'Get Apex Advantage',
    featured: true,
  },
];

export const packageBySlug = (slug: string | null | undefined) => packages.find((pkg) => pkg.slug === slug);
