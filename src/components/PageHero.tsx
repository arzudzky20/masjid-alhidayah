export default function PageHero({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="pattern-islamic bg-linear-to-br from-primary-900 to-primary-700 text-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h1 className="text-3xl font-extrabold md:text-4xl">{title}</h1>
        {subtitle && <p className="mt-2 max-w-2xl text-primary-100">{subtitle}</p>}
      </div>
    </section>
  );
}
