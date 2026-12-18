import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { profile, services } from "@/lib/profile";

export const Route = createFileRoute("/services")({ component: ServicesPage });

function ServicesPage() {
  return (
    <SiteShell backTo="/" backLabel="Links" width="prose">
      <header className="reveal reveal-1 mb-8">
        <p className="text-xs font-medium tracking-wide text-accent uppercase">Services</p>
        <h1 className="font-display mt-2 text-3xl leading-tight font-medium tracking-tight text-ink">
          A backend that stays up
        </h1>
        <p className="mt-3 text-base leading-normal text-muted">
          For early-stage founders. Prices are in USD and fixed before the work starts. They sit at
          the top of current Kenya freelance rates for backend work, and under typical US and EU
          fixed-price audits and sprints.
        </p>
      </header>

      <div className="flex flex-col gap-4">
        {services.map((offer) => (
          <article key={offer.name} className="rounded-lg bg-surface px-4 py-4 elevated">
            <h2 className="font-display text-xl font-medium tracking-tight text-ink">{offer.name}</h2>
            <p className="mt-1 text-sm font-medium text-accent">{offer.price}</p>
            <p className="mt-3 text-base leading-normal text-muted">{offer.body}</p>
          </article>
        ))}
      </div>

      <a
        href={profile.booking}
        target="_blank"
        rel="noreferrer"
        className="mt-8 flex min-h-12 items-center justify-center rounded-lg bg-accent px-4 text-center text-sm font-medium text-accent-fg"
      >
        Book a free 20-minute backend review
      </a>
    </SiteShell>
  );
}
