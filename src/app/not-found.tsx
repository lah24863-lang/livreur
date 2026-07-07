import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">404</p>
      <h1 className="mt-3 text-4xl font-semibold text-slate-900">Page introuvable</h1>
      <p className="mt-4 text-lg leading-8 text-slate-600">
        Cette page n’existe pas encore, mais vous pouvez retrouver les meilleurs services de livraison à Marrakech.
      </p>
      <Link href="/" className="mt-8 rounded-full bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-700">
        Retour à l’accueil
      </Link>
    </div>
  );
}
