import { useRef, useState } from "react";
import LoadingScreen from "./components/LoadingScreen.jsx";
import Navbar from "./components/Navbar.jsx";
import ChapterThread from "./components/ChapterThread.jsx";
import Hero from "./components/Hero.jsx";
import AnatomyOfCraftsmanship from "./components/AnatomyOfCraftsmanship.jsx";
import WearersJourney from "./components/WearersJourney.jsx";
import TheCollection from "./components/TheCollection.jsx";
import VirtualAtelier from "./components/VirtualAtelier.jsx";
import AureliusAtelier from "./components/AureliusAtelier.jsx";
import PopularProducts from "./components/PopularProducts.jsx";
import Page5BespokeEdition from "./components/Page5BespokeEdition.jsx";
import BrownFormalSeries from "./components/BrownFormalSeries.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import { CheckoutDialog, SearchDialog } from "./components/Dialogs.jsx";

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState([]);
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
        <AnatomyOfCraftsmanship />
        <AureliusAtelier
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
          onAddItem={handleAddItem}
        />
        <PopularProducts onAddItem={handleAddItem} />
        <Page5BespokeEdition onAddItem={handleAddItem} />
        <BrownFormalSeries onAddItem={handleAddItem} />
        <WearersJourney />
        <TheCollection onAddItem={handleAddItem} onSelectSpec={setSelectedSpec} />
        <VirtualAtelier onReserveBatch={handleAddItem} selectedSpec={selectedSpec} />
      </main>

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
