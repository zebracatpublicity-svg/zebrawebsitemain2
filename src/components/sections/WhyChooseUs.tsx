'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Target, BarChart3, Zap, Shield, Clock, Users, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const reasons = [
  {
    title: 'Better Audiences',
    subtitle: 'Precision targeting at scale',
    description:
      'Our AI maps your audience across every medium - from PIN codes for hyperlocal lift branding to national prime-time slots on TV. No wasted impressions.',
    features: ['Geo-targeted campaigns', 'Audience persona mapping', 'Cross-channel frequency capping'],
    color: '#6F4CF5',
    gradient: 'from-violet-500/10 to-violet-500/5',
  },
  {
    title: 'Better Analytics',
    subtitle: 'Real data, real insights',
    description:
      'Every campaign gets a live dashboard with impressions, reach, GRP, CPM and footfall correlation. Automated reports every Monday morning.',
    features: ['Real-time campaign dashboard', 'GRP & CPM tracking', 'Weekly automated reports'],
    color: '#22D3EE',
    gradient: 'from-cyan-brand/10 to-cyan-brand/5',
  },
  {
    title: 'Better Output',
    subtitle: 'Faster, smoother, smarter',
    description:
      'From booking to execution to reporting - everything moves faster at Zebracat. Our booking engine can get your ads live within 24 hours in most metros.',
    features: ['24-hour go-live in metros', 'AI creative assistance', 'Dedicated account manager'],
    color: '#10B981',
    gradient: 'from-success/10 to-success/5',
  },
]

const features = [
  { icon: Shield, text: 'Pan-India booking in one platform' },
  { icon: BarChart3, text: '360 media planning' },
  { icon: Target, text: 'Real-time campaign monitoring' },
  { icon: Users, text: 'Dedicated account management' },
  { icon: Clock, text: 'Campaign live in 24 hours' },
  { icon: Zap, text: 'AI-assisted creative and planning' },
]

