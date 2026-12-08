import Link from "next/link";
import { MapPin, Phone, Mail, Lock } from "lucide-react";
import { SITE, fullAddress, telHref, whatsappHref } from "@/lib/site";
import type { OpeningHour, Settings } from "@/lib/types";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import { HoursTable } from "./HoursTable";
import { Logo } from "./Logo";

export function Footer({ settings, hours }: { settings: Settings; hours: OpeningHour[] }) {
  return (
    <footer className="bg-lava-texture pb-28 pt-14 text-crema/80 lg:pb-10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="text-sm leading-relaxed">{SITE.claim} Pizze normali e maxi, pizzoli, pinse e smash burger a Catania.</p>
          <div className="flex gap-2">
            {SITE.instagram && <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 hover:bg-white/10 hover:text-oro">
              <InstagramIcon />
            </a>}
            {SITE.facebook && <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 hover:bg-white/10 hover:text-oro">
              <FacebookIcon />
            </a>}
            {settings.whatsapp && <a href={whatsappHref(settings.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 hover:bg-white/10 hover:text-oro">
              <WhatsAppIcon />
            </a>}
          </div>
        </div>

        <div>
          <h2 className="mb-4 font-serif text-lg text-oro">Contatti</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-oro" aria-hidden="true" />
              <a href={SITE.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-crema">{fullAddress}</a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-oro" aria-hidden="true" />
              <span>
                <a href={telHref(settings.phone)} className="hover:text-crema">{settings.phone}</a>
                {settings.phone_landline && (
                  <>
                    <br />
                    <a href={telHref(settings.phone_landline)} className="hover:text-crema">{settings.phone_landline}</a>
                  </>
                )}
              </span>
            </li>
            {settings.email && (
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-oro" aria-hidden="true" />
                <a href={`mailto:${settings.email}`} className="hover:text-crema">{settings.email}</a>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-serif text-lg text-oro">Orari</h2>
          <HoursTable hours={hours} />
        </div>

        <div>
          <h2 className="mb-4 font-serif text-lg text-oro">Link utili</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm lg:grid-cols-1">
            <li><Link href="/ordina" className="hover:text-crema">Ordina online</Link></li>
            <li><Link href="/area-cliente" className="hover:text-crema">I miei ordini</Link></li>
            <li><Link href="/allergeni" className="hover:text-crema">Informativa allergeni</Link></li>
            <li><Link href="/termini" className="hover:text-crema">Termini di vendita</Link></li>
            <li><Link href="/privacy" className="hover:text-crema">Privacy</Link></li>
            <li><Link href="/cookie" className="hover:text-crema">Cookie</Link></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-start gap-4 border-t border-white/10 px-4 pt-6 text-xs text-crema/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span>© {new Date().getFullYear()} {SITE.name} · {fullAddress} · P.IVA {SITE.vatNumber}</span>
        <a
          href="https://formaweb.shop"
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2 py-2 transition hover:text-crema"
        >
          Created by
          <svg viewBox="0 0 64 64" className="h-5 w-5" aria-hidden="true">
            <rect width="64" height="64" rx="18" fill="#062019" />
            <path d="M13 47 32 15l19 32H40l-8-14-8 14Z" fill="#cdf564" />
          </svg>
          <span className="font-semibold">FormaWeb</span>
        </a>
        <Link
          href="/admin"
          rel="nofollow"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-medium text-crema/70 transition hover:border-oro hover:text-oro"
        >
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          Area riservata
        </Link>
      </div>
    </footer>
  );
}
