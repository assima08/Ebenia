function Footer() {
  return (
    <footer className="w-full bg-neutral-50 border-t border-gray-200">
      <div className="max-w-screen-xl mx-auto px-6 py-12 grid grid-cols-5 gap-8">

        {/* Logo */}
        <div>
          <a href="/" className="font-display text-2xl tracking-widest text-neutral-900">
            EBENIA
          </a>
        </div>

        {/* Boutique */}
        <div>
          <h3 className="text-xs font-semibold tracking-widest text-neutral-900 mb-4">
            BOUTIQUE
          </h3>
          <ul className="space-y-2 text-sm text-neutral-500">
            <li><a href="/cheveux" className="hover:text-neutral-900">Cheveux</a></li>
            <li><a href="/peau" className="hover:text-neutral-900">Peau</a></li>
            <li><a href="/barbe" className="hover:text-neutral-900">Barbe</a></li>
          </ul>
        </div>

        {/* Aide */}
        <div>
          <h3 className="text-xs font-semibold tracking-widest text-neutral-900 mb-4">
            AIDE
          </h3>
          <ul className="space-y-2 text-sm text-neutral-500">
            <li><a href="/faq" className="hover:text-neutral-900">FAQ</a></li>
            <li><a href="/livraison" className="hover:text-neutral-900">Livraison</a></li>
            <li><a href="/retours" className="hover:text-neutral-900">Retours</a></li>
          </ul>
        </div>

        {/* À propos */}
        <div>
          <h3 className="text-xs font-semibold tracking-widest text-neutral-900 mb-4">
            À PROPOS
          </h3>
          <ul className="space-y-2 text-sm text-neutral-500">
            <li><a href="/histoire" className="hover:text-neutral-900">Notre histoire</a></li>
            <li><a href="/engagements" className="hover:text-neutral-900">Nos engagements</a></li>
            <li><a href="/blog" className="hover:text-neutral-900">Blog</a></li>
          </ul>
        </div>

        {/* Suivez-nous */}
        <div>
          <h3 className="text-xs font-semibold tracking-widest text-neutral-900 mb-4">
            SUIVEZ-NOUS
          </h3>
          <div className="flex items-center gap-4 text-neutral-700">
            <a href="#" aria-label="Instagram">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465a4.9 4.9 0 011.772 1.153 4.9 4.9 0 011.153 1.772c.248.637.415 1.363.465 2.428.05 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.217 1.79-.465 2.428a4.9 4.9 0 01-1.153 1.772 4.9 4.9 0 01-1.772 1.153c-.637.248-1.363.415-2.428.465-1.066.05-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.217-2.428-.465a4.9 4.9 0 01-1.772-1.153 4.9 4.9 0 01-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.065.217-1.79.465-2.428a4.9 4.9 0 011.153-1.772A4.9 4.9 0 015.45 2.525c.637-.248 1.363-.415 2.428-.465C8.944 2.013 9.283 2 12 2z"/>
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
              </svg>
            </a>
            <a href="#" aria-label="TikTok">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0115.54 3h-3.09v12.4a2.592 2.592 0 01-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 004.3 1.38V7.3s-1.88.09-3.24-1.48z"/>
              </svg>
            </a>
          </div>
        </div>

      </div>

      {/* Bande du bas */}
      <div className="bg-neutral-900">
        <div className="max-w-screen-xl mx-auto px-6 py-4 flex items-center justify-between text-xs text-neutral-300">
          <span>© 2026 EBENIA. Tous droits réservés.</span>
          <div className="flex gap-6">
            <a href="/mentions-legales" className="hover:text-white">Mentions légales</a>
            <a href="/confidentialite" className="hover:text-white">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;