function VisualAudience({ color }: { color: string }) {
  const dots = [
    { top: '12%', left: '20%', size: 'h-5 w-5', alpha: '95' },
    { top: '24%', right: '18%', size: 'h-4 w-4', alpha: '75' },
    { bottom: '20%', left: '16%', size: 'h-3.5 w-3.5', alpha: '60' },
    { bottom: '28%', right: '22%', size: 'h-6 w-6', alpha: '100' },
    { top: '50%', left: '10%', size: 'h-3 w-3', alpha: '55' },
  ]

  return (
    <div className="relative min-h-[300px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c1326] p-6">
      <div
        className="absolute -left-10 top-10 h-36 w-36 rounded-full blur-3xl"
        style={{ backgroundColor: `${color}30` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_45%)]" aria-hidden />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-white/45">Audience Map</p>
            <p className="mt-2 max-w-xs text-sm font-medium text-white/80">
              Signal clusters ranked by conversion likelihood
            </p>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/65">
            Live targeting
          </div>
        </div>

        <div className="relative mt-6 flex flex-1 items-center justify-center">
          <div className="absolute h-48 w-48 rounded-full border border-white/10" />
          <div className="absolute h-36 w-36 rounded-full border border-white/10" />
          <div className="absolute h-24 w-24 rounded-full border border-white/10" />
          <div className="absolute h-2.5 w-2.5 rounded-full bg-white" />
          {dots.map((dot, index) => (
            <div
              key={index}
              className={`absolute ${dot.size} rounded-full border border-white/20 bg-white/${dot.alpha}`}
              style={{
                top: dot.top,
                right: dot.right,
                bottom: dot.bottom,
                left: dot.left,
                boxShadow: `0 0 30px ${color}55`,
              }}
            />
          ))}
          <div
            className="absolute h-28 w-28 rounded-full border-2 border-dashed"
            style={{ borderColor: `${color}88` }}
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            ['Tier 1', '92%'],
            ['Metro', '88%'],
            ['Regional', '76%'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <div className="text-[10px] uppercase tracking-[0.24em] text-white/40">{label}</div>
              <div className="mt-2 text-lg font-semibold text-white">{value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function VisualAnalytics({ color }: { color: string }) {
  return (
    <div className="relative min-h-[300px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#071522]">
      <Image
        src="/images/why-analytics-visual.png"
        alt="Analytics dashboard illustration for campaign performance insights"
        fill
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, rgba(7,21,34,0.08) 0%, rgba(7,21,34,0.3) 38%, rgba(7,21,34,0.72) 100%)',
        }}
        aria-hidden
      />
      <div
        className="absolute right-0 top-0 h-40 w-40 translate-x-10 -translate-y-8 rounded-full blur-3xl"
        style={{ backgroundColor: `${color}26` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_32%)]" aria-hidden />
      <div className="relative flex min-h-[300px] flex-col justify-between p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-white/45">Campaign Console</p>
            <p className="mt-2 max-w-xs text-sm font-medium text-white/80">
              Performance signals across spend, reach and response
            </p>
          </div>
          <div className="rounded-full border border-white/10 bg-emerald-400/10 px-3 py-1 text-[11px] text-emerald-300">
            +18.4%
          </div>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="max-w-[13rem] rounded-[1.5rem] border border-white/10 bg-[#071522]/65 px-4 py-3 backdrop-blur-sm">
            <div className="text-[10px] uppercase tracking-[0.24em] text-white/40">Reach</div>
            <div className="mt-2 text-2xl font-semibold text-white">4.28Cr</div>
          </div>
          <div className="flex-1 rounded-[1.5rem] border border-white/10 bg-[#071522]/55 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between text-sm text-white/80">
              <span>Weekly pulse report</span>
              <span className="text-white/45">Mon 8:00 AM</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-white/10">
              <div className="h-2 rounded-full" style={{ width: '76%', backgroundColor: color }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function VisualOutput({ color }: { color: string }) {
  return (
    <div className="relative min-h-[300px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c1620] p-6">
      <div
        className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ backgroundColor: `${color}28` }}
        aria-hidden
      />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-white/45">Launch Flow</p>
            <p className="mt-2 max-w-xs text-sm font-medium text-white/80">
              From brief to booking with less friction and faster approvals
            </p>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/65">
            24h launch
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            ['Brief', 'Audience and budget locked'],
            ['Build', 'Creative and placements aligned'],
            ['Go Live', 'Inventory booked and scheduled'],
          ].map(([step, text], index) => (
            <div key={step} className="relative rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
              <div
                className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-semibold text-white"
                style={{ backgroundColor: `${color}${index === 2 ? 'ff' : index === 1 ? 'cc' : '99'}` }}
              >
                0{index + 1}
              </div>
              <div className="text-lg font-semibold text-white">{step}</div>
              <div className="mt-2 text-sm leading-6 text-white/55">{text}</div>
              {index < 2 && (
                <div className="absolute -right-3 top-8 hidden h-px w-6 bg-white/20 sm:block" aria-hidden />
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-[0.24em] text-white/40">Execution speed</div>
              <div className="mt-2 text-3xl font-semibold text-white">3.4x faster</div>
            </div>
            <div className="flex items-end gap-2">
              {[30, 48, 64, 90].map((height, index) => (
                <div
                  key={index}
                  className="w-4 rounded-t-full"
                  style={{
                    height,
                    background: index === 3 ? color : 'rgba(255,255,255,0.16)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ReasonVisual({ index, color }: { index: number; color: string }) {
  if (index === 0) return <VisualAudience color={color} />
  if (index === 1) return <VisualAnalytics color={color} />
  return <VisualOutput color={color} />
}

export function WhyChooseUs() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="section-padding bg-white dark:bg-ink/80" id="why-us" aria-labelledby="why-heading">
      <div className="container-wide">
        <div ref={ref} className="mx-auto mb-20 max-w-2xl text-center">
          <motion.span
            className="section-chip mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Why Zebracat
          </motion.span>
          <motion.h2
            id="why-heading"
            className="display-md mb-4 text-ink dark:text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Three Things We Do{' '}
            <span className="font-serif italic gradient-text">Differently</span>
          </motion.h2>
          <motion.p
            className="body-lg text-ink/60 dark:text-white/50"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            We combine a physical pan-India media network with AI-powered planning tools that no
            traditional agency can match.
          </motion.p>
        </div>

        <div className="mb-24 space-y-8">
          {reasons.map((reason, i) => {
            const { ref: cardRef, inView: cardInView } = useInView({ threshold: 0.2, triggerOnce: true })
            const isEven = i % 2 === 0

            return (
              <motion.div
                key={reason.title}
                ref={cardRef}
                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                animate={cardInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 }}
                className={`flex flex-col items-center gap-8 lg:gap-16 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
              >
                <div className="flex-1">
                  <div
                    className={`relative overflow-hidden rounded-3xl border border-ink/8 bg-gradient-to-br p-4 shadow-[0_24px_80px_rgba(11,18,32,0.08)] dark:border-white/8 md:p-5 ${reason.gradient}`}
                  >
                    <ReasonVisual index={i} color={reason.color} />
                  </div>
                </div>

                <div className="flex-1">
                  <span className="label-sm mb-3 block text-violet-500">{reason.subtitle}</span>
                  <h3 className="display-md mb-4 text-ink dark:text-white">{reason.title}</h3>
                  <p className="body-lg mb-6 text-ink/60 dark:text-white/50">{reason.description}</p>
                  <ul className="space-y-3">
                    {reason.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm font-medium text-ink/70 dark:text-white/60">
                        <div
                          className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
                          style={{ backgroundColor: `${reason.color}20` }}
                        >
                          <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: reason.color }} aria-hidden />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/about"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-violet-500 transition-all hover:gap-3"
                  >
                    Learn more <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="rounded-3xl border border-violet-500/15 bg-gradient-to-br from-violet-500/5 to-cyan-brand/5 p-10">
          <h3 className="mb-8 text-center text-xl font-bold text-ink dark:text-white">
            Everything you need to run{' '}
            <span className="gradient-text font-serif italic">great campaigns</span>
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm dark:bg-white/5">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-violet-500/10">
                  <Icon className="h-4 w-4 text-violet-500" aria-hidden />
                </div>
                <span className="text-sm font-medium text-ink dark:text-white">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
