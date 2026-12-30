export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center">
      <div className="max-w-xl space-y-4 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          GrowerLink · FarmX Packages 1B &amp; 1C
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          FarmX Web Console
        </h1>
        <p className="text-sm text-slate-600">
          Môi trường Next.js, TailwindCSS, React Query, Axios, Zod và MapLibre GL
          JS đã sẵn sàng cho đội ngũ phát triển.
        </p>
      </div>
    </main>
  );
}
