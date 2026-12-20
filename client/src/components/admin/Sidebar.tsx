import { apiSlice } from "@/stores/slices/api";
import { clearUserInfo } from "@/stores/slices/auth";
import { useLogoutMutation } from "@/stores/slices/userApi";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  LogOut,
  Store,
} from "lucide-react";
import { useDispatch } from "react-redux";

import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

interface SidebarProps {
  onNavigate?: () => void;
}

const pages = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  {
    name: "Product Management",
    path: "/admin/product-management",
    icon: Package,
  },
  {
    name: "Order Management",
    path: "/admin/order-management",
    icon: ShoppingBag,
  }
];

function Sidebar({ onNavigate }: SidebarProps) {
  const [logoutMutation] = useLogoutMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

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
    <nav className="flex h-full flex-col py-6 min-w-50">
      {/* Logo */}
      <div className="hidden h-20 items-center border-b px-6 lg:flex">
        <Store className="mr-3 text-orange-500" size={28} />

        <div>
          <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
            FASHION <span className="text-orange-500">VIBE</span>
          </h2>
          <p className="text-xs text-slate-400">Admin Dashboard</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex flex-wrap px-4 py-6">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Menu
        </p>

        <nav className="space-y-2">
          {pages.map((page) => {
            const Icon = page.icon;

            return (
              <NavLink
                key={page.path}
                to={page.path}
                end={page.end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                      : "text-slate-600 hover:bg-orange-50 hover:text-orange-600"
                  }`
                }
              >
                <Icon size={19} />
                <span>{page.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="border-t p-4 my-10">
        <div className="mb-4 rounded-xl bg-slate-50 p-3">
          <p className="text-sm font-semibold text-slate-800">
            Admin Account
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Manage your store
          </p>
        </div>

        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-500 transition hover:bg-red-50 cursor-pointer"
          onClick={logoutHandler}
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Sidebar;
