import SearchForm from '../features/exercises/SearchForm'

function SearchPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-linear-to-br from-blue-700 via-blue-800 to-blue-950 text-white">

        <div className="relative mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-14">
          <h1 className="text-[26px] text-center leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl text-white drop-shadow-sm">
            Révisez le Baccalauréat
          </h1>
          <p className="mx-auto mt-4 sm:mt-5 max-w-2xl text-center text-base sm:text-lg lg:text-xl text-blue-100 leading-relaxed font-normal">
            Accédez aux exercices du Bac selon votre série, votre matière et les notions à réviser
          </p>
          <SearchForm />
        </div>
      </section>

      <section id="a-propos" className="relative overflow-hidden bg-white">

        <div className="relative mx-auto w-full max-w-3xl px-4 py-12 text-center sm:px-6 sm:py-20">

          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Retrouve les exercices du{' '}
            <span className="bg-linear-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent">
              Bac
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl sm:leading-9">
            BacRepère est une plateforme dédiée aux élèves préparant le
            Baccalauréat sénégalais. Elle permet de retrouver des exercices
            issus des anciennes épreuves, classés par série, matière et notion,
            pour faciliter les révisions et l'entraînement.
          </p>

        </div>
      </section>

      <section
        className="border-t border-blue-100 bg-blue-50"
      >
        <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
          <h2
            id="how-it-works-title"
            className="text-center text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
          >
            Comment trouver les exerices ?
          </h2>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="absolute top-6 right-[16.666%] left-[16.666%] hidden h-px bg-blue-200 md:block"
            />

            <ol className="relative grid gap-8 md:grid-cols-3 md:gap-6">
              <li className="flex flex-col items-center text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-base font-semibold text-white shadow-sm ring-4 ring-blue-50">
                  01
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900 sm:text-lg">
                  Indique ta série
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-slate-600">
                  Choisis ta série de Baccalauréat pour accéder aux matières correspondantes
                </p>
              </li>

              <li className="flex flex-col items-center text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-base font-semibold text-white shadow-sm ring-4 ring-blue-50">
                  02
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900 sm:text-lg">
                  Sélectionne une matière
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-slate-600">
                  Choisis la matière dans laquelle tu souhaites retrouver des exercices
                </p>
              </li>

              <li className="flex flex-col items-center text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-base font-semibold text-white shadow-sm ring-4 ring-blue-50">
                  03
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900 sm:text-lg">
                  Choisis une notion
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-slate-600">
                  Choisis une notion pour retrouver les exercices du Bac qui lui correspondent
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}

export default SearchPage
