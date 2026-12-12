import { Link } from "react-router-dom";
import {
  Truck,
  ShieldCheck,
  RotateCcw,
  CreditCard,
  Laptop,
  Headphones,
  Watch,
  Shirt,
  Camera,
  Gamepad2,
  Star,
} from "lucide-react";

function Home() {
  return (
    <div className="space-y-10">

      {/* Hero banner */}
      <section className="overflow-hidden rounded-lg bg-slate-900 text-white">
        <div className="grid items-center gap-8 p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="text-sm font-medium text-amber-400">New season sale</p>
            <h1 className="mt-2 text-3xl font-bold leading-tight md:text-4xl">
              Big savings on everyday essentials
            </h1>
            <p className="mt-3 max-w-md text-slate-300">
              Discover thousands of products from top brands, with fast delivery and easy returns.
            </p>
            <Link
              to="/product"
              className="mt-6 inline-block rounded-md bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-amber-500"
            >
              Shop now
            </Link>
          </div>

          <div className="hidden grid-cols-3 gap-3 md:grid">
            <div className="flex aspect-square items-center justify-center rounded-lg bg-slate-800 text-amber-400">
              <Laptop size={40} />
            </div>
            <div className="flex aspect-square items-center justify-center rounded-lg bg-amber-400 text-slate-900">
              <Headphones size={40} />
            </div>
            <div className="flex aspect-square items-center justify-center rounded-lg bg-slate-800 text-amber-400">
              <Watch size={40} />
            </div>
            <div className="flex aspect-square items-center justify-center rounded-lg bg-slate-800 text-amber-400">
              <Camera size={40} />
            </div>
            <div className="flex aspect-square items-center justify-center rounded-lg bg-slate-800 text-amber-400">
              <Shirt size={40} />
            </div>
            <div className="flex aspect-square items-center justify-center rounded-lg bg-amber-400 text-slate-900">
              <Gamepad2 size={40} />
            </div>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4">
          <Truck size={24} className="text-teal-700" />
          <div>
            <p className="text-sm font-semibold text-slate-900">Fast delivery</p>
            <p className="text-xs text-gray-500">On orders over $50</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4">
          <ShieldCheck size={24} className="text-teal-700" />
          <div>
            <p className="text-sm font-semibold text-slate-900">Secure checkout</p>
            <p className="text-xs text-gray-500">100% protected</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4">
          <RotateCcw size={24} className="text-teal-700" />
          <div>
            <p className="text-sm font-semibold text-slate-900">Easy returns</p>
            <p className="text-xs text-gray-500">Within 7 days</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4">
          <CreditCard size={24} className="text-teal-700" />
          <div>
            <p className="text-sm font-semibold text-slate-900">Easy payment</p>
            <p className="text-xs text-gray-500">Cash on delivery too</p>
          </div>
        </div>
      </section>

      {/* Shop by category */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Shop by category</h2>
          <Link to="/catagry" className="text-sm font-medium text-teal-700 hover:underline">
            See all
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
          <Link to="/catagry" className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-4 hover:border-amber-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600"><Laptop size={22} /></div>
            <span className="text-sm font-medium text-slate-800">Electronics</span>
          </Link>
          <Link to="/catagry" className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-4 hover:border-amber-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600"><Headphones size={22} /></div>
            <span className="text-sm font-medium text-slate-800">Audio</span>
          </Link>
          <Link to="/catagry" className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-4 hover:border-amber-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600"><Watch size={22} /></div>
            <span className="text-sm font-medium text-slate-800">Watches</span>
          </Link>
          <Link to="/catagry" className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-4 hover:border-amber-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600"><Shirt size={22} /></div>
            <span className="text-sm font-medium text-slate-800">Fashion</span>
          </Link>
          <Link to="/catagry" className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-4 hover:border-amber-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600"><Camera size={22} /></div>
            <span className="text-sm font-medium text-slate-800">Cameras</span>
          </Link>
          <Link to="/catagry" className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-4 hover:border-amber-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600"><Gamepad2 size={22} /></div>
            <span className="text-sm font-medium text-slate-800">Gaming</span>
          </Link>
        </div>
      </section>

      {/* Featured products */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Featured products</h2>
          <Link to="/product" className="text-sm font-medium text-teal-700 hover:underline">
            View all
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
            <div className="relative flex aspect-square items-center justify-center bg-gray-100 text-gray-400">
              <Headphones size={56} />
              <span className="absolute left-3 top-3 rounded bg-red-600 px-2 py-0.5 text-xs font-semibold text-white">-20%</span>
            </div>
            <div className="p-4">
              <h3 className="truncate text-sm font-medium text-slate-900">Wireless headphones</h3>
              <p className="mt-1 flex items-center gap-1 text-xs text-gray-600">
                <Star size={14} className="fill-amber-400 text-amber-400" /> 4.5 (120)
              </p>
              <p className="mt-2 flex items-baseline gap-2">
                <span className="text-lg font-semibold text-slate-900">$40</span>
                <span className="text-xs text-gray-400 line-through">$50</span>
              </p>
              <button className="mt-3 w-full rounded-md bg-amber-400 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-500">
                Add to cart
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
            <div className="relative flex aspect-square items-center justify-center bg-gray-100 text-gray-400">
              <Watch size={56} />
            </div>
            <div className="p-4">
              <h3 className="truncate text-sm font-medium text-slate-900">Smart watch</h3>
              <p className="mt-1 flex items-center gap-1 text-xs text-gray-600">
                <Star size={14} className="fill-amber-400 text-amber-400" /> 4.3 (86)
              </p>
              <p className="mt-2 flex items-baseline gap-2">
                <span className="text-lg font-semibold text-slate-900">$75</span>
              </p>
              <button className="mt-3 w-full rounded-md bg-amber-400 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-500">
                Add to cart
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
            <div className="relative flex aspect-square items-center justify-center bg-gray-100 text-gray-400">
              <Laptop size={56} />
              <span className="absolute left-3 top-3 rounded bg-red-600 px-2 py-0.5 text-xs font-semibold text-white">-10%</span>
            </div>
            <div className="p-4">
              <h3 className="truncate text-sm font-medium text-slate-900">Laptop 15 inch</h3>
              <p className="mt-1 flex items-center gap-1 text-xs text-gray-600">
                <Star size={14} className="fill-amber-400 text-amber-400" /> 4.7 (210)
              </p>
              <p className="mt-2 flex items-baseline gap-2">
                <span className="text-lg font-semibold text-slate-900">$540</span>
                <span className="text-xs text-gray-400 line-through">$600</span>
              </p>
              <button className="mt-3 w-full rounded-md bg-amber-400 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-500">
                Add to cart
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
            <div className="relative flex aspect-square items-center justify-center bg-gray-100 text-gray-400">
              <Shirt size={56} />
            </div>
            <div className="p-4">
              <h3 className="truncate text-sm font-medium text-slate-900">Cotton t-shirt</h3>
              <p className="mt-1 flex items-center gap-1 text-xs text-gray-600">
                <Star size={14} className="fill-amber-400 text-amber-400" /> 4.1 (64)
              </p>
              <p className="mt-2 flex items-baseline gap-2">
                <span className="text-lg font-semibold text-slate-900">$15</span>
              </p>
              <button className="mt-3 w-full rounded-md bg-amber-400 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-500">
                Add to cart
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Promo banner */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-lg bg-amber-400 p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Get 10% off your first order</h2>
          <p className="mt-1 text-sm text-slate-800">Create an account today and start saving.</p>
        </div>
        <Link
          to="/product"
          className="rounded-md bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Start shopping
        </Link>
      </section>

    </div>
  );
}

export default Home;