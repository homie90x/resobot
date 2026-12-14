import Link from "next/link";

const links = [
  { href: "/menu", label: "Menu" },
  { href: "/", label: "Home" },
  { href: "/help", label: "Help" },
];

export default function SiteNav() {
  return (
    <nav
      aria-label="Main navigation"
      className="flex w-full justify-between items-center"
    >
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="hover:opacity-80 transition"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
