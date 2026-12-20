"use client";

import { signOut } from "next-auth/react";
import { useState } from "react";
import { buttonClass } from "@/components/ui/Button";

export function SignOutButton({ className = "", variant = "ghost" }: { className?: string; variant?: "ghost" | "panelGhost" }) {
  return (
    <button type="button" onClick={() => signOut({ callbackUrl: "/" })} className={buttonClass(variant, className)}>
      Cerrar sesión
    </button>
  );
}
