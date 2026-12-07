import { Link } from 'react-router-dom'

function AboutPage() {
  return (
    <article className="max-w-3xl">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        À propos de BacRepère
      </h1>

      <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
        BacRepère rassemble des exercices issus des anciennes épreuves du
        Baccalauréat sénégalais. L'objectif : aider les élèves à réviser de
        manière plus ciblée, en retrouvant rapidement les exercices adaptés à
        leur série, leur matière et les notions qu'ils souhaitent travailler.
      </p>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-slate-900">Notre mission</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          La préparation du Bac demande du temps et de la méthode. BacRepère
          centralise des exercices d'annales dans un espace simple, pour que les
          élèves puissent s'entraîner sur des sujets déjà tombés et mieux
          comprendre ce qui est attendu le jour de l'examen.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-slate-900">
          Des exercices classés par série, matière et notion
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          Chaque exercice est rangé selon trois repères pour aller directement à
          ce qui compte :
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
            <h3 className="text-sm font-semibold text-slate-900">La série</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Pour réviser dans le programme de sa filière.
            </p>
          </div>

          <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
            <h3 className="text-sm font-semibold text-slate-900">La matière</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Pour cibler la discipline à travailler.
            </p>
          </div>

          <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
            <h3 className="text-sm font-semibold text-slate-900">La notion</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Pour s'entraîner sur un point précis du programme.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-slate-900">
          Sources et méthode
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          Les exercices proviennent des anciennes épreuves du Baccalauréat
          sénégalais. Chaque exercice est associé à son examen d'origine, avec
          l'année et la session, ainsi qu'à la notion qu'il permet de réviser.
          Les corrections sont affichées lorsqu'elles sont disponibles.
        </p>
      </section>

      <section className="mt-10 rounded-xl border border-slate-200 p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Une question ou une remarque ?
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
          Pour signaler une erreur, proposer un exercice ou simplement échanger
          sur BacRepère, vous pouvez nous contacter.
        </p>
        <Link
          to="/contact"
          className="mt-5 inline-flex min-h-11 items-center rounded-lg border border-blue-700 px-4 py-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Nous contacter
        </Link>
      </section>
    </article>
  )
}

export default AboutPage
