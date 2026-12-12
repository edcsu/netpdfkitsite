import Link from "next/link";
import { SiteLogo } from "@/components/site-logo";
import { docsNav } from "@/content/docs/nav";
import {
  API_REFERENCE_URL,
  GITHUB_URL,
  NUGET_URL,
  siteConfig,
} from "@/lib/site";

const resources = [
  { href: "/docs", label: "Documentation" },
  { href: API_REFERENCE_URL, label: "API reference" },
  { href: "/previewer", label: "Previewer" },
  { href: "/releases", label: "Releases" },
];

const project = [
  { href: GITHUB_URL, label: "GitHub" },
  { href: NUGET_URL, label: "NuGet" },
  { href: `${GITHUB_URL}/issues`, label: "Issues" },
  { href: `${GITHUB_URL}/blob/main/LICENSE`, label: "License" },
];

export function SiteFooter() {
  const guides = docsNav[0].items;

  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <SiteLogo />
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            {siteConfig.tagline}
          </p>
        </div>

        <FooterColumn
          title="Guides"
          links={guides.map((g) => ({
            href: `/docs/${g.slug}`,
            label: g.title,
          }))}
        />
        <FooterColumn title="Resources" links={resources} />
        <FooterColumn title="Project" links={project} />
      </div>

      <div className="flex items-center justify-between gap-4 border-t py-4 text-muted-foreground text-sm px-4">
        <p>&copy; {new Date().getFullYear()} Released under the MIT</p>
        <p>Built on PDFsharp, PdfPig, PDFtoImage, ZXing.Net, and Svg.Skia.</p>
        <a
          href="https://www.buymeacoffee.com/skeda"
          rel="noreferrer noopener"
          target="_blank"
        >
          <span className="sr-only">Buy Me A Coffee</span>
          <img
            src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png"
            alt="Buy Me A Coffee"
            className="h-9"
          />
        </a>
        <p className="inline-flex items-center gap-1">
          <span>Built by</span>
          <a
            aria-label="x/twitter"
            className="inline-flex items-center gap-1 text-foreground/80 hover:text-foreground hover:underline"
            href={"https://x.com/shabanwtf"}
            rel="noreferrer"
            target="_blank"
          >
            <img
              alt="shaban"
              className="size-4 rounded-full"
              height="auto"
              src="https://github.com/edcsu.png"
              width="auto"
            />
            Keith
          </a>
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="mb-3 text-sm font-semibold">{title}</p>
      <ul className="flex flex-col gap-2 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            {link.href.startsWith("/") ? (
              <Link
                href={link.href}
                className="text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </Link>
            ) : (
              <a
                href={link.href}
                className="text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
