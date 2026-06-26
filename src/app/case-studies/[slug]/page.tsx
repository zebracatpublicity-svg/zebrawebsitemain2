import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, BarChart3, MapPin, Briefcase, ArrowUpRight } from 'lucide-react'

interface Props {
  params: { slug: string }
}

interface CaseStudyDetail {
  title: string
  client: string
  city: string
  industry: string
  mediums: string[]
  results: Record<string, string>
  summary: string
  challenge: string
  strategy: string
  execution: string
  impact: string
}

const caseStudiesDetails: Record<string, CaseStudyDetail> = {
  'retail-digital-signage-ratlam': {
    title: 'Retail Chain Drives 300+ Site Visits via Digital Signage',
    client: 'Shubham Sharma, Real Estate Developer',
    city: 'Ratlam',
    industry: 'Real Estate',
    mediums: ['Digital Signage'],
    results: { reach: '5 Lakh+', leads: '300+', cpl: '₹280' },
    summary: 'Strategic LED screen placements across Ratlam drove 300+ site visits for a residential project launch in a single week.',
    challenge: 'A leading real estate developer launching a new residential project in Ratlam, MP, needed to build rapid local awareness and drive physical site visits. The local market was saturated with print ads, and digital banners were not grabbing enough attention from target homebuyers.',
    strategy: 'Zebracat proposed a high-visibility Digital Signage (DOOH) campaign using premium LED screens at key high-footfall junctions across Ratlam. By leveraging digital screens, we could rotate vibrant creatives during peak traffic hours to maximize impressions.',
    execution: 'We selected 8 premium digital screens across major commercial areas including Station Road, Do Batti, and Chandni Chowk. Creatives highlighted the project\'s modern amenities, starting price, and an easy-to-read contact number. We ran 10-second slots repeated 300+ times per day per screen, focusing heavily during evening commute hours (5:00 PM to 9:00 PM).',
    impact: 'The 7-day campaign delivered exceptional results, generating over 5 Lakh+ estimated impressions. More importantly, it directly led to 300+ verified site visits and high-intent walk-ins within the launch week, achieving a remarkably low cost-per-lead (CPL) of just ₹280.'
  },
  'edtech-newspaper-12-cities': {
    title: 'EdTech Brand Goes Live in 12 Cities in 48 Hours',
    client: 'Amit Desai, EdTech Startup',
    city: 'Mumbai',
    industry: 'Education',
    mediums: ['Newspaper Advertising'],
    results: { reach: '45 Lakh+', signups: '1,200+', roi: '4.2×' },
    summary: 'Zebracat\'s same-day newspaper booking engine launched pan-India ads for an EdTech brand within 48 hours of brief receipt.',
    challenge: 'An EdTech startup wanted to announce a major online coding scholarship program for school children. They needed to launch display ads across 12 tier-1 and tier-2 cities simultaneously to align with the start of the summer vacation. Standard booking timelines with print agencies required 5 to 7 days, which would miss the launch window.',
    strategy: 'Zebracat utilized its unified print media booking network and direct publisher relationships to fast-track the campaign release. We created a high-impact quarter-page layout optimized for print clarity.',
    execution: 'We secured display slots in leading national and regional daily newspapers across 12 target cities (including Mumbai, Delhi NCR, Bangalore, Pune, Ahmedabad, and Jaipur). By leveraging our automated workflows, we completed design verification, budget approval, and publisher release orders within a record-breaking 24 hours, going live in print within 48 hours.',
    impact: 'The campaign reached an estimated 45 Lakh+ readers across India. Within 48 hours of the newspapers hitting doorsteps, the platform received 1,200+ qualified program signups, delivering an overall ROI of 4.2x on media spend.'
  },
  'healthcare-transit-chandigarh': {
    title: 'Healthcare Group Achieves City-Wide Recall via Transit Media',
    client: 'Ramesh Garg, Healthcare Group',
    city: 'Chandigarh',
    industry: 'Healthcare',
    mediums: ['Transit Media'],
    results: { reach: '18 Lakh/week', routesCovered: '50+', brandRecall: '+42%' },
    summary: 'Bus branding across 50+ Chandigarh routes gave a healthcare network city-wide visibility at a fraction of TV costs.',
    challenge: 'A prominent multi-specialty healthcare group wanted to promote their new cardiology department and emergency services. They needed high visual frequency and city-wide coverage across the tri-city area (Chandigarh, Panchkula, and Mohali) but had a limited budget that could not sustain TV or large-scale billboard campaigns.',
    strategy: 'We recommended transit media branding. Busses traverse the entire city and commuter corridors daily, acting as moving billboards that capture attention from motorists, pedestrians, and passengers alike.',
    execution: 'Zebracat wrapped 50+ state transport busses with high-visibility branding highlighting the hospital\'s emergency helpline number and specialist availability. Busses were selected to cover major commuter lines. The creative was simplified with a clean, trust-evoking blue and white layout with large text for readability from a distance.',
    impact: 'The transit campaign generated a weekly reach of over 18 Lakh+ commuters. Post-campaign surveys showed a +42% increase in top-of-mind brand recall for the healthcare group in the Chandigarh tri-city area, proving transit media to be an extremely cost-effective choice.'
  },
  'fmcg-radio-campaign': {
    title: 'FMCG Brand Cuts CPL by 35% with AI-Optimised Radio Slots',
    client: 'Ashish Shrimar, FMCG Company',
    city: 'Delhi',
    industry: 'FMCG',
    mediums: ['Radio Advertising'],
    results: { stations: '8', duration: '4 weeks', cplReduction: '35%' },
    summary: 'AI-driven radio station and slot selection reduced CPL by 35% for an FMCG product launch across Delhi NCR.',
    challenge: 'A popular FMCG brand launched a new healthy snack range in the competitive Delhi NCR region. Initial media plans drafted by traditional buyers split the budget evenly across top stations, resulting in high advertising costs and sub-optimal conversion rates.',
    strategy: 'Zebracat restructured the radio plan using demographic matching and AI-driven slot optimization. Instead of running generic slots, we aligned airtime with target audience commute patterns and specific listening preferences.',
    execution: 'We selected 8 radio stations but focused airtime around morning and evening rush hours (8:00 AM - 11:00 AM and 5:00 PM - 8:00 PM) when our target segment (working professionals and parents) were commuting. We also matched specific programs, running ads during health-themed morning segments and casual drive-time shows.',
    impact: 'Over the 4-week campaign, target audience engagement rose significantly. The hyper-targeted slot allocation reduced the effective Cost-Per-Lead (CPL) by 35% compared to the brand\'s previous campaign baselines.'
  },
  'lift-branding-d2c': {
    title: 'D2C Brand Builds Neighbourhood Presence via Lift Branding',
    client: 'Mohit Narang, D2C Brand',
    city: 'Gurgaon',
    mediums: ['Lift Branding', 'OTT Advertising'],
    industry: 'Consumer / D2C',
    results: { lifts: '800+', impressionsPerDay: '40,000+', roas: '4×' },
    summary: 'Combined lift branding in Gurgaon towers with OTT retargeting created a surround-sound effect for a D2C brand launch.',
    challenge: 'A premium D2C organic food brand wanted to build a dense customer base in specific affluent neighborhoods in Gurgaon. Standard digital-only acquisition costs were high, and traditional billboards were too broad to target specific residential societies.',
    strategy: 'We recommended a hyper-local surround-sound campaign: combining premium physical lift branding inside high-end apartment complexes with matching digital OTT video ads geo-fenced to the same coordinates.',
    execution: 'We deployed digital and static poster ads in 800+ elevator lobbies and inside lift cabins of premium high-rise societies in Gurgaon. Simultaneously, we ran matching 15-second non-skippable OTT video ads targeted specifically to users connected to Wi-Fi networks in those exact societies.',
    impact: 'By capturing users during distraction-free elevator rides and reinforcing the message on their personal screens at home, we achieved 40,000+ high-intent daily impressions. The campaign drove a substantial boost in subscription signups, yielding a 4x ROAS (Return on Ad Spend).'
  },
  'retail-lift-branding-gurgaon': {
    title: 'Retail Chain Sees Brand Recall Jump in Catchment Area',
    client: 'Ashutosh Rana, Marketing Head',
    city: 'Gurgaon',
    industry: 'Retail',
    mediums: ['Lift Branding'],
    results: { towersTargeted: '150+', residents: '60,000+', recallLift: '+55%' },
    summary: 'Precision lift branding across 150+ Gurgaon residential towers drove a 55% brand recall uplift in the target catchment.',
    challenge: 'A newly opened retail hypermarket in Gurgaon needed to drive footfall from its immediate catchment area (within a 3km radius). With a short launch window, they needed a medium that would guarantee high visibility and recall among local families.',
    strategy: 'We designed a high-frequency lift branding campaign. Lifts provide a captive audience with high repeat views (average 4+ rides per resident per day), making it ideal for neighborhood retail promotions.',
    execution: 'Zebracat placed large, high-quality display posters in the lifts of 150+ residential towers surrounding the store. The poster featured a clear discount QR code, a list of daily fresh grocery offers, and a simple map pointing to the store\'s location.',
    impact: 'The posters reached over 60,000+ local residents daily. The physical QR code scan rates were outstanding, and footfall analysis showed that lift advertising drove a +55% brand recall increase and directly contributed to the store exceeding its launch week sales targets.'
  }
}

