"use client";

import Link from "next/link";

// Opens a blank form and scrolls down to it, even if you are already on /admin.
export default function AddButton() {
  return (
    <Link
      href="/admin#project-form"
      className="btn btn-primary rounded-lg bg-brand px-4 py-2 text-sm font-medium text-ink"
      onClick={() => {
        setTimeout(() => {
          document.getElementById("project-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
          document.getElementById("title")?.focus({ preventScroll: true });
        }, 350);
      }}
    >
      + Add
    </Link>
  );
}
