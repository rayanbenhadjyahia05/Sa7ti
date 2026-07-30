import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
      <p className="text-xl text-ink mb-2">Page introuvable</p>
      <p className="text-ink-muted mb-8">
        La page que vous cherchez n&apos;existe pas.
      </p>
      <Link
        href="/fr"
        className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors font-medium"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
