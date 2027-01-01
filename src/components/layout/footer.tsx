import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { footerNav, site } from "@/content/site";

function FooterLinkGroup({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
        {title}
      </h2>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link
              href={link.href}
              className="rounded-sm text-sm text-navy-100 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo variant="footer" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-100">
              {site.tagline} A one-time contract and subscription audit
              service.
            </p>
            <a
              href={`mailto:${site.contactEmail}`}
              className="mt-4 inline-flex items-center gap-2 rounded-sm text-sm text-navy-100 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {site.contactEmail}
            </a>
          </div>

          <FooterLinkGroup
            title="Company"
            links={[...footerNav.company, ...footerNav.contact]}
          />
          <FooterLinkGroup title="Services" links={footerNav.services} />
          <FooterLinkGroup title="Legal" links={footerNav.legal} />
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-navy-100">{site.copyright}</p>
          <p className="text-xs text-navy-500">
            {site.category}
          </p>
        </div>
      </div>
    </footer>
  );
}
