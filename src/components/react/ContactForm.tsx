import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [sent, setSent] = useState(false);

  function updateField(field: keyof FormState, value: string) {
    setSent(false);
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div>
        <label className="text-sm font-medium text-slate-800" htmlFor="name">
          Nom
        </label>
        <input
          className="mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-950 shadow-sm transition focus:border-blue-600"
          id="name"
          name="name"
          placeholder="Votre nom ou entreprise"
          type="text"
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
        />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-800" htmlFor="email">
          Email
        </label>
        <input
          className="mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-950 shadow-sm transition focus:border-blue-600"
          id="email"
          name="email"
          placeholder="vous@exemple.fr"
          type="email"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
        />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-800" htmlFor="message">
          Message
        </label>
        <textarea
          className="mt-2 min-h-36 w-full resize-y rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-950 shadow-sm transition focus:border-blue-600"
          id="message"
          name="message"
          placeholder="Parlez-moi de votre projet, votre activité ou votre besoin."
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
        />
      </div>
      <button
        className="inline-flex min-h-12 items-center justify-center rounded-md bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
        type="submit"
      >
        Envoyer le message
      </button>
      {sent && (
        <p className="rounded-md border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900">
          Formulaire prêt côté interface. La connexion à un service d'envoi sera ajoutée dans une prochaine étape.
        </p>
      )}
    </form>
  );
}
