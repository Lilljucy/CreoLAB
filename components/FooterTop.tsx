import Link from "next/link";

type NavLink = { href: string; label: string };

export default function FooterTop({ links }: { links: NavLink[] }) {
  return (
    <div className="footer-top">
      <div className="footer-top-links">
        {links.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
