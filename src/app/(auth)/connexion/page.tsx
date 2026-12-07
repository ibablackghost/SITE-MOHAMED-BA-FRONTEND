"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageSpinner } from "@/components/shared/loading-skeletons";
import { MsApiError } from "@/lib/ms-api";
import { authApi } from "@/services/authApi";

function ConnexionForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/mon-compte";
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    try {
      await authApi.login({
        email: String(fd.get("email")),
        password: String(fd.get("password")),
      });
      router.replace(next.startsWith("/") ? next : "/mon-compte");
    } catch (err) {
      setError(err instanceof MsApiError ? err.message : "Connexion impossible");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="password">Mot de passe</Label>
        <Input id="password" name="password" type="password" required minLength={8} />
      </div>
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      <Button type="submit" variant="champagne" className="w-full" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Connexion…
          </>
        ) : (
          "Se connecter"
        )}
      </Button>
    </form>
  );
}

export default function ConnexionPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Connexion</h1>
      <p className="mt-2 text-sm text-[var(--ela-muted)]">
        Accédez à votre espace client ELA.
      </p>
      <Suspense fallback={<PageSpinner label="Chargement…" />}>
        <ConnexionForm />
      </Suspense>
      <p className="mt-4 text-center text-sm">
        <Link
          href="/mot-de-passe-oublie"
          className="text-[var(--ela-muted)] underline-offset-4 hover:underline"
        >
          Mot de passe oublié ?
        </Link>
      </p>
      <p className="mt-4 text-center text-sm text-[var(--ela-muted)]">
        Pas encore de compte ?{" "}
        <Link href="/inscription" className="text-[var(--ela-black)] underline-offset-4 hover:underline">
          S&apos;inscrire
        </Link>
      </p>
    </>
  );
}
