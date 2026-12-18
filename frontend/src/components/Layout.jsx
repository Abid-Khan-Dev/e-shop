import React, { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Package, LayoutGrid, Users, Store, X, LogOut } from 'lucide-react'
import api from '../api/api'
import toast from "react-hot-toast";

const links = [
    { to: '/product', label: 'Products', Icon: Package },
    { to: '/categories', label: 'Categories', Icon: LayoutGrid },
    { to: '/users', label: 'Users', Icon: Users },
]

const linkClass = ({ isActive }) =>
    `group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-emerald-500/15 text-emerald-400 ring-1 ring-inset ring-emerald-500/30' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`

function Layout() {

    const [showSidebar, setShowSidebar] = useState(false)
    const closeSidebar = () => setShowSidebar(false)
    const navigate = useNavigate()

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
        <div className="flex min-h-screen bg-slate-100">

            {showSidebar && (
                <div onClick={closeSidebar} className="fixed inset-0 bg-black/50 z-40 md:hidden" />
            )}


            <aside className={`fixed top-0 left-0 z-50 h-screen w-64 shrink-0 flex flex-col bg-slate-950 text-white border-r border-white/10 overflow-y-auto transition-transform duration-300 ease-out md:sticky md:translate-x-0 ${showSidebar ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}`}>

                <div className="flex items-center gap-3 px-5 h-20 border-b border-white/10">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
                        <Store size={20} />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold leading-tight">E-Shop</h1>
                        <p className="text-xs text-slate-500">Admin Panel</p>
                    </div>
                    <button onClick={closeSidebar} aria-label="Close menu" className="md:hidden ml-auto p-1.5 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white">
                        <X size={20} />
                    </button>
                </div>

                <nav className="flex flex-col gap-1.5 p-4">
                    {links.map(({ to, label, Icon }) => (
                        <NavLink key={to} to={to} onClick={closeSidebar} className={linkClass}>
                            <Icon size={18} className="transition-transform group-hover:scale-110" />
                            {label}
                        </NavLink>
                    ))}
                </nav>

                <div className="mt-auto m-4 flex shrink-0 items-center gap-3 rounded-xl bg-white/5 p-3">
                    <div className="w-9 h-9 rounded-full bg-emerald-500 flex items-center justify-center text-sm font-bold">A</div>
                    <div>
                        <p className="text-sm font-medium">Admin</p>
                        <p className="text-xs text-slate-500">Administrator</p>
                    </div>
                    <button onClick={logout} aria-label="Logout" title="Logout" className="ml-auto p-2 rounded-lg text-slate-400 hover:bg-red-500/15 hover:text-red-400 transition-colors">
                        <LogOut size={18} />
                    </button>
                </div>

            </aside>

            <div className="flex-1 min-w-0">


                <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between sticky top-0 z-30">

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setShowSidebar(true)}
                            aria-label="Open menu"
                            className="md:hidden bg-slate-900 text-white px-4 py-2 rounded-lg"
                        >
                            ☰
                        </button>
                        <h2 className="text-xl font-bold text-slate-800">Dashboard</h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="text-right hidden sm:block">
                            <p className="font-semibold text-slate-800">Admin</p>
                            <p className="text-xs text-gray-500">Administrator</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold">
                            A
                        </div>
                    </div>

                </header>


                <main className="p-5 md:p-8">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-7 min-h-[400px]">
                        <Outlet />
                    </div>
                </main>

            </div>

        </div>
    )
}

export default Layout