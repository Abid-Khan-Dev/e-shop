import { NavLink, Link, Outlet, useNavigate } from "react-router-dom";
import api from "../api/clientApi";
import toast from "react-hot-toast";
import {
  ShoppingBag,
  ShoppingCart,
  Package,
  Search,
  LogOut,
} from "lucide-react";

function Layout() {
  const navigate = useNavigate();

  const logout = async () => {
    try {
      const { data } = await api.post("/logout");
      localStorage.removeItem("user");
      toast.success(data.msg);
      navigate("/login");
    } catch (error) {
      console.log(error);
      alert(error);
    }
  };
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">

      {/* Top announcement bar */}
      <div className="bg-slate-900 px-4 py-2 text-center text-xs text-slate-200">
        Free delivery on orders over $50 &nbsp;|&nbsp; Easy 7-day returns
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-20 border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">

          {/* Logo */}
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-400 text-slate-900">
              <ShoppingBag size={20} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">Bazaar</span>
          </Link>

          {/* Search (bari screen par) */}
          <div className="mx-4 hidden max-w-2xl flex-1 md:flex">
            <input
              type="text"
              placeholder="Search for products, brands and more"
              className="w-full rounded-l-md border border-r-0 border-gray-300 px-4 py-2 text-sm focus:border-teal-700 focus:outline-none"
            />
            <button className="flex items-center justify-center rounded-r-md bg-amber-400 px-5 text-slate-900 hover:bg-amber-500">
              <Search size={18} />
            </button>
          </div>

          {/* Right side: orders, cart, logout */}
          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <Link
              to="/orders"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-gray-100"
            >
              <Package size={20} />
              <span className="hidden lg:inline">Orders</span>
            </Link>
            <Link
              to="/cart"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-gray-100"
            >
              <ShoppingCart size={20} />
              <span className="hidden lg:inline">Cart</span>
            </Link>
            <button
              onClick={logout}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-red-50 hover:text-red-600"
            >
              <LogOut size={20} />
              <span className="hidden lg:inline">Log out</span>
            </button>
          </div>
        </div>

        {/* Search (chhoti screen par) */}
        <div className="flex px-4 pb-3 md:hidden">
          <input
            type="text"
            placeholder="Search products"
            className="w-full rounded-l-md border border-r-0 border-gray-300 px-4 py-2 text-sm focus:border-teal-700 focus:outline-none"
          />
          <button className="flex items-center justify-center rounded-r-md bg-amber-400 px-4 text-slate-900">
            <Search size={18} />
          </button>
        </div>

        {/* Menu links */}
        <nav className="border-t border-gray-100">
          <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4">
            <NavLink
              to="/home"
              className="whitespace-nowrap border-b-2 border-transparent px-4 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 aria-[current=page]:border-amber-400 aria-[current=page]:text-slate-900"
            >
              Home
            </NavLink>
            <NavLink
              to="/product"
              className="whitespace-nowrap border-b-2 border-transparent px-4 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 aria-[current=page]:border-amber-400 aria-[current=page]:text-slate-900"
            >
              Products
            </NavLink>
            <NavLink
              to="/catagry"
              className="whitespace-nowrap border-b-2 border-transparent px-4 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 aria-[current=page]:border-amber-400 aria-[current=page]:text-slate-900"
            >
              Categories
            </NavLink>
            <NavLink
              to="/orders"
              className="whitespace-nowrap border-b-2 border-transparent px-4 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 aria-[current=page]:border-amber-400 aria-[current=page]:text-slate-900"
            >
              My orders
            </NavLink>
          </div>
        </nav>
      </header>

      {/* Har page ka main area */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-slate-900 text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-slate-900">
                <ShoppingBag size={18} />
              </div>
              <span className="text-xl font-bold text-white">Bazaar</span>
            </div>
            <p className="mt-3 text-sm text-slate-400">
              Quality products at fair prices, delivered fast to your door.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Shop</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>All products</li>
              <li>Categories</li>
              <li>New arrivals</li>
              <li>Best sellers</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Customer service</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Help centre</li>
              <li>Shipping and delivery</li>
              <li>Returns and refunds</li>
              <li>Track your order</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>About us</li>
              <li>Contact us</li>
              <li>Privacy notice</li>
              <li>Conditions of use</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-500">
          © 2026 Bazaar. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Layout;