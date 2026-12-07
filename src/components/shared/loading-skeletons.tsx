import { Skeleton } from "@/components/ui/skeleton";

export function PageSpinner({ label = "Chargement…" }: { label?: string }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 py-20">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-2 border-[var(--ela-border)]" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[var(--ela-gold)]" />
      </div>
      <p className="text-sm font-medium text-[var(--ela-muted)]">{label}</p>
    </div>
  );
}

export function CatalogLoadingSkeleton() {
  return (
    <div className="bg-white">
      <Skeleton className="h-[42vh] w-full rounded-none" />
      <div className="container-ela grid gap-10 py-12 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="hidden space-y-5 lg:block">
          <Skeleton className="h-10 w-full rounded-lg" />
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-40 w-full rounded-xl" />
          <Skeleton className="h-40 w-full rounded-xl" />
        </aside>
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-10 w-40 rounded-lg" />
          </div>
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="grid gap-5 border-b border-[var(--ela-border)] pb-7 lg:grid-cols-[260px_minmax(0,1fr)_180px]"
            >
              <Skeleton className="aspect-[4/3] w-full rounded-xl lg:min-h-[200px]" />
              <div className="space-y-3 py-1">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-7 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <div className="flex gap-2 pt-2">
                  <Skeleton className="h-7 w-20 rounded-full" />
                  <Skeleton className="h-7 w-24 rounded-full" />
                  <Skeleton className="h-7 w-16 rounded-full" />
                </div>
              </div>
              <div className="space-y-3">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-8 w-32" />
                <Skeleton className="h-11 w-full rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function NewsLoadingSkeleton() {
  return (
    <div className="bg-white">
      <div className="border-b border-[var(--ela-black)] py-10 text-center">
        <Skeleton className="mx-auto h-3 w-28" />
        <Skeleton className="mx-auto mt-4 h-12 w-56" />
        <Skeleton className="mx-auto mt-3 h-4 w-80 max-w-full" />
      </div>
      <div className="container-ela grid gap-10 py-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Skeleton className="aspect-[16/10] w-full rounded-none" />
          <Skeleton className="mt-4 h-3 w-24" />
          <Skeleton className="mt-3 h-10 w-full" />
          <Skeleton className="mt-2 h-10 w-4/5" />
          <Skeleton className="mt-4 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-3/4" />
        </div>
        <div className="space-y-8 lg:col-span-5">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="space-y-3 border-b border-[var(--ela-border)] pb-8">
              <Skeleton className="aspect-[16/10] w-full" />
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-7 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DetailLoadingSkeleton() {
  return (
    <div className="bg-white">
      <div className="border-b border-[var(--ela-border)]">
        <div className="container-ela flex h-14 items-center gap-6">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="ml-auto h-9 w-28 rounded-lg" />
        </div>
      </div>
      <div className="container-ela py-8">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="mt-4 h-10 w-2/3 max-w-xl" />
        <Skeleton className="mt-3 h-4 w-48" />
        <div className="mt-6 grid gap-2 sm:grid-cols-4 sm:grid-rows-2">
          <Skeleton className="aspect-[4/3] rounded-xl sm:col-span-2 sm:row-span-2 sm:min-h-[380px]" />
          <Skeleton className="hidden aspect-[4/3] rounded-xl sm:block" />
          <Skeleton className="hidden aspect-[4/3] rounded-xl sm:block" />
          <Skeleton className="hidden aspect-[4/3] rounded-xl sm:block" />
          <Skeleton className="hidden aspect-[4/3] rounded-xl sm:block" />
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-4">
            <Skeleton className="h-7 w-32" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="mt-6 h-24 w-full rounded-xl" />
          </div>
          <Skeleton className="h-[420px] w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export function AccountLoadingSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-9 w-48" />
      <Skeleton className="h-4 w-72 max-w-full" />
      <div className="mt-8 max-w-lg space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Skeleton className="h-11 w-full rounded-lg" />
          <Skeleton className="h-11 w-full rounded-lg" />
        </div>
        <Skeleton className="h-11 w-full rounded-lg" />
        <Skeleton className="h-11 w-full rounded-lg" />
        <Skeleton className="h-11 w-36 rounded-lg" />
      </div>
    </div>
  );
}
