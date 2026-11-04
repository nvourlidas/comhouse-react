import { Link } from 'react-router-dom'
import { CheckCircle2, Clock, Phone, Tractor } from 'lucide-react'
import { FadeUp } from '../ScrollReveal'

const features = [
  'Πρόγραμμα έκδοσης τιμολογίων',
  'Module διαχείρισης Β’ Φάσης Ψηφιακής Διακίνησης',
  'ΔΩΡΕΑΝ πακέτο Παρόχου Ηλεκτρονικής Τιμολόγησης για όλο το 2026',
]

export default function AgrotesOfferSection() {
  return (
    <section className="pt-16 pb-10 bg-linear-to-br from-emerald-950 via-emerald-900 to-slate-900 relative overflow-hidden">
      {/* subtle decorative pattern */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Wave divider — echoes the hero's wave shape, flowing the white seam into the green section */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-16">
          <path d="M0,0 L0,40 C360,80 1080,0 1440,40 L1440,0 Z" fill="white" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Offer card */}
        <FadeUp delay={0.1}>
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-white/5 backdrop-blur-sm">
            {/* Photo banner with text overlay — replaces the old all-in-one graphic */}
            <div className="relative aspect-[16/9] sm:aspect-[21/9] bg-slate-950">
              <img
                src="/tractor-banner-21x9.png"
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              {/* gradient so text stays legible and the photo blends into the card below */}
              <div className="absolute inset-0 bg-linear-to-t from-emerald-950 via-emerald-950/60 to-emerald-950/10" />

              <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 max-w-lg">
                <div className="inline-flex w-fit items-center gap-1.5 bg-amber-400/15 border border-amber-400/30 text-amber-300 font-bold text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full mb-3">
                  <Tractor size={12} />
                  Ειδική Προσφορά για Αγρότες
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight mb-2">
                  Ετοιμαστείτε έγκαιρα για τις νέες υποχρεώσεις
                </h2>
                <p className="text-emerald-100/90 text-sm leading-relaxed">
                  B2B Ηλεκτρονική Τιμολόγηση από <span className="text-white font-semibold">1/10/2026</span> &middot;
                  Β&rsquo; Φάση Ψηφιακής Διακίνησης από <span className="text-white font-semibold">12/10/2026</span>
                </p>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-5 items-center">
              <div>
                <p className="text-white font-bold text-sm mb-2.5">Η προσφορά περιλαμβάνει:</p>
                <ul className="space-y-1.5 mb-2">
                  {features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-emerald-100/90 text-xs leading-relaxed">
                      <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="flex items-center gap-1.5 text-amber-300/90 text-[11px] mt-3">
                  <Clock size={12} className="shrink-0" />
                  Η προσφορά αφορά αποκλειστικά αγρότες.
                </p>
              </div>

              <div className="flex flex-col items-center lg:items-end gap-2 shrink-0">
                <div className="flex items-center gap-2.5 bg-amber-400/10 border border-amber-400/30 rounded-xl px-4 py-2">
                  <div className="text-center lg:text-right">
                    <div className="flex items-baseline gap-2 justify-center lg:justify-end">
                      <span className="text-slate-400 line-through text-base">250€</span>
                      <span className="text-4xl font-extrabold text-amber-300 drop-shadow-[0_0_12px_rgba(251,191,36,0.35)]">89€</span>
                    </div>
                    <span className="text-emerald-200/70 text-[11px]">+ ΦΠΑ</span>
                  </div>
                  <span className="bg-amber-400 text-emerald-950 text-[10px] font-extrabold uppercase tracking-wide px-2 py-1 rounded-md whitespace-nowrap">
                    -64%
                  </span>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-amber-400 text-emerald-950 font-bold text-sm px-5 py-2 rounded-lg shadow-lg hover:bg-amber-300 transition-all whitespace-nowrap"
                >
                  <Phone size={15} />
                  Ενεργοποίηση Προσφοράς
                </Link>
              </div>
            </div>
          </div>
        </FadeUp>

      </div>
    </section>
  )
}
