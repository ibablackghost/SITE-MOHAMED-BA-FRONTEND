"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { clearSession } from "@/lib/auth";
import { MsApiError } from "@/lib/ms-api";
import { authApi } from "@/services/authApi";

export default function SecuritePage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    try {
      await authApi.changePassword(
        String(fd.get("current_password")),
        String(fd.get("new_password"))
      );
      clearSession();
      router.replace("/connexion?next=/mon-compte/securite");
    } catch (err) {
      setError(err instanceof MsApiError ? err.message : "Changement impossible");
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="text-3xl">Sécurité</h1>
      <p className="mt-2 text-sm text-[var(--ela-muted)]">
        Après changement du mot de passe, une nouvelle connexion est requise.
      </p>
      <form onSubmit={onSubmit} className="mt-8 max-w-lg space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="current_password">Mot de passe actuel</Label>
          <Input
            id="current_password"
            name="current_password"
            type="password"
            required
            minLength={8}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="new_password">Nouveau mot de passe</Label>
          <Input
            id="new_password"
            name="new_password"
            type="password"
            required
            minLength={8}
          />
        </div>
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        <Button type="submit" variant="champagne" disabled={loading}>
          Mettre à jour
        </Button>
      </form>
    </div>
  );
}
