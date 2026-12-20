"use client";

import { useFormStatus } from "react-dom";

/** Botón de envío que pide confirmación antes de una acción sensible. */
export function ConfirmSubmit({
  children,
  confirm,
  className = "",
}: {
  children: React.ReactNode;
  confirm?: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(e) => {
        if (confirm && !window.confirm(confirm)) e.preventDefault();
      }}
      className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition disabled:opacity-60 ${className}`}
    >
      {pending ? "…" : children}
    </button>
  );
}
