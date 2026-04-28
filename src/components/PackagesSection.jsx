import PackageCard from "./PackageCard";
export default function PackagesSection({ packages, fallbackPackages, searchNote, allPackagesHref = "#/domestic" }) {
  const visiblePackages = packages.length ? packages : fallbackPackages;

  return (
    <section className="section soft" id="packages">
      <div className="mx-auto max-w-7xl rounded-[32px] border border-line/80 bg-white px-6 py-8 shadow-soft md:px-8 md:py-10 lg:px-10 lg:py-12">
        <div className="mb-8 grid gap-6 border-b border-line/80 pb-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow">Tour packages</p>
            <h2 className="max-w-2xl">Featured packages with real starting budgets</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted md:text-lg">
              Handpicked trips with clear pricing, strong inclusions, and fast enquiry options.
            </p>
            {searchNote && <p className="section-note mt-4">{searchNote}</p>}
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <span className="inline-flex min-h-11 items-center rounded-full border border-line bg-slate-50 px-4 text-sm font-extrabold text-muted">
              {visiblePackages.length} featured trips
            </span>
            <a
              href={allPackagesHref}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-ink px-5 font-extrabold text-white transition hover:-translate-y-0.5"
            >
              All Packages
            </a>
          </div>
        </div>

        <div className="package-grid lg:auto-rows-fr">
          {visiblePackages.map((item) => (
            <PackageCard item={item} key={item.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}
