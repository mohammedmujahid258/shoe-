import { useEffect, useRef, useState } from "react";
import { Menu, Search, ShoppingBag } from "lucide-react";

const NAV_ITEMS = [
  { href: "#hero", label: "Home" },
  { href: "#manufacturing", label: "Making Of" },
  { href: "#anatomy", label: "Anatomy" },
  { href: "#aurelius", label: "The Oxford" },
  { href: "#webgl-viewer", label: "3D Viewer" },
  { href: "#collection", label: "Collection" },
  { href: "#atelier", label: "Atelier" },
];

export default function Navbar({ cartCount, onOpenSearch, onOpenCart }) {
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const menuRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isWide, setIsWide] = useState(false);
  const [activeHash, setActiveHash] = useState("#hero");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.querySelector(item.href)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return undefined;

    let lastWidth = 0;

    const syncLayout = () => {
      const wasOpen = menu.matches(":popover-open");
      header.classList.add("is-measuring", "is-wide");
      const fitsInline = inner.scrollWidth <= inner.clientWidth;

      if (fitsInline) {
        menu.removeAttribute("popover");
        if (wasOpen) menu.hidePopover?.();
        setIsWide(true);
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        setIsWide(false);
        if (wasOpen) {
          try {
            menu.showPopover?.();
          } catch {
            // Ignore if already open
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    syncLayout();

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const width = entry.contentRect.width;
        if (header.classList.contains("is-wide") || width > lastWidth) {
          lastWidth = width;
          syncLayout();
        } else {
          lastWidth = width;
        }
      }
    });
    ro.observe(header);
    ro.observe(menu);

    return () => ro.disconnect();
  }, []);

  const handleNavClick = () => {
    if (!isWide && menuRef.current) {
      menuRef.current.hidePopover?.();
    }
  };

  return (
    <header
      ref={headerRef}
      id="site-header"
      className={`site-header${isWide ? " is-wide" : ""}${isScrolled ? " is-scrolled" : ""}`}
    >
      <div ref={innerRef} className="header-inner">
        <a className="site-logo" href="#hero" aria-label="VALOR Home">
          <svg className="logo-mark" viewBox="0 0 64 56" width="24" height="21" fill="none" aria-hidden="true">
            <path d="M6 6L32 50L58 6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17 6L32 32L47 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
          </svg>
          <span>VALOR</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <ul ref={menuRef} id="site-menu" className="site-menu" {...{ popover: "auto" }}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={activeHash === item.href ? "page" : undefined}
                  onClick={handleNavClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn"
            type="button"
            onClick={onOpenSearch}
            aria-label="Search collection"
          >
            <Search size={19} strokeWidth={1.6} aria-hidden="true" />
          </button>

          <button
            className="icon-btn cart-trigger"
            type="button"
            onClick={onOpenCart}
            aria-label="Open shopping bag"
          >
            <ShoppingBag size={19} strokeWidth={1.6} aria-hidden="true" />
            <span className="cart-badge" hidden={cartCount === 0}>
              {cartCount}
            </span>
          </button>

          <button
            className="menu-button icon-btn"
            type="button"
            {...{ popovertarget: "site-menu", popovertargetaction: "toggle" }}
            aria-controls="site-menu"
            aria-label="Toggle navigation menu"
          >
            <Menu size={20} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
