import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Sidebar from "../../components/admin/Sidebar";

function Panel() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-4 shadow-sm lg:hidden">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            FASHION <span className="text-orange-500">VIBE</span>
          </h1>
          <p className="text-xs text-slate-500">Admin Dashboard</p>
        </div>

        <button
          type="button"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="rounded-lg border p-2 text-slate-700 hover:bg-slate-100"
          aria-label="Toggle sidebar"
        >
          {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        {/* Desktop Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r bg-white lg:block">
          <Sidebar />
        </aside>

        {/* Mobile Overlay */}
        {isSidebarOpen && (
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={closeSidebar}
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          />
        )}

        {/* Mobile Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-72 transform border-r bg-white shadow-xl transition-transform duration-300 lg:hidden ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b px-5">
            <h2 className="text-lg font-bold text-slate-900">
              Admin Panel
            </h2>

            <button
              type="button"
              onClick={closeSidebar}
              className="rounded-lg p-2 hover:bg-slate-100"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <Sidebar onNavigate={closeSidebar} />
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          {/* <div className="mb-6 hidden lg:block">
            <p className="text-sm font-medium text-orange-500">
              FASHION VIBE / ADMIN
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage your store and products.
            </p>
          </div> */}

          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Panel;