const mediumColors: Record<string, string> = {
  'Digital Signage': '#6F4CF5',
  'Newspaper Advertising': '#3B2EE0',
  'Transit Media': '#14B8A6',
  'Radio Advertising': '#22D3EE',
  'Lift Branding': '#F97316',
  'OTT Advertising': '#10B981',
}

export async function generateStaticParams() {
  return Object.keys(caseStudiesDetails).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cs = caseStudiesDetails[params.slug]
  if (!cs) return {}
  return {
    title: `${cs.title} | Zebracat Case Study`,
    description: cs.summary,
  }
}

export default function CaseStudyPage({ params }: Props) {
  const cs = caseStudiesDetails[params.slug]
  if (!cs) notFound()

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zebracatindia.com' },
      { '@type': 'ListItem', position: 2, name: 'Case Studies', item: 'https://zebracatindia.com/case-studies' },
      { '@type': 'ListItem', position: 3, name: cs.title },
    ],
  }

  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: cs.title,
    description: cs.summary,
    author: {
      '@type': 'Organization',
      name: 'Zebracat AI Publicity',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Zebracat AI Publicity',
      logo: {
        '@type': 'ImageObject',
        url: 'https://zebracatindia.com/images/logo.svg',
      },
    },
  }

  return (
    <div className="min-h-screen bg-offwhite dark:bg-ink pt-28 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }} />

      <div className="container-wide">
        <div className="max-w-4xl mx-auto">
          {/* Back button */}
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm text-ink/50 dark:text-white/40 hover:text-violet-500 mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden /> Back to Case Studies
          </Link>

          {/* Header section */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {cs.mediums.map((m) => (
                <span
                  key={m}
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: `${mediumColors[m] || '#6F4CF5'}15`,
                    color: mediumColors[m] || '#6F4CF5',
                  }}
                >
                  {m}
                </span>
              ))}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-ink dark:text-white mb-6 leading-tight">
              {cs.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/60 dark:text-white/50 pb-6 border-b border-ink/10 dark:border-white/10">
              <div className="flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-violet-500" />
                <span><strong>Client:</strong> {cs.client}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-violet-500" />
                <span><strong>Location:</strong> {cs.city}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-violet-500" />
                <span><strong>Industry:</strong> {cs.industry}</span>
              </div>
            </div>
          </div>

          {/* Results dashboard grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
            {Object.entries(cs.results).map(([key, val]) => (
              <div
                key={key}
                className="p-5 rounded-2xl bg-white dark:bg-white/5 border border-ink/8 dark:border-white/8 text-center"
              >
                <div className="text-2xl font-mono font-bold text-violet-500 mb-1">
                  {val}
                </div>
                <div className="text-xs text-ink/50 dark:text-white/40 uppercase tracking-wider font-semibold">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </div>
              </div>
            ))}
          </div>

          {/* Main content split layout */}
          <div className="grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-8">
              {/* Challenge */}
              <section className="bg-white dark:bg-white/5 border border-ink/8 dark:border-white/8 p-6 rounded-2xl">
                <h2 className="text-xl font-bold text-ink dark:text-white mb-3">The Challenge</h2>
                <p className="text-sm text-ink/70 dark:text-white/60 leading-relaxed">{cs.challenge}</p>
              </section>

              {/* Strategy & Execution */}
              <section className="bg-white dark:bg-white/5 border border-ink/8 dark:border-white/8 p-6 rounded-2xl">
                <h2 className="text-xl font-bold text-ink dark:text-white mb-3">Strategy & Execution</h2>
                <div className="space-y-4 text-sm text-ink/70 dark:text-white/60 leading-relaxed">
                  <p>{cs.strategy}</p>
                  <p>{cs.execution}</p>
                </div>
              </section>

              {/* Results & Impact */}
              <section className="bg-white dark:bg-white/5 border border-ink/8 dark:border-white/8 p-6 rounded-2xl">
                <h2 className="text-xl font-bold text-ink dark:text-white mb-3">The Impact</h2>
                <p className="text-sm text-ink/70 dark:text-white/60 leading-relaxed">{cs.impact}</p>
              </section>
            </div>

            {/* Sidebar CTA */}
            <div>
              <div className="sticky top-28 p-8 rounded-3xl bg-gradient-violet text-white text-center shadow-violet">
                <h3 className="font-bold text-xl mb-2">Want Similar Results?</h3>
                <p className="text-white/70 mb-6 text-sm">
                  Let Zebracat plan your next target campaign using AI planning and premium slot placement.
                </p>
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center w-full gap-2 px-6 py-3.5 rounded-full bg-white text-violet-600 font-semibold hover:bg-white/90 transition-colors shadow-sm"
                >
                  Start Booking <ArrowUpRight className="w-4 h-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
