
import { useState } from "react";
import Secondarybar from "../components/Secondarybar";
import Topbar from "../components/Topbar";
import CartDrawer from "../components/cart/CartDrawer";

function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen((prev) => !prev);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav aria-label="Main navigation" className="relative z-40 sticky top-0">
      <Topbar
        toggleCart={toggleCart}
        toggleMobileMenu={toggleMobileMenu}
        isMobileMenuOpen={isMobileMenuOpen}
      />

      <Secondarybar
        isMobileMenuOpen={isMobileMenuOpen}
        closeMobileMenu={closeMobileMenu}
      />

      <CartDrawer
        isCartOpen={isCartOpen}
        toggleCart={toggleCart}
      />
    </nav>
  );
}

export default Navbar;
