import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-brand-primary text-brand-background">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <div className="text-3xl font-heading font-bold text-brand-background">
              oak<span className="text-brand-accent">holdings</span>
            </div>
            <p className="text-sm leading-6 text-gray-300">
              Luxury residential developments across Kenya. Specialising in Real Estate, Business Setup, and Relocation services in Nairobi, Mombasa, and Kiambu.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-brand-accent transition-colors">
                <span className="sr-only">Instagram</span>
                <InstagramIcon className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-accent transition-colors">
                <span className="sr-only">LinkedIn</span>
                <LinkedinIcon className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-accent transition-colors">
                <span className="sr-only">X (Twitter)</span>
                <XIcon className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white font-heading tracking-wider uppercase">Company</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <Link href="/about" className="text-sm leading-6 text-gray-300 hover:text-brand-accent transition-colors">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/properties" className="text-sm leading-6 text-gray-300 hover:text-brand-accent transition-colors">
                      Properties
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="text-sm leading-6 text-gray-300 hover:text-brand-accent transition-colors">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-white font-heading tracking-wider uppercase">Services</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <span className="text-sm leading-6 text-gray-300">Real Estate</span>
                  </li>
                  <li>
                    <span className="text-sm leading-6 text-gray-300">Business Setup</span>
                  </li>
                  <li>
                    <span className="text-sm leading-6 text-gray-300">Relocation Services</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white font-heading tracking-wider uppercase">Contact Us</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li className="flex gap-3 text-sm leading-6 text-gray-300">
                    <MapPin className="h-5 w-5 text-brand-accent shrink-0" />
                    <span>Nairobi, Kenya</span>
                  </li>
                  <li className="flex gap-3 text-sm leading-6 text-gray-300">
                    <Phone className="h-5 w-5 text-brand-accent shrink-0" />
                    <a href="tel:+254723230184" className="hover:text-brand-accent transition-colors">+254 723 230 184</a>
                  </li>
                  <li className="flex gap-3 text-sm leading-6 text-gray-300">
                    <Mail className="h-5 w-5 text-brand-accent shrink-0" />
                    <a href="mailto:info@oakholdings.co.ke" className="hover:text-brand-accent transition-colors">info@oakholdings.co.ke</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
          <p className="text-xs leading-5 text-gray-400">&copy; {new Date().getFullYear()} Oak Holdings. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
