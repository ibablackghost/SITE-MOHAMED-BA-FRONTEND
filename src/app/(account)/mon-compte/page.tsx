"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AccountLoadingSkeleton } from "@/components/shared/loading-skeletons";
import { MsApiError } from "@/lib/ms-api";
import type { MeResponse } from "@/lib/types";
import { authApi } from "@/services/authApi";

export default function MonComptePage() {
  const [me, setMe] = useState<MeResponse | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    authApi
      .me()
      .then(setMe)
      .catch((err) =>
        setError(err instanceof MsApiError ? err.message : "Chargement impossible")
      );
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    try {
      const updated = await authApi.updateMe({
        first_name: String(fd.get("first_name") || ""),
        last_name: String(fd.get("last_name") || ""),
        email: String(fd.get("email") || ""),
        phone: String(fd.get("phone") || ""),
      });
      setMe(updated);
      setSuccess("Profil mis à jour.");
    } catch (err) {
      setError(err instanceof MsApiError ? err.message : "Mise à jour impossible");
    } finally {
      setLoading(false);
    }
  }

  if (!me && !error) {
    return <AccountLoadingSkeleton />;
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Mon profil</h1>
      <p className="mt-2 text-sm text-[var(--ela-muted)]">
        Ces informations sont utilisées pour vos demandes de devis ELA.
      </p>
      <form onSubmit={onSubmit} className="mt-8 max-w-lg space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="first_name">Prénom</Label>
            <Input
              id="first_name"
              name="first_name"
              defaultValue={me?.user.first_name || me?.customer?.first_name || ""}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="last_name">Nom</Label>
            <Input
              id="last_name"
              name="last_name"
              defaultValue={me?.user.last_name || me?.customer?.last_name || ""}
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            defaultValue={me?.user.email || me?.customer?.email || ""}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Téléphone</Label>
          <Input
            id="phone"
            name="phone"
            defaultValue={me?.customer?.phone || ""}
          />
        </div>
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        {success ? <p className="text-sm text-emerald-700">{success}</p> : null}
        <Button type="submit" variant="champagne" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Enregistrement…
            </>
          ) : (
            "Enregistrer"
          )}
        </Button>
      </form>
    </div>
  );
}
