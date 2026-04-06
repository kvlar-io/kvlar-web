import Link from "next/link";

const sdkPages = [
  { href: "/docs/sdk/overview", label: "Overview" },
  { href: "/docs/sdk/local-mode", label: "Local Mode" },
  { href: "/docs/sdk/cloud-mode", label: "Cloud Mode" },
  { href: "/docs/sdk/anthropic", label: "Anthropic Integration" },
  { href: "/docs/sdk/openai", label: "OpenAI Integration" },
  { href: "/docs/sdk/api-reference", label: "API Reference" },
];

interface SdkSideNavProps {
  currentPage?: string;
}

export function SdkSideNav({ currentPage }: SdkSideNavProps) {
  return (
    <nav className="hidden lg:block lg:w-56 lg:shrink-0">
      <div className="sticky top-24">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
          TypeScript SDK
        </p>
        <div className="space-y-1">
          {sdkPages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className={`block py-1 text-sm transition-colors hover:text-text ${
                currentPage === page.href
                  ? "font-medium text-accent"
                  : "text-text-muted"
              }`}
            >
              {page.label}
            </Link>
          ))}
        </div>
        <div className="mt-6 border-t border-border pt-4">
          <Link
            href="/docs/sdk"
            className="block py-1 text-sm text-text-muted transition-colors hover:text-text"
          >
            SDK Home
          </Link>
          <Link
            href="/docs"
            className="block py-1 text-sm text-text-muted transition-colors hover:text-text"
          >
            ← All Documentation
          </Link>
        </div>
      </div>
    </nav>
  );
}
