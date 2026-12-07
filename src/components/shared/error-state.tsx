export function ErrorState({
  title = "Une erreur est survenue",
  message,
}: {
  title?: string;
  message?: string;
}) {
  return (
    <div className="py-16 text-center">
      <h2 className="text-2xl text-[var(--ela-black)]">{title}</h2>
      {message ? <p className="mt-2 text-[var(--ela-muted)]">{message}</p> : null}
    </div>
  );
}
