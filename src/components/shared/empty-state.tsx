export function EmptyState({
  title = "Aucun résultat",
  description = "Revenez bientôt ou affinez vos critères.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="py-16 text-center">
      <h2 className="text-2xl text-[var(--ela-black)]">{title}</h2>
      <p className="mt-2 text-[var(--ela-muted)]">{description}</p>
    </div>
  );
}
