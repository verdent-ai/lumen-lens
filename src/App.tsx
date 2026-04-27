import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Aperture,
  CalendarDays,
  Camera,
  Check,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  CreditCard,
  Image,
  LayoutDashboard,
  Mail,
  Menu,
  MousePointer2,
  Play,
  Sparkles,
  Users,
  Wand2,
  X,
} from 'lucide-react'
import './index.css'

type PackageKey = 'portrait' | 'wedding' | 'brand'

const portfolio = [
  {
    title: 'Editorial bridal at dawn',
    category: 'Wedding',
    layout: 'lg:col-span-7 lg:row-span-2 min-h-[620px]',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1800&q=95',
    focal: 'object-[50%_44%]',
    stat: '42 inquiries',
  },
  {
    title: 'Founder portraits in concrete light',
    category: 'Brand',
    layout: 'lg:col-span-3 min-h-[300px]',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=88',
    focal: 'object-[48%_30%]',
    stat: '18 bookings',
  },
  {
    title: 'Quiet family archive',
    category: 'Lifestyle',
    layout: 'lg:col-span-2 min-h-[300px]',
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=88',
    focal: 'object-[45%_45%]',
    stat: '96% close rate',
  },
  {
    title: 'Monochrome musician session',
    category: 'Portrait',
    layout: 'lg:col-span-2 min-h-[300px]',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=88',
    focal: 'object-[50%_34%]',
    stat: '12 proofs sold',
  },
  {
    title: 'Ceremony under glass',
    category: 'Wedding',
    layout: 'lg:col-span-3 min-h-[300px]',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=88',
    focal: 'object-[50%_48%]',
    stat: '$8.4k pipeline',
  },
]

const packageBase: Record<PackageKey, number> = {
  portrait: 480,
  wedding: 3200,
  brand: 1450,
}

const packageCopy: Record<PackageKey, string> = {
  portrait: 'Portrait session',
  wedding: 'Wedding collection',
  brand: 'Brand campaign',
}

const bookingSlots = ['09:30', '11:00', '14:30', '16:00']

