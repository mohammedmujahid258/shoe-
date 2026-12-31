import { useRef, useState } from "react";
import LoadingScreen from "./components/LoadingScreen.jsx";
import Navbar from "./components/Navbar.jsx";
import ChapterThread from "./components/ChapterThread.jsx";
import Hero from "./components/Hero.jsx";
import ManufacturingDocumentary from "./components/ManufacturingDocumentary.jsx";
import ManufacturingChapters from "./components/ManufacturingChapters.jsx";
import BrownFormalSeries from "./components/BrownFormalSeries.jsx";
import PopularProducts from "./components/PopularProducts.jsx";
import HeirloomFinale from "./components/HeirloomFinale.jsx";
import ProductDetailView from "./components/ProductDetailView.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import { CheckoutDialog, SearchDialog } from "./components/Dialogs.jsx";

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState([]);
  const [activeProduct, setActiveProduct] = useState(null);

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
        <ManufacturingChapters />
        <BrownFormalSeries onAddItem={handleAddItem} onOpenStory={(s) => setActiveProduct(s)} />
        <PopularProducts onAddItem={handleAddItem} onOpenStory={setActiveProduct} />
        <HeirloomFinale
          onProceedCheckout={() => {
            if (cartItems.length === 0) {
              handleAddItem({
                id: "heirloom-monk-07-us8",
                title: "THE MONK STRAP // No. 07",
                variant: "Deep Chestnut Full-Grain • US 8",
                price: 385,
                image: "/images/heirloom-finale.jpg",
              });
            } else {
              setCartOpen(true);
            }
          }}
        />
      </main>

      <ProductDetailView
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddItem={handleAddItem}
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
