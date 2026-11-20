import { Link, Outlet, useLocation } from 'react-router-dom'

function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <div className="flex min-h-svh flex-col text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            to="/"
            className="rounded-sm text-lg font-semibold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            BacRepère
          </Link>
          <span className="text-xs text-slate-500 sm:text-sm">
            Exercices du bac
          </span>
        </div>
      </header>

      <main
        className={
          isHome
            ? 'flex-1'
            : 'mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8'
        }
      >
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white">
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
