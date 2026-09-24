/** Compact page header used by inner pages — deliberately not a giant hero. */
export default function PageHeader({ eyebrow, title, description, children, aside }) {
  return (
    <header className="relative overflow-hidden border-b border-esy-border bg-white">
      <div className="grid-motif-light pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-esy-green/10 blur-3xl" />
      <div className="container-page relative flex flex-col gap-8 py-10 sm:py-12 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl animate-fade-up">
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h1 className="text-3xl font-extrabold sm:text-4xl">{title}</h1>
          {description && <p className="mt-3 text-base leading-relaxed text-esy-text sm:text-[17px]">{description}</p>}
          {children}
        </div>
        {aside && <div className="animate-fade-up lg:shrink-0">{aside}</div>}
      </div>
    </header>
  )
}
