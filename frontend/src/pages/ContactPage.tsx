import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'

function ContactPage() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    const subject = encodeURIComponent(`Contact BacRepère - ${name}`)
    const body = encodeURIComponent(
      [`Nom : ${name}`, `Email : ${email}`, '', message].join('\n'),
    )

    window.location.href = `mailto:2088abdoulba@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <article className="max-w-3xl">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        Contact
      </h1>

      <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
        Une question, une remarque ou une suggestion ? Remplissez le formulaire
        ci-dessous pour nous écrire.
      </p>

      <form
        onSubmit={handleSubmit}
        aria-describedby="contact-form-note"
        className="mt-8 max-w-xl space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-slate-900"
            >
              Nom
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-slate-900"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-slate-900"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={6}
            className="mt-2 block w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <p id="contact-form-note" className="text-xs leading-5 text-slate-500">
          L'envoi ouvre votre application de messagerie avec le message
          prérempli.
        </p>

        <button
          type="submit"
          className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:w-auto"
        >
          Envoyer le message
        </button>
      </form>

      <p className="mt-8 text-sm leading-6 text-slate-600">
        Vous préférez écrire directement ?{' '}
        <a
          href="mailto:2088abdoulba@gmail.com"
          className="font-medium text-blue-700 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          2088abdoulba@gmail.com
        </a>
      </p>

      <p className="mt-10">
        <Link
          to="/a-propos"
          className="text-sm font-medium text-blue-700 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Retour à la page À propos
        </Link>
      </p>
    </article>
  )
}

export default ContactPage
