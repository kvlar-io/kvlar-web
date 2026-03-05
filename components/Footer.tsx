import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-8 py-10 sm:flex-row sm:items-center">
        <p className="font-mono text-xs text-text-muted">
          &copy; {new Date().getFullYear()} Kvlar. Apache 2.0 License.
        </p>
        <div className="flex items-center gap-8">
          {[
            { href: "/shield", label: "Shield" },
            { href: "/radar", label: "Radar" },
            { href: "/docs", label: "Docs" },
            { href: "/blog", label: "Blog" },
            { href: "/privacy", label: "Privacy" },
            { href: "/blog/rss.xml", label: "RSS" },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-mono text-xs uppercase tracking-wider text-text-muted transition-colors hover:text-text"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://github.com/kvlar-io/kvlar"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-wider text-text-muted transition-colors hover:text-text"
          >
            GitHub
          </a>
          <a
            href="https://x.com/kvlar_io"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-wider text-text-muted transition-colors hover:text-text"
          >
            X
          </a>
        </div>
      </div>
    </footer>
  );
}
