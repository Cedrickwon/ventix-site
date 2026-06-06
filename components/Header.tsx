import Link from "next/link";
import type { ReactNode } from "react";

const navItems = [
  {
    href: "/about",
    label: "BRAND",
    dropdown: ["Ventix Story", "Outdoor System", "Sustainability"]
  },
  {
    href: "/products",
    label: "PRODUCTS",
    dropdown: ["Camping", "Hiking", "Pet Outdoor", "Accessories"]
  },
  {
    href: "/contact",
    label: "COMMUNITY",
    dropdown: ["News", "Reviews", "Family Camp Guide"]
  },
  {
    href: "/contact",
    label: "NOTICE",
    dropdown: ["Notice", "Delivery", "Support"]
  }
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-stone/85 backdrop-blur-xl">
      <nav className="mx-auto max-w-7xl px-5 text-sm">
        <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center">
          <div className="hidden items-center gap-5 lg:gap-7 md:flex">
            {navItems.map((item) => (
              <div className="group relative" key={item.label}>
                <Link
                  className="text-xs font-semibold tracking-[0.1em] text-ink/75 transition hover:text-ink lg:tracking-[0.14em]"
                  href={item.href}
                >
                  {item.label}
                </Link>
                <div className="invisible absolute left-1/2 top-8 w-52 -translate-x-1/2 rounded-lg border border-black/10 bg-white/95 p-3 opacity-0 shadow-soft backdrop-blur transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="grid gap-1">
                    {item.dropdown.map((dropdownItem) => (
                      <Link
                        className="rounded-md px-3 py-2 text-sm font-medium text-ink/65 transition hover:bg-stone hover:text-ink"
                        href={item.href}
                        key={dropdownItem}
                      >
                        {dropdownItem}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/"
            className="justify-self-center text-base font-extrabold tracking-[0.24em] text-ink"
          >
            VENTIX
          </Link>

          <div className="flex items-center justify-end gap-2">
            <IconLink href="/contact" label="로그인">
              <path d="M12 12.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
              <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
            </IconLink>
            <IconLink href="/contact" label="장바구니">
              <path d="M6.2 7h15l-1.7 8.5H8L6.2 7Z" />
              <path d="M6.2 7 5.6 4H3" />
              <path d="M9 20h.01M18 20h.01" />
            </IconLink>
            <IconLink href="/products" label="검색">
              <path d="m20 20-4.2-4.2" />
              <path d="M10.8 17.2a6.4 6.4 0 1 0 0-12.8 6.4 6.4 0 0 0 0 12.8Z" />
            </IconLink>
          </div>
        </div>

        <div className="flex gap-5 overflow-x-auto border-t border-black/5 py-3 md:hidden">
          {navItems.map((item) => (
            <Link
              className="shrink-0 text-xs font-semibold tracking-[0.14em] text-ink/75"
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

function IconLink({
  children,
  href,
  label
}: {
  children: ReactNode;
  href: string;
  label: string;
}) {
  return (
    <Link
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full text-ink/70 transition hover:bg-white hover:text-ink"
      href={href}
    >
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        {children}
      </svg>
    </Link>
  );
}
