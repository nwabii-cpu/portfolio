"use client";

import { useActionState } from "react";
import { sendMessage } from "./actions";
import type { ContactState } from "./types";

const field = "w-full rounded-lg border border-line bg-panel px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/30";

export default function ContactPage() {
  const [state, formAction, isPending] = useActionState<ContactState, FormData>(
    sendMessage,
    null,
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const startedAt = document.createElement("input");
    startedAt.type = "hidden";
    startedAt.name = "startedAt";
    startedAt.value = String(Date.now());
    form.appendChild(startedAt);
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8">
      <div className="space-y-3">
        <h1 className="font-display text-4xl">Contact</h1>
        <p className="text-muted">
          If you would like to get in touch with me, please fill out the form below.
        </p>
      </div>

      <form action={formAction} onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="honeypot" className="hidden" tabIndex={-1} autoComplete="off" />

        <div>
          <label htmlFor="name" className="mb-1 block text-sm">
            Name
          </label>
          <input id="name" name="name" type="text" required className={field} />
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm">
            Email
          </label>
          <input id="email" name="email" type="email" required className={field} />
        </div>

        <div>
          <label htmlFor="message" className="mb-1 block text-sm">
            Message
          </label>
          <textarea id="message" name="message" rows={5} required className={field} />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="btn btn-primary w-full rounded-lg bg-brand px-4 py-2.5 font-medium text-ink disabled:opacity-60"
        >
          {isPending ? "Sending…" : "Send message"}
        </button>

        {state && (
          <p
            className={`text-center text-sm ${state.ok ? "text-green-300" : "text-red-300"}`}
            aria-live="polite"
          >
            {state.message}
          </p>
        )}
      </form>
    </div>
  );
}