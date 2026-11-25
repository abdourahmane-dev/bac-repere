import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'

function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="flex min-h-svh flex-col text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className="rounded-sm text-lg font-semibold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            BacRepère
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <nav aria-label="Navigation principale">
              <ul className="flex items-center gap-1">
                <li>
                  <Link
                    to="/"
                    className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Accueil
                  </Link>
                </li>
                <li>
                  <a
                    href="/#a-propos"
                    className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    À propos
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:2088abdoulba@gmail.com"
                    className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 md:hidden"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="absolute inset-x-0 top-full border-t border-slate-200 bg-white shadow-lg md:hidden"
          >
            <nav
              aria-label="Navigation mobile"
              className="mx-auto w-full max-w-5xl px-4 py-2 sm:px-6"
            >
              <ul className="divide-y divide-slate-100">
                <li>
                  <Link
                    to="/"
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-3 text-base font-medium text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Accueil
                  </Link>
                </li>
                <li>
                  <a
                    href="/#a-propos"
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-3 text-base font-medium text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    À propos
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:2088abdoulba@gmail.com"
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-3 text-base font-medium text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </header>

      <main
        onClick={() => setIsMenuOpen(false)}
        className={
          isHome
            ? 'flex-1'
            : 'mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8'
        }
      >
        <Outlet />
      </main>

      <footer
        onClick={() => setIsMenuOpen(false)}
        className="border-t border-slate-200 bg-white"
      >
        <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="max-w-sm">
            <Link
              to="/"
              className="inline-block rounded-sm text-xl font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              Bac<span className="text-blue-700">Repère</span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Retrouvez les exercices des anciennes épreuves du Baccalauréat
              sénégalais.
            </p>
          </div>

          <nav aria-label="Navigation du pied de page" className="mt-6">
            <ul className="flex flex-col gap-3 text-sm sm:flex-row sm:gap-6">
              <li>
                <Link
                  to="/"
                  className="text-slate-600 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <a
                  href="/#a-propos"
                  className="text-slate-600 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                >
                  À propos
                </a>
              </li>
              <li>
                <a
                  href="mailto:2088abdoulba@gmail.com"
                  className="text-slate-600 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <div className="mt-8 border-t border-slate-200 pt-6">
            <p className="text-xs text-center text-slate-500 sm:text-sm">
              © 2026 BacRepère. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
