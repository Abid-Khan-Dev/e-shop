import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/clientApi";
import { ShoppingBag, Truck, ShieldCheck, RotateCcw } from "lucide-react";

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate();
  asdasd
  const checking = async () => {
    try {
      const { data } = await api.post('/login', { email, password }, { withCredentials: true })
      setEmail('')
      setPassword('')
      toast.success(data.msg)
      navigate("/");
    } catch (error) {
      console.log(error);
      alert(error)
    }
  }
  return (
    <>
      <div className="flex min-h-screen flex-col bg-gray-50">

        {/* Logo */}
        <header className="flex justify-center px-4 pb-4 pt-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-400 text-slate-900">
              <ShoppingBag size={20} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">Bazaar</span>
          </Link>
        </header>

        {/* Form card */}
        <main className="flex flex-1 flex-col items-center px-4 pb-10">
          <div className="w-full max-w-md rounded-lg border border-gray-200 bg-white p-8 shadow-sm">

            <h1 className="mb-6 text-2xl font-semibold text-slate-900">Sign in</h1>

            <label htmlFor="email" className="mb-1 block text-sm font-semibold text-slate-800">
              Email
            </label>
            <input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mb-4 w-full rounded-md border border-gray-400 px-3 py-2 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
              type="text"
              placeholder="name@example.com"
            />

            <label htmlFor="password" className="mb-1 block text-sm font-semibold text-slate-800">
              Password
            </label>
            <input
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mb-6 w-full rounded-md border border-gray-400 px-3 py-2 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
              type="password"
              placeholder="Enter your password"
            />

            <button
              onClick={checking}
              className="w-full rounded-md bg-amber-400 py-2.5 text-sm font-semibold text-slate-900 hover:bg-amber-500"
            >
              Sign in
            </button>

            <p className="mt-4 text-xs leading-relaxed text-gray-600">
              By continuing, you agree to Bazaar's Conditions of Use and Privacy Notice.
            </p>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-gray-200"></div>
              <span className="text-xs text-gray-500">New to Bazaar?</span>
              <div className="h-px flex-1 bg-gray-200"></div>
            </div>

            <Link
              to="/sign"
              className="block w-full rounded-md border border-gray-400 py-2.5 text-center text-sm font-medium text-slate-800 hover:bg-gray-50"
            >
              Create your Bazaar account
            </Link>
          </div>

          {/* Trust strip */}
          <div className="mt-8 flex w-full max-w-md flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-gray-600">
            <span className="flex items-center gap-1.5"><Truck size={16} className="text-teal-700" /> Fast delivery</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-teal-700" /> Secure checkout</span>
            <span className="flex items-center gap-1.5"><RotateCcw size={16} className="text-teal-700" /> Easy returns</span>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200 bg-white px-4 py-6 text-center text-xs text-gray-500">
          <div className="mb-2 flex justify-center gap-5">
            <span>Conditions of Use</span>
            <span>Privacy Notice</span>
            <span>Help</span>
          </div>
          <p>© 2026 Bazaar. All rights reserved.</p>
        </footer>

      </div>
    </>
  );
}

export default Login;