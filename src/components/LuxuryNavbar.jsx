import { useState } from "react";
import { Menu, X } from "lucide-react";

const CATEGORIES = [
  { id: "loafer", label: "LOAFER" },
  { id: "formal", label: "FORMAL" },
];

export default function LuxuryNavbar({
  selectedCategory = "loafer",
  currentPage = "home",
  onSelectCategory,
  onNavigateHome,
  onNavigateCollection,
  onNavigateAbout,
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="valor-nav">
        <a
          href="/"
          className="valor-wordmark"
          aria-label="VALOR Home"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome?.();
          }}
        >
          VALOR
        </a>

        <div className="valor-cat-switch" role="tablist" aria-label="Shoe collection category">
          {CATEGORIES.map((cat) => {
            const isActive = currentPage === "home" && cat.id === selectedCategory;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory?.(cat.id)}
                className={`valor-cat-btn${isActive ? " is-active" : ""}`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <nav className="valor-nav-right" aria-label="Page navigation">
          <a
            href="/"
            className={`valor-nav-link-top${currentPage === "home" ? " is-active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome?.();
            }}
          >
            HOME
          </a>
          <a
            href="/#collection"
            className="valor-nav-link-top"
            onClick={(e) => {
              e.preventDefault();
              onNavigateCollection?.();
            }}
          >
            COLLECTION
          </a>
          <a
            href="/about"
            className={`valor-nav-link-top${currentPage === "about" ? " is-active" : ""}`}
            aria-current={currentPage === "about" ? "page" : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigateAbout?.();
            }}
          >
            ABOUT
          </a>
          <button
            type="button"
            className="valor-nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </nav>
      </header>

      {open && (
        <nav className="valor-mobile-menu" aria-label="Mobile Navigation">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`valor-mobile-cat${currentPage === "home" && cat.id === selectedCategory ? " is-active" : ""}`}
              onClick={() => {
                onSelectCategory?.(cat.id);
                setOpen(false);
              }}
            >
              {cat.label}
            </button>
          ))}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome?.();
              setOpen(false);
            }}
          >
            HOME
          </a>
          <a
            href="/#collection"
            onClick={(e) => {
              e.preventDefault();
              onNavigateCollection?.();
              setOpen(false);
            }}
          >
            COLLECTION
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              onNavigateAbout?.();
              setOpen(false);
            }}
          >
            ABOUT
          </a>
        </nav>
      )}
    </>
  );
}
