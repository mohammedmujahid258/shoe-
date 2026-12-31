import { useRef, useState } from "react";
import LoadingScreen from "./components/LoadingScreen.jsx";
import Navbar from "./components/Navbar.jsx";
import ChapterThread from "./components/ChapterThread.jsx";
import Hero from "./components/Hero.jsx";
import ManufacturingDocumentary from "./components/ManufacturingDocumentary.jsx";
import ManufacturingChapters from "./components/ManufacturingChapters.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import { CheckoutDialog, SearchDialog } from "./components/Dialogs.jsx";

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState([]);

  const searchDialogRef = useRef(null);
  const checkoutDialogRef = useRef(null);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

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
        <ManufacturingChapters />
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
