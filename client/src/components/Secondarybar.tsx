import { Link, useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const categories = ["T-shirt", "Hoodie", "Short", "Jeans"];

interface SecondarybarProps {
  isMobileMenuOpen: boolean;
  closeMobileMenu: () => void;
}

function Secondarybar({
  isMobileMenuOpen,
  closeMobileMenu,
}: SecondarybarProps) {
  const navigate = useNavigate();
  const handleClick = (category: string) => {
    navigate(`/products/filter?category=${encodeURIComponent(category)}`);
  };

  return (
    <nav aria-label="Main navigation" className="bg-gray-200">
      {/* Desktop navigation */}
      <ul className="hidden items-center justify-center gap-8 border-b border-b-gray-100 px-6 md:flex">
        <li className="block py-4 text-base text-gray-700 transition hover:text-black">
          <Link to={"/"}>Home</Link>
        </li>
        <li className="block py-4 text-base text-gray-700 transition hover:text-black">
          <Link to={"/products/filter"}>Shop</Link>
        </li>
        <li className="block py-4 text-base text-gray-700 transition hover:text-black">
          <Link to={"/"}>New Arrivals</Link>
        </li>
        <li className="block py-4 text-base text-gray-700 transition hover:text-black">
          <DropdownMenu>
            <DropdownMenuTrigger asChild className="cursor-pointer">
              <span>Categories</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="p-3 flex flex-col gap-2 cursor-pointer">
              {categories.map((category, index) => (
                <p key={index} onClick={() => handleClick(category)}>
                  {category}
                </p>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </li>
        <li className="block py-4 text-base text-gray-700 transition hover:text-black">
          <Link to={"/about"}>About Us</Link>
        </li>
        <li className="block py-4 text-base text-gray-700 transition hover:text-black">
          <Link to={"/contact"}>Contact</Link>
        </li>
      </ul>

      {/* Mobile navigation: only show when hamburger is clicked */}
      {isMobileMenuOpen && (
        <ul
          id="mobile-navigation"
          className="divide-y divide-gray-200 border-t px-5 py-2 shadow-lg md:hidden"
        >
          <li
            className="block py-4 text-base text-gray-700 transition hover:text-black"
            onClick={closeMobileMenu}
          >
            <Link to={"/"}>Home</Link>
          </li>
          <li
            className="block py-4 text-base text-gray-700 transition hover:text-black"
            onClick={closeMobileMenu}
          >
            <Link to={"/products/filter"}>Shop</Link>
          </li>
          <li
            className="block py-4 text-base text-gray-700 transition hover:text-black"
            onClick={closeMobileMenu}
          >
            <Link to={"/"}>New Arrivals</Link>
          </li>
          <li
            className="block py-4 text-base text-gray-700 transition hover:text-black"
            onClick={closeMobileMenu}
          >
            <DropdownMenu>
              <DropdownMenuTrigger asChild className="cursor-pointer">
                <span>Categories</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="p-3 flex flex-col gap-2 cursor-pointer">
                {categories.map((category, index) => (
                  <p key={index} onClick={() => handleClick(category)}>
                    {category}
                  </p>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </li>
          <li
            className="block py-4 text-base text-gray-700 transition hover:text-black"
            onClick={closeMobileMenu}
          >
            <Link to={"/about"}>About Us</Link>
          </li>
          <li
            className="block py-4 text-base text-gray-700 transition hover:text-black"
            onClick={closeMobileMenu}
          >
            <Link to={"/contact"}>Contact</Link>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Secondarybar;
