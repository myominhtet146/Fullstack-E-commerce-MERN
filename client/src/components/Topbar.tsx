import {
  ShoppingCart,
  Menu,
  X,
  LogIn,
  UserRound,
  CircleUserRound,
  LayoutDashboard,
  LogOut,
  ShoppingBag,
} from "lucide-react";

import Searchbox from "../common/Searchbox";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/stores";
import { Link, useNavigate } from "react-router-dom";
import {
  useCurrentUserQuery,
  useLogoutMutation,
} from "@/stores/slices/userApi";
import { clearUserInfo } from "@/stores/slices/auth";
import { toast } from "react-toastify";

import { UserIcon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { apiSlice } from "@/stores/slices/api";
import { useEffect } from "react";

interface TopbarProps {
  toggleCart: () => void;
  toggleMobileMenu: () => void;
  isMobileMenuOpen: boolean;
}

function Topbar({
  toggleCart,
  toggleMobileMenu,
  isMobileMenuOpen,
}: TopbarProps) {
  const userInfo = useSelector((state: RootState) => state.auth.userInfo);
  const productInCart = useSelector(
    (state: RootState) => state.cart.items,
  ).length;
  const [logoutMutation, { isLoading }] = useLogoutMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isError, data: currentUser } = useCurrentUserQuery(undefined, {
    skip: !userInfo,
  });

  useEffect(() => {
    if (isError || !userInfo) {
      dispatch(clearUserInfo());
      dispatch(apiSlice.util.resetApiState());
    }
  }, [isError, dispatch]);

  const isAdmin = !!userInfo && currentUser?.role === "admin";

  const logoutHandler = async () => {
    try {
      await logoutMutation({}).unwrap();
      dispatch(clearUserInfo());
      dispatch(apiSlice.util.resetApiState());
      toast.success("Logout Successful.");
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <header className="bg-black text-white">
      <div className="mx-auto max-w-7xl py-4 sm:px-6 lg:px-8 sticky top-0">
        {/* Top row */}
        <div className="flex items-center justify-between gap-3">
          {/* Mobile menu + Logo */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="inline-flex shrink-0 items-center justify-center
                rounded-md p-2 transition hover:bg-white/10
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-white md:hidden"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <a
              href="/"
              className="whitespace-nowrap text-xl font-bold
                tracking-wide transition hover:text-gray-300
                sm:text-2xl lg:text-3xl"
            >
              FASHION VIBE
            </a>
          </div>

          {/* Desktop */}
          <div className="hidden min-w-0 flex-1 md:block md:max-w-md lg:max-w-lg">
            <Searchbox />
          </div>

          {/* Action icons */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={toggleCart}
              aria-label="Open shopping cart"
              className="group relative inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-all duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 active:scale-95"
            >
              <ShoppingCart
                size={23}
                strokeWidth={1.8}
                className="transition-transform duration-200 group-hover:scale-110 cursor-pointer"
              />
              {productInCart > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-black bg-red-500 px-1 text-[10px] font-bold leading-none text-white shadow-sm">
                  {productInCart > 99 ? "99+" : productInCart}
                </span>
              )}
            </button>

            {userInfo ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label="Open account menu"
                    className="group flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-200 hover:bg-white/20 group-hover:scale-110 cursor-pointer"
                  >
                    <UserRound size={23} />
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  className="w-56 rounded-xl border-slate-200 p-2 shadow-xl"
                >
                  {/* Account */}
                  <div className="flex items-center gap-3 px-3 py-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                      <CircleUserRound size={23} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {currentUser?.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {currentUser?.role}
                      </p>
                    </div>
                  </div>

                  <DropdownMenuSeparator />

                  {!isAdmin && (
                    <DropdownMenuItem asChild>
                      <Link
                        to="/orders"
                        className="flex cursor-pointer items-center gap-2 py-2"
                      >
                        <ShoppingBag size={17} />
                        My Orders
                      </Link>
                    </DropdownMenuItem>
                  )}

                  {isAdmin ||
                    (userInfo && (
                      <DropdownMenuItem asChild>
                        <Link
                          to="/profile"
                          className="flex cursor-pointer items-center gap-2 py-2"
                        >
                          <UserIcon size={17} />
                          Profile
                        </Link>
                      </DropdownMenuItem>
                    ))}

                  {isAdmin && (
                    <DropdownMenuItem asChild>
                      <Link
                        to="/admin/dashboard"
                        className="flex cursor-pointer items-center gap-2 py-2"
                      >
                        <LayoutDashboard size={17} />
                        Admin Dashboard
                      </Link>
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    onSelect={(e) => {
                      e.preventDefault();
                      if (!isLoading) logoutHandler();
                    }}
                    disabled={isLoading}
                    className="cursor-pointer gap-2 py-2 text-red-600 focus:bg-red-50 focus:text-red-600"
                  >
                    <LogOut size={17} />
                    {isLoading ? "Logging out..." : "Logout"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                to={"/login"}
                aria-label="Log in"
                className="rounded-full p-2 transition hover:bg-white/10"
              >
                <LogIn size={23} />
              </Link>
            )}

            {isAdmin && (
              <Link
                to="/admin/dashboard"
                className="hidden items-center gap-2 rounded-lg bg-orange-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-orange-600 lg:inline-flex"
              >
                <LayoutDashboard size={17} />
                Dashboard
              </Link>
            )}
          </div>
        </div>

        {/* Mobile search */}
        <div className="mt-4 md:hidden">
          <Searchbox />
        </div>
      </div>
    </header>
  );
}

export default Topbar;