const inquiries = [
  ['Maya Chen', 'Wedding / Sep 14', '$4,850', 'Deposit paid'],
  ['Atelier North', 'Brand launch', '$2,100', 'Contract sent'],
  ['Jon Bell', 'Portrait', '$620', 'Quote viewed'],
]

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7 },
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = ['Portfolio', 'Bookings', 'Quote', 'Studio OS']

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 py-4 md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/12 bg-[#11100d]/70 px-4 py-3 text-[#f8efd9] shadow-[0_24px_90px_rgba(0,0,0,0.32)] backdrop-blur-2xl md:px-6">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#d6b16f] text-[#16130f] shadow-[0_0_36px_rgba(214,177,111,0.42)]">
            <Aperture size={20} />
          </span>
          <span className="font-display text-xl tracking-[-0.04em]">Lumen&Lens</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-[#d9cfb8] md:flex">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="transition hover:text-white">
              {link}
            </a>
          ))}
        </nav>
        <a href="#bookings" className="hidden rounded-full bg-[#f3dfb6] px-5 py-2.5 text-sm font-semibold text-[#16130f] transition hover:bg-white md:inline-flex">
          Book demo
        </a>
        <button className="md:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
          <Menu />
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 bg-[#11100d] p-5 text-[#f8efd9] md:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display text-2xl">Lumen&Lens</span>
            <button aria-label="Close menu" onClick={() => setOpen(false)}>
              <X />
            </button>
          </div>
          <div className="mt-12 grid gap-6 text-3xl font-light">
            {links.map((link) => (
              <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} onClick={() => setOpen(false)}>
                {link}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-[#11100d] px-4 pt-32 text-[#f8efd9] md:px-8 lg:pt-36">
      <div className="grain absolute inset-0 opacity-70" />
      <div className="absolute left-1/2 top-[-20rem] h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-[#b27d44]/20 blur-3xl" />
      <div className="absolute bottom-[-16rem] right-[-8rem] h-[36rem] w-[36rem] rounded-full bg-[#e1c17e]/12 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="relative z-10">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#d6b16f]/30 bg-white/[0.04] px-4 py-2 text-sm text-[#d9cfb8] backdrop-blur">
            <Sparkles size={16} className="text-[#d6b16f]" />
            Portfolio, booking, quotes, deposits — one studio-grade SaaS
          </div>
          <h1 className="max-w-5xl font-display text-[clamp(4rem,10vw,10.5rem)] leading-[0.82] tracking-[-0.09em]">
            Turn light into booked work.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#d8cdb8] md:text-xl">
            A cinematic operating system for independent photographers: immersive galleries, client-ready scheduling, instant quote logic, deposits, and a calm dashboard that makes every inquiry feel premium.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#portfolio" className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#f3dfb6] px-7 py-4 font-semibold text-[#16130f] transition hover:bg-white">
              Explore live case
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </a>
            <a href="#studio-os" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 px-7 py-4 font-semibold text-[#f8efd9] transition hover:border-[#d6b16f]/60 hover:bg-white/[0.04]">
              <Play size={18} />
              Watch flow
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }} className="relative z-10 min-h-[620px]">
          <div className="absolute left-2 top-16 h-[480px] w-[68%] rotate-[-5deg] overflow-hidden rounded-[2.4rem] border border-white/15 bg-gradient-to-br from-[#d6b16f] via-[#3c3428] to-black shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1800&q=95"
              alt="Editorial wedding photography gallery preview"
              className="h-full w-full object-cover object-[50%_44%] saturate-[0.86] transition duration-1000 hover:scale-105"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_32%_25%,rgba(255,255,255,0.34),transparent_18%),linear-gradient(130deg,rgba(0,0,0,0.04)_0_42%,rgba(0,0,0,0.66)_68%_100%),linear-gradient(to_top,rgba(0,0,0,0.7),transparent_55%)]" />
            <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-white/14 bg-black/28 p-5 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.35em] text-[#e4c98c]">Featured gallery</p>
              <h3 className="mt-2 font-display text-3xl tracking-[-0.05em]">North Sea Elopement</h3>
            </div>
          </div>
          <div className="absolute right-0 top-0 w-[58%] rounded-[2rem] border border-white/12 bg-[#1b1914]/90 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-[#a99f88]">Today</p>
                <p className="mt-1 font-display text-2xl">4 shoots</p>
              </div>
              <CalendarDays className="text-[#d6b16f]" />
            </div>
            <div className="mt-6 grid gap-3">
              {['Editorial portrait', 'Brand briefing', 'Quote review'].map((item, index) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/[0.055] p-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#d6b16f]/15 text-sm text-[#f3dfb6]">{index + 1}</span>
                  <span className="text-sm text-[#e9deca]">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-8 right-8 w-[70%] rounded-[2rem] border border-[#d6b16f]/20 bg-[#efe1c4] p-5 text-[#16130f] shadow-[0_40px_110px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between">
              <p className="font-semibold">Instant quote</p>
              <span className="rounded-full bg-[#16130f] px-3 py-1 text-xs text-[#f3dfb6]">Sent</span>
            </div>
            <p className="mt-5 font-display text-5xl tracking-[-0.08em]">$4,850</p>
            <div className="mt-5 h-2 rounded-full bg-[#d7c5a2]">
              <div className="h-2 w-[72%] rounded-full bg-[#16130f]" />
            </div>
            <p className="mt-3 text-sm text-[#5d513f]">Deposit link + contract generated in 18 seconds.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function PortfolioShowcase() {
  return (
    <section id="portfolio" className="bg-[#f5ead4] px-4 py-28 text-[#17130f] md:px-8">
      <motion.div {...fadeUp} className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Portfolio engine</p>
            <h2 className="mt-4 max-w-4xl font-display text-6xl leading-[0.92] tracking-[-0.075em] md:text-8xl">
              A gallery that behaves like a sales team.
            </h2>
          </div>
          <p className="max-w-md text-lg leading-8 text-[#6d604d]">
            Scroll-led storytelling, editorial project pages, protected client proofing, and smart CTAs that invite visitors to request an exact quote while the work is still moving them.
          </p>
        </div>
      </motion.div>
      <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2 lg:auto-rows-[300px]">
        {portfolio.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative overflow-hidden rounded-[2rem] bg-[#17130f] ${item.layout} border border-[#17130f]/10 shadow-[0_28px_80px_rgba(47,36,22,0.16)]`}
          >
            <img
              src={item.image}
              alt={`${item.title} photography portfolio`}
              loading="lazy"
              className={`h-full w-full object-cover ${item.focal} saturate-[0.82] transition duration-1000 group-hover:scale-105 group-hover:saturate-100`}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_20%,rgba(255,255,255,0.2),transparent_20%),linear-gradient(to_top,rgba(0,0,0,0.82),rgba(0,0,0,0.16)_58%,rgba(0,0,0,0.08))]" />
            <div className="absolute left-5 top-5 rounded-full bg-white/14 px-3 py-1 text-xs uppercase tracking-[0.25em] text-white backdrop-blur-xl">{item.category}</div>
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <h3 className="font-display text-3xl leading-none tracking-[-0.06em]">{item.title}</h3>
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/12 bg-white/10 p-3 text-sm backdrop-blur-xl">
                <span>{item.stat}</span>
                <ChevronRight size={16} />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function BookingSection() {
  const [slot, setSlot] = useState('14:30')

  return (
    <section id="bookings" className="relative overflow-hidden bg-[#17130f] px-4 py-28 text-[#f8efd9] md:px-8">
      <div className="absolute left-[-12rem] top-20 h-[30rem] w-[30rem] rounded-full bg-[#d6b16f]/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <motion.div {...fadeUp}>
          <p className="eyebrow text-[#d6b16f]">Booking concierge</p>
          <h2 className="mt-4 font-display text-6xl leading-[0.92] tracking-[-0.075em] md:text-8xl">
            Clients pick the date. You keep the taste.
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-8 text-[#d8cdb8]">
            Replace scattered DMs with a branded intake flow: creative brief, session type, calendar availability, location, usage rights, and automated next steps.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ['2.7x', 'faster replies'],
              ['91%', 'deposit completion'],
              ['0', 'manual quote math'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                <p className="font-display text-4xl tracking-[-0.06em]">{value}</p>
                <p className="mt-2 text-sm text-[#a99f88]">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div {...fadeUp} className="rounded-[2.5rem] border border-white/12 bg-[#211d17]/88 p-4 shadow-[0_40px_120px_rgba(0,0,0,0.34)] backdrop-blur-xl md:p-6">
          <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
            <div className="rounded-[2rem] bg-[#f5ead4] p-5 text-[#17130f]">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-3xl tracking-[-0.06em]">September</h3>
                <CalendarDays />
              </div>
              <div className="mt-6 grid grid-cols-7 gap-2 text-center text-xs text-[#8a7b64]">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day) => <span key={day}>{day}</span>)}
                {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => (
                  <button
                    key={day}
                    className={`aspect-square rounded-full text-sm transition ${[8, 14, 21].includes(day) ? 'bg-[#17130f] text-[#f5ead4]' : day === 12 ? 'bg-[#d6b16f] text-[#17130f]' : 'hover:bg-[#ead8b8]'}`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-4">
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-5">
                <p className="text-sm text-[#a99f88]">Available windows</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {bookingSlots.map((time) => (
                    <button key={time} onClick={() => setSlot(time)} className={`rounded-2xl px-3 py-4 text-sm transition ${slot === time ? 'bg-[#d6b16f] text-[#17130f]' : 'bg-white/[0.06] text-[#f8efd9] hover:bg-white/[0.1]'}`}>
                      {time}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-[2rem] bg-[#d6b16f] p-5 text-[#17130f]">
                <p className="flex items-center gap-2 text-sm font-semibold"><Clock3 size={16} /> Next step</p>
                <p className="mt-4 font-display text-3xl leading-none tracking-[-0.06em]">Creative brief auto-sent for {slot}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function QuoteCalculator() {
  const [packageKey, setPackageKey] = useState<PackageKey>('wedding')
  const [hours, setHours] = useState(6)
  const [prints, setPrints] = useState(true)
  const [rush, setRush] = useState(false)

  const total = useMemo(() => packageBase[packageKey] + hours * 180 + (prints ? 340 : 0) + (rush ? 520 : 0), [hours, packageKey, prints, rush])
  const deposit = Math.round(total * 0.3)

  return (
    <section id="quote" className="bg-[#f8f1e3] px-4 py-28 text-[#17130f] md:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <motion.div {...fadeUp}>
          <p className="eyebrow">Quote logic</p>
          <h2 className="mt-4 font-display text-6xl leading-[0.92] tracking-[-0.075em] md:text-8xl">
            Premium pricing without awkward emails.
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-8 text-[#6d604d]">
            Let visitors configure the scope, see transparent pricing, pay a deposit, and enter your dashboard as a qualified client — not another vague lead.
          </p>
        </motion.div>
        <motion.div {...fadeUp} className="rounded-[2.5rem] bg-[#17130f] p-5 text-[#f8efd9] shadow-[0_36px_110px_rgba(47,36,22,0.24)] md:p-7">
          <div className="grid gap-4 md:grid-cols-3">
            {(Object.keys(packageBase) as PackageKey[]).map((key) => (
              <button key={key} onClick={() => setPackageKey(key)} className={`rounded-3xl border p-5 text-left transition ${packageKey === key ? 'border-[#d6b16f] bg-[#d6b16f] text-[#17130f]' : 'border-white/10 bg-white/[0.04] text-[#f8efd9] hover:border-white/25'}`}>
                <Camera size={18} />
                <p className="mt-4 font-semibold">{packageCopy[key]}</p>
                <p className="mt-2 text-sm opacity-70">from {formatCurrency(packageBase[key])}</p>
              </button>
            ))}
          </div>
          <div className="mt-7 rounded-[2rem] border border-white/10 bg-white/[0.045] p-5">
            <div className="flex items-center justify-between">
              <span>Coverage hours</span>
              <strong>{hours}h</strong>
            </div>
            <input className="mt-5 w-full accent-[#d6b16f]" type="range" min="2" max="10" value={hours} onChange={(event) => setHours(Number(event.target.value))} />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <button onClick={() => setPrints(!prints)} className={`flex items-center justify-between rounded-3xl border p-5 text-left transition ${prints ? 'border-[#d6b16f] bg-[#d6b16f]/15' : 'border-white/10 bg-white/[0.04]'}`}>
              <span>Fine-art print box</span>
              {prints && <Check className="text-[#d6b16f]" />}
            </button>
            <button onClick={() => setRush(!rush)} className={`flex items-center justify-between rounded-3xl border p-5 text-left transition ${rush ? 'border-[#d6b16f] bg-[#d6b16f]/15' : 'border-white/10 bg-white/[0.04]'}`}>
              <span>7-day rush edit</span>
              {rush && <Check className="text-[#d6b16f]" />}
            </button>
          </div>
          <div className="mt-7 rounded-[2rem] bg-[#f5ead4] p-6 text-[#17130f]">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm uppercase tracking-[0.26em] text-[#8a7658]">Estimated total</p>
                <p className="mt-2 font-display text-6xl tracking-[-0.08em]">{formatCurrency(total)}</p>
                <p className="mt-2 text-[#6d604d]">30% deposit due today: {formatCurrency(deposit)}</p>
              </div>
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-[#17130f] px-6 py-4 font-semibold text-[#f8efd9] transition hover:bg-[#3a3024]">
                <CreditCard size={18} /> Pay deposit
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function StudioOS() {
  return (
    <section id="studio-os" className="bg-[#17130f] px-4 py-28 text-[#f8efd9] md:px-8">
      <motion.div {...fadeUp} className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-[#d6b16f]">Studio OS</p>
            <h2 className="mt-4 max-w-4xl font-display text-6xl leading-[0.92] tracking-[-0.075em] md:text-8xl">
              The back office looks as polished as the portfolio.
            </h2>
          </div>
          <a href="#top" className="inline-flex items-center gap-2 rounded-full border border-white/14 px-6 py-3 font-semibold text-[#f8efd9] transition hover:bg-white/[0.06]">
            Client view <ArrowRight size={17} />
          </a>
        </div>
        <div className="mt-16 grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-[2.5rem] border border-white/12 bg-[#211d17] p-5 md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-[#a99f88]">Revenue pipeline</p>
                <h3 className="mt-1 font-display text-4xl tracking-[-0.06em]">$24,780 this month</h3>
              </div>
              <div className="flex gap-2">
                {[LayoutDashboard, Mail, Wand2].map((Icon, index) => (
                  <span key={index} className="grid h-11 w-11 place-items-center rounded-full bg-white/[0.06] text-[#d6b16f]"><Icon size={18} /></span>
                ))}
              </div>
            </div>
            <div className="mt-8 grid gap-4">
              {inquiries.map(([name, shoot, value, status]) => (
                <div key={name} className="grid gap-4 rounded-3xl border border-white/10 bg-white/[0.045] p-4 md:grid-cols-[1fr_1fr_auto_auto] md:items-center">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-[#d6b16f] font-display text-xl text-[#17130f]">{name[0]}</span>
                    <span className="font-semibold">{name}</span>
                  </div>
                  <span className="text-[#d8cdb8]">{shoot}</span>
                  <span className="font-display text-2xl tracking-[-0.05em]">{value}</span>
                  <span className="rounded-full bg-[#d6b16f]/12 px-3 py-1 text-sm text-[#e8c987]">{status}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-5">
            {[
              [Image, 'Proofing', '3 galleries awaiting selections'],
              [CircleDollarSign, 'Deposits', '$7,120 captured automatically'],
              [Users, 'Clients', '68 profiles with preferences'],
            ].map(([Icon, title, copy]) => {
              const TypedIcon = Icon as typeof Image
              return (
                <div key={title as string} className="rounded-[2rem] border border-white/12 bg-white/[0.045] p-6">
                  <TypedIcon className="text-[#d6b16f]" />
                  <h3 className="mt-5 font-display text-3xl tracking-[-0.06em]">{title as string}</h3>
                  <p className="mt-3 text-[#a99f88]">{copy as string}</p>
                </div>
              )
            })}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function CaseNarrative() {
  return (
    <section className="bg-[#f5ead4] px-4 py-28 text-[#17130f] md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div {...fadeUp} className="lg:sticky lg:top-28 lg:h-fit">
          <p className="eyebrow">Verdent build story</p>
          <h2 className="mt-4 font-display text-6xl leading-[0.92] tracking-[-0.075em] md:text-8xl">From Instagram chaos to a real SaaS.</h2>
        </motion.div>
        <div className="grid gap-5">
          {[
            ['01', 'Screenshot as brief', 'The photographer shows Verdent three competitor galleries, then asks for a darker, more editorial booking experience.'],
            ['02', 'Full-stack flow', 'Verdent builds the portfolio, quote calculator, availability model, deposit checkout, and admin pipeline.'],
            ['03', 'Design iteration', 'The first version feels too template-like, so Verdent refines typography, motion, contrast, spacing, and art direction.'],
            ['04', 'Launch-ready', 'The finished SaaS deploys with real client flows and a shareable domain for social proof.'],
          ].map(([number, title, copy]) => (
            <motion.div key={number} {...fadeUp} className="grid gap-5 rounded-[2rem] border border-[#17130f]/10 bg-[#fff8eb] p-6 shadow-[0_22px_70px_rgba(47,36,22,0.08)] md:grid-cols-[120px_1fr]">
              <span className="font-display text-6xl tracking-[-0.08em] text-[#b98b4a]">{number}</span>
              <div>
                <h3 className="font-display text-4xl tracking-[-0.06em]">{title}</h3>
                <p className="mt-3 text-lg leading-8 text-[#6d604d]">{copy}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#11100d] px-4 py-16 text-[#f8efd9] md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 border-t border-white/10 pt-10 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#d6b16f] text-[#16130f]"><Aperture size={20} /></span>
            <span className="font-display text-2xl tracking-[-0.04em]">Lumen&Lens</span>
          </div>
          <p className="mt-4 max-w-lg text-[#a99f88]">A fictional Case 4 SaaS concept built for Verdent social storytelling: independent photographer portfolio + booking + quote system.</p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-[#d8cdb8]">
          {['React', 'Vite', 'Tailwind', 'Framer Motion', 'Verdent Case 4'].map((item) => (
            <span key={item} className="rounded-full border border-white/12 px-4 py-2">{item}</span>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <main>
      <Header />
      <Hero />
      <PortfolioShowcase />
      <BookingSection />
      <QuoteCalculator />
      <StudioOS />
      <CaseNarrative />
      <Footer />
      <a href="#quote" className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full bg-[#d6b16f] px-5 py-3 text-sm font-bold text-[#17130f] shadow-[0_20px_60px_rgba(0,0,0,0.28)] transition hover:bg-[#f3dfb6] md:flex">
        <MousePointer2 size={16} /> Try quote
      </a>
    </main>
  )
}
