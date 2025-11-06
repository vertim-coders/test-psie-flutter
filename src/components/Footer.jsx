export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold text-emerald-500 mb-2">JobBoard</h2>
          <p className="text-gray-400">
            Trouvez votre prochain emploi facilement et rapidement. Nous connectons les talents aux entreprises.
          </p>
        </div>

        {/* Liens Utiles */}
        <div>
          <h3 className="font-semibold mb-3">Liens utiles</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-emerald-500 transition">Accueil</a></li>
            <li><a href="/jobs" className="hover:text-emerald-500 transition">Emplois</a></li>
            <li><a href="/applications" className="hover:text-emerald-500 transition">Candidatures</a></li>
            <li><a href="/contact" className="hover:text-emerald-500 transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Email: <a href="mailto:contact@jobboard.com" className="hover:text-emerald-500 transition">contact@jobboard.com</a></li>
            <li>Téléphone: <a href="tel:+2290141262304" className="hover:text-emerald-500 transition">+229 5698 9050</a></li>
            <li>Adresse: Cotonou, Bénin</li>
          </ul>
        </div>

        {/* Réseaux Sociaux */}
        <div>
          <h3 className="font-semibold mb-3">Réseaux sociaux</h3>
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" className="hover:text-emerald-500 transition">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898v-2.89h2.54V9.845c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.465h-1.26c-1.242 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.89h-2.33V21.878C18.343 21.128 22 16.991 22 12z"/>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" className="hover:text-emerald-500 transition">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14.86A4.48 4.48 0 0022.4 1a9.12 9.12 0 01-2.88 1.1 4.52 4.52 0 00-7.72 4.13A12.85 12.85 0 013 2.27s-4 9 5 13a13 13 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" className="hover:text-emerald-500 transition">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.75 0-5 2.25-5 5v14c0 2.75 2.25 5 5 5h14c2.75 0 5-2.25 5-5v-14c0-2.75-2.25-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.25c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 11.25h-3v-5.5c0-1.32-.03-3-1.82-3-1.82 0-2.1 1.43-2.1 2.9v5.6h-3v-10h2.88v1.37h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v5.58z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} JobBoard. Tous droits réservés.
      </div>
    </footer>
  );
}
