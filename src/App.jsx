import { useRef, useState } from "react";
import LoadingScreen from "./components/LoadingScreen.jsx";
import Navbar from "./components/Navbar.jsx";
import ChapterThread from "./components/ChapterThread.jsx";
import Hero from "./components/Hero.jsx";
import ManufacturingDocumentary from "./components/ManufacturingDocumentary.jsx";
import ManufacturingStages from "./components/ManufacturingStages.jsx";
import Page5MasterAssembly from "./components/Page5MasterAssembly.jsx";
import EditorialStory from "./components/EditorialStory.jsx";
import AnatomyOfCraftsmanship from "./components/AnatomyOfCraftsmanship.jsx";
import TheCollection from "./components/TheCollection.jsx";
import VirtualAtelier from "./components/VirtualAtelier.jsx";
import AureliusAtelier from "./components/AureliusAtelier.jsx";
import PopularProducts from "./components/PopularProducts.jsx";
import Page5BespokeEdition from "./components/Page5BespokeEdition.jsx";
import BrownFormalSeries from "./components/BrownFormalSeries.jsx";
import WebGLModelViewer from "./components/WebGLModelViewer.jsx";
import Page2Story from "./components/Page2Story.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import { CheckoutDialog, SearchDialog } from "./components/Dialogs.jsx";
import { PRODUCT_STORIES } from "./data/productStories.js";

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState([]);
  const [activeStory, setActiveStory] = useState(null);
  const [selectedSpec, setSelectedSpec] = useState({
    title: "Batch No. 04 Bespoke Oxford",
    finishLabel: "Espresso Calf",
    size: "UK 8",
    price: 395,
  });

  const searchDialogRef = useRef(null);
  const checkoutDialogRef = useRef(null);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const handleAddItem = (newItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === newItem.id);
      if (existing) {
        return prev.map((i) => (i.id === newItem.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...newItem, qty: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleCheckoutFromCart = () => {
    setCartOpen(false);
    setCheckoutItems(cartItems);
    checkoutDialogRef.current?.showModal();
  };

  return (
    <div style={{ backgroundColor: "#121316" }}>
      <LoadingScreen />
      <Navbar
        cartCount={cartCount}
        onOpenSearch={() => searchDialogRef.current?.showModal()}
        onOpenCart={() => setCartOpen(true)}
      />
      <ChapterThread />

      <main>
        <Hero />
        <ManufacturingDocumentary />
        <EditorialStory onOpenFeaturedStory={() => setActiveStory(PRODUCT_STORIES["oxford-04"])} />
        <ManufacturingStages />
        <Page5MasterAssembly />
        <AnatomyOfCraftsmanship />
        <AureliusAtelier
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
          onAddItem={handleAddItem}
        />
        <PopularProducts onAddItem={handleAddItem} onOpenStory={setActiveStory} />
        <Page5BespokeEdition onAddItem={handleAddItem} />
        <BrownFormalSeries onAddItem={handleAddItem} onOpenStory={setActiveStory} />
        <WebGLModelViewer />
        <TheCollection
          onAddItem={handleAddItem}
          onSelectSpec={setSelectedSpec}
          onOpenStory={setActiveStory}
        />
        <VirtualAtelier onReserveBatch={handleAddItem} selectedSpec={selectedSpec} />
      </main>

      <Page2Story
        story={activeStory}
        onClose={() => setActiveStory(null)}
        onReserve={handleAddItem}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onCheckout={handleCheckoutFromCart}
      />

      <SearchDialog dialogRef={searchDialogRef} />
      <CheckoutDialog dialogRef={checkoutDialogRef} items={checkoutItems} />
    </div>
  );
}
