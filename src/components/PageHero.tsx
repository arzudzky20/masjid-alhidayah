export default function PageHero({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-primary-900 to-primary-700 text-white">
      <div className="pattern-islamic absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl">{title}</h1>
        {subtitle && <p className="mt-2 max-w-2xl text-sm text-primary-100 sm:text-base">{subtitle}</p>}
      </div>
    </section>
  );
}
