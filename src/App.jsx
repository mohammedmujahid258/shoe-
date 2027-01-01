import { useEffect, useState } from "react";
import LuxuryNavbar from "./components/LuxuryNavbar.jsx";
import Hero from "./components/Hero.jsx";
import CollectionPage from "./components/CollectionPage.jsx";
import ArtOfFootwear from "./components/ArtOfFootwear.jsx";
import AboutPage from "./components/AboutPage.jsx";
import SiteFooter from "./components/SiteFooter.jsx";

function isAboutPath(pathname) {
  return /^\/about\/?$/i.test(pathname);
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("loafer");
  const [selectedColour, setSelectedColour] = useState("brown");
  const [currentPage, setCurrentPage] = useState(() =>
    isAboutPath(window.location.pathname) ? "about" : "home"
  );

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(isAboutPath(window.location.pathname) ? "about" : "home");
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigateTo = (page, hash = "") => {
    const targetUrl = page === "about" ? "/about" : hash ? `/${hash}` : "/";
    if (window.location.pathname !== (page === "about" ? "/about" : "/")) {
      window.history.pushState({}, "", targetUrl);
    }
    setCurrentPage(page);
    if (page === "home" && hash) {
      requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSelectCategory = (cat) => {
    if (currentPage !== "home") {
      navigateTo("home", "");
    }
    setSelectedCategory(cat);
  };

  const handleInspectShoe = (item) => {
    setSelectedCategory(item.category);
    setSelectedColour(item.colourKey);
    document.getElementById("art-of-footwear")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site-shell">
      <div className="global-site-bg" aria-hidden="true" />
      <LuxuryNavbar
        selectedCategory={selectedCategory}
        currentPage={currentPage}
        onSelectCategory={handleSelectCategory}
        onNavigateHome={() => navigateTo("home", "")}
        onNavigateCollection={() => navigateTo("home", "#collection")}
        onNavigateAbout={() => navigateTo("about")}
      />
      <main>
        {currentPage === "about" ? (
          <AboutPage />
        ) : (
          <>
            <Hero
              selectedCategory={selectedCategory}
              selectedColour={selectedColour}
              onSelectColour={setSelectedColour}
            />
            <CollectionPage
              selectedCategory={selectedCategory}
              selectedColour={selectedColour}
              onInspectShoe={handleInspectShoe}
            />
            <ArtOfFootwear />
          </>
        )}
      </main>
      <SiteFooter
        onNavigateHome={() => navigateTo("home", "")}
        onNavigateCollection={() => navigateTo("home", "#collection")}
        onNavigateAbout={() => navigateTo("about")}
      />
    </div>
  );
}
