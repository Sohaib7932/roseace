"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { partners } from "@/content/site";
import { Icon } from "./icons";

export function Header() {
  const [menu, setMenu] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const path = usePathname();
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const partnerToggle = useRef<HTMLButtonElement>(null);
  function close() {
    setMenu(false);
    setDropdown(false);
  }
  useEffect(() => {
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  return (
    <header
      ref={header}
      id="top"
      className="shell header"
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        if (dropdown) {
          setDropdown(false);
          partnerToggle.current?.focus();
        } else if (menu) {
          close();
          toggle.current?.focus();
        }
      }}
    >
      <Link href="/" className="logo" aria-label="Roseace home" onClick={close}>
        <Image
          src="/images/roseace.webp"
          width={303}
          height={126}
          unoptimized
          loading="eager"
          alt="Roseace — Think Technology, Think Roseace"
        />
      </Link>
      <button
        ref={toggle}
        className="nav-toggle"
        aria-controls="navigation"
        aria-expanded={menu}
        aria-label={menu ? "Close menu" : "Open menu"}
        onClick={() => {
          setMenu(!menu);
          setDropdown(false);
        }}
      >
        <Icon name={menu ? "close" : "menu"} size={26} />
      </button>
      <nav
        aria-label="Main"
        id="navigation"
        className={menu ? "shown" : ""}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) close();
        }}
      >
        <Link href="/" aria-current={path === "/" ? "page" : undefined}>
          Home
        </Link>
        <div
          className="partner-menu"
          onMouseLeave={() => {
            if (!menu) setDropdown(false);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setDropdown(false);
          }}
        >
          <Link
            href="/our-partners/"
            onMouseEnter={() => {
              if (matchMedia("(hover: hover) and (min-width: 861px)").matches) setDropdown(true);
            }}
            aria-current={path === "/our-partners/" ? "page" : undefined}
          >
            Our Partners
          </Link>
          <button
            ref={partnerToggle}
            aria-label="Toggle partner links"
            aria-expanded={dropdown}
            aria-controls="partner-links"
            onClick={() => setDropdown(!dropdown)}
          >
            <Icon name="down" size={17} />
          </button>
          <div id="partner-links" className={dropdown ? "open" : ""}>
            {partners.map((p) => (
              <Link key={p.slug} href={`/${p.slug}/`}>
                {p.name}
                <Icon name="diagonal" size={15} />
              </Link>
            ))}
          </div>
        </div>
        <Link
          href="/contact-us/"
          className="pill dark"
          aria-current={path === "/contact-us/" ? "page" : undefined}
        >
          Contact Us <Icon name="diagonal" size={18} />
        </Link>
      </nav>
    </header>
  );
}
