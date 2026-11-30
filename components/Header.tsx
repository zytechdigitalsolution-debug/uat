"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { isPlaceholder, mainNav, primaryCta, servicesMenu, site } from "@/content/site";

function ContactLink({ kind, value }: { kind: "email" | "phone"; value: string }) {
  const icon =
    kind === "email" ? (
      <Mail className="size-3.5" aria-hidden="true" />
    ) : (
      <Phone className="size-3.5" aria-hidden="true" />
    );
  const label = kind === "email" ? "Email" : "Phone";
  if (isPlaceholder(value)) {
    return (
      <span className="inline-flex items-center gap-1.5">
        {icon}
        <span className="sr-only">{label}: </span>
        {value}
      </span>
    );
  }
  const href = kind === "email" ? `mailto:${value}` : `tel:${value.replace(/[^\d+]/g, "")}`;
  return (
    <a href={href} className="inline-flex items-center gap-1.5 hover:text-white">
      {icon}
      <span className="sr-only">{label}: </span>
      {value}
    </a>
  );
}

function ServicesDropdown({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // Close when the route changes (state adjusted during render, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!wrapperRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-[0.95rem] font-medium hover:text-fix ${
          active ? "text-fix" : "text-ink"
        }`}
      >
        Services
        <ChevronDown
          className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute top-full left-1/2 z-50 w-[22rem] -translate-x-1/2 pt-2"
      >
        <ul className="rounded-2xl border border-rule bg-white p-2 shadow-xl">
          {servicesMenu.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-lg px-3 py-2.5 hover:bg-surface"
                onClick={() => setOpen(false)}
              >
                <span className="block text-sm font-semibold text-ink">{item.label}</span>
                <span className="block text-sm text-muted">{item.description}</span>
              </Link>
            </li>
          ))}
          <li className="mt-1 border-t border-rule pt-1">
            <Link
              href="/services"
              className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-find hover:bg-surface"
              onClick={() => setOpen(false)}
            >
              All services
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileId = useId();

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 bg-white/95 shadow-[0_1px_0_var(--color-rule)] backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="on-dark bg-ink text-soft">
        <div className="container-content flex h-9 items-center justify-end gap-5 text-xs sm:justify-between sm:text-[0.8rem]">
          <p className="hidden sm:block">Security as a Service for growing businesses in India</p>
          <div className="flex items-center gap-4 sm:gap-6">
            <ContactLink kind="email" value={site.contact.email} />
            {site.contact.phone && <ContactLink kind="phone" value={site.contact.phone} />}
          </div>
        </div>
      </div>

      <div className="container-content flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link href="/" className="shrink-0 rounded-md" aria-label="Zytech home">
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG logo, no optimisation needed */}
          <img src="/zytech-logo.svg" alt="" width={150} height={36} className="h-9 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <li>
              <Link
                href={mainNav[0]!.href}
                aria-current={isActive(mainNav[0]!.href) ? "page" : undefined}
                className="rounded-md px-3 py-2 text-[0.95rem] font-medium text-ink hover:text-fix aria-[current=page]:text-fix"
              >
                {mainNav[0]!.label}
              </Link>
            </li>
            <li>
              <ServicesDropdown active={isActive("/services")} />
            </li>
            {mainNav.slice(2).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="rounded-md px-3 py-2 text-[0.95rem] font-medium text-ink hover:text-fix aria-[current=page]:text-fix"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={primaryCta.href}
            className="btn hidden btn-primary !px-5 text-sm md:inline-flex"
          >
            Free Cyber Risk Snapshot
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md text-ink hover:bg-surface lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls={mobileId}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? (
              <X className="size-6" aria-hidden="true" />
            ) : (
              <Menu className="size-6" aria-hidden="true" />
            )}
            <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <nav
        id={mobileId}
        aria-label="Mobile"
        hidden={!mobileOpen}
        className="max-h-[calc(100dvh-6.25rem)] overflow-y-auto border-t border-rule bg-white lg:hidden"
      >
        <ul className="container-content py-3">
          <li>
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className="block rounded-md px-2 py-3 font-medium aria-[current=page]:text-fix"
            >
              Home
            </Link>
          </li>
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="block rounded-md px-2 py-3 font-medium aria-[current=page]:text-fix"
              >
                {item.label}
              </Link>
              {item.href === "/services" && (
                <ul className="mb-2 ml-3 border-l border-rule pl-3">
                  {servicesMenu.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="block rounded-md px-2 py-2 text-sm text-muted">
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              aria-current={isActive("/contact") ? "page" : undefined}
              className="block rounded-md px-2 py-3 font-medium aria-[current=page]:text-fix"
            >
              Contact
            </Link>
          </li>
          <li className="pt-2 pb-3">
            <Link href={primaryCta.href} className="btn w-full btn-primary">
              {primaryCta.label}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
