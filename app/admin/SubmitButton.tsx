"use client";

import { useFormStatus } from "react-dom";

// Shows "Saving..." and blocks double clicks while the form is being sent.
export default function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="btn btn-primary flex-1 rounded-lg bg-brand px-4 py-2.5 font-medium text-ink disabled:opacity-60"
    >
      {pending ? "Saving..." : children}
    </button>
  );
}
