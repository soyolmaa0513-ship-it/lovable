import { useEffect } from "react";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MenuPanel from "./components/MenuPanel";
import { useShop } from "./lib/shop";
import About from "./pages/About";
import Account from "./pages/Account";
import Admin from "./pages/Admin";
import Checkout from "./pages/Checkout";
import Collections from "./pages/Collections";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Shop from "./pages/Shop";

export default function App() {
  const { page, toast, menuOpen, closeMenu, closeCart } = useShop();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        closeCart();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeMenu, closeCart]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!menuOpen) return;
      const panel = document.getElementById("menuPanel");
      const target = event.target as HTMLElement | null;
      if (panel && target && !panel.contains(target) && !target.closest(".menu-toggle")) {
        closeMenu();
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [menuOpen, closeMenu]);

  return (
    <div className="min-h-screen">
      <Header />
      <MenuPanel />

      <main id="home" style={{ display: page === "home" ? "block" : "none" }}>
        <Home />
      </main>

      {page === "shop" && <Shop />}
      {page === "collections" && <Collections />}
      {page === "about" && <About />}
      {page === "contact" && <Contact />}
      {page === "account" && <Account />}
      {page === "product" && <ProductDetail />}
      {page === "checkout" && <Checkout />}
      {page === "admin" && <Admin />}

      <Footer />
      <CartDrawer />
      <div className={`toast${toast ? " show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}
