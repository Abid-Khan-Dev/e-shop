import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate} from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/clientApi";
import { ShoppingBag, Truck, ShieldCheck, RotateCcw } from "lucide-react";

function Sign() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
 const navigate = useNavigate();

  const send = async () => {
    try {
      const { data } = await api.post("/sign", {
        name,
        email,
        password,
       
      });
      toast.success(data.msg);
      setName('');
      setEmail('');
      setPassword('');
      navigate("/dashboard"); 
    } catch (error) {
      console.log(error); 
      alert(error)
    }
  };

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

            <h1 className="mb-6 text-2xl font-semibold text-slate-900">Create account</h1>

            <label htmlFor="name" className="mb-1 block text-sm font-semibold text-slate-800">
              Your name
            </label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mb-4 w-full rounded-md border border-gray-400 px-3 py-2 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
              type="text"
              placeholder="First and last name"
            />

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
              placeholder="Create a password"
            />
    
            <button
              onClick={send}
              className="w-full rounded-md bg-amber-400 py-2.5 text-sm font-semibold text-slate-900 hover:bg-amber-500"
            >
              Create your Bazaar account
            </button>

            <p className="mt-4 text-xs leading-relaxed text-gray-600">
              By creating an account, you agree to Bazaar's Conditions of Use and Privacy Notice.
            </p>

            <div className="my-6 h-px bg-gray-200"></div>

            <p className="text-sm text-gray-700">
              Already have an account?{" "}
              <Link className="font-medium text-teal-700 hover:underline" to="/login">
                Sign in
              </Link>
            </p>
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

export default Sign;