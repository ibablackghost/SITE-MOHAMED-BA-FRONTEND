"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MsApiError } from "@/lib/ms-api";
import { authApi } from "@/services/authApi";

export default function MotDePasseOubliePage() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    try {
      const res = await authApi.forgotPassword(String(fd.get("email")));
      setSuccess(res.message || "Si un compte existe, un email a été envoyé.");
    } catch (err) {
      setError(err instanceof MsApiError ? err.message : "Demande impossible");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <h1 className="text-3xl">Mot de passe oublié</h1>
      <p className="mt-2 text-sm text-[var(--ela-muted)]">
        Indiquez votre email pour recevoir les instructions.
      </p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required />
        </div>
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        {success ? <p className="text-sm text-emerald-700">{success}</p> : null}
        <Button type="submit" variant="champagne" className="w-full" disabled={loading}>
          Envoyer
        </Button>
      </form>
      <p className="mt-6 text-center text-sm">
        <Link href="/connexion" className="underline-offset-4 hover:underline">
          Retour à la connexion
        </Link>
      </p>
    </>
  );
}
