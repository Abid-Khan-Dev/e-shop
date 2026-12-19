
import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:4000";

function Categories() {
    const [categories, setCategories] = useState([]);
    const [name, setName] = useState("");
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);

    const getCategories = async () => {
        try {
            const res = await axios.get(`${API}/category`, {
                withCredentials: true
            });

            if (Array.isArray(res.data)) {
                setCategories(res.data);
            } else if (Array.isArray(res.data.categories)) {
                setCategories(res.data.categories);
            } else {
                setCategories([]);
                console.log("Backend GET /category must return an array:", res.data);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getCategories();
    }, []);

    const closeForm = () => {
        setShowForm(false);
        setName("");
        setEditId(null);
    };

    const handleSubmit = async () => {
        if (!name.trim()) {
            alert("Please enter category name");
            return;
        }

        try {
            setLoading(true);

            if (editId) {
                await axios.post(
                    `${API}/updatecategory`,
                    {
                        name: name.trim(),
                        id: editId
                    },
                    { withCredentials: true }
                );
            } else {
                await axios.post(
                    `${API}/category`,
                    { name: name.trim() },
                    { withCredentials: true }
                );
            }

            await getCategories();
            closeForm();
        } catch (error) {
            console.log(error);
            alert(error.response?.data?.msg || error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (item) => {
        setName(item.name);
        setEditId(item._id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete?")) {
            return;
        }

        try {
            await axios.post(
                `${API}/deleteCategory`,
                { name: id },
                { withCredentials: true }
            );

            await getCategories();
        } catch (error) {
            console.log(error);
            alert(error.response?.data?.msg || error.message);
        }
    };

    const filteredCategories = categories.filter((item) =>
        item.name?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#F1F5F4] p-5 md:p-8">
            <div className="mx-auto max-w-7xl">

                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="mb-2 text-sm font-semibold text-[#16836D]">
                            MANAGEMENT / CATEGORIES
                        </p>

                        <h1 className="text-3xl font-bold text-[#163A35]">
                            Categories Management
                        </h1>

                        <p className="mt-2 text-gray-500">
                            Manage your store categories
                        </p>
                    </div>

                    <div className="rounded-xl bg-[#163A35] px-7 py-4 text-white shadow-lg">
                        <p className="text-sm text-[#A7D8CB]">
                            Total Categories
                        </p>

                        <h2 className="mt-1 text-2xl font-bold">
                            {categories.length}
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                    <div className="rounded-2xl border border-[#D3E7DF] bg-white p-6 shadow-sm">
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D9F1E7] text-2xl text-[#16836D]">
                            +
                        </div>

                        <h2 className="text-xl font-bold text-[#163A35]">
                            Add New Category
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Create a new category for your store.
                        </p>

                        <button
                            onClick={() => {
                                setName("");
                                setEditId(null);
                                setShowForm(true);
                            }}
                            className="mt-6 w-full rounded-xl bg-[#16836D] py-3 font-semibold text-white transition hover:bg-[#116653]"
                        >
                            + Add Category
                        </button>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-[#D3E7DF] bg-white p-6 shadow-sm lg:col-span-2">

                        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <h2 className="text-xl font-bold text-[#163A35]">
                                    All Categories
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    View and manage categories
                                </p>
                            </div>

                            <input
                                type="text"
                                placeholder="Search category..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full rounded-xl border border-[#C8DDD5] px-4 py-3 outline-none transition focus:border-[#16836D] sm:w-64"
                            />
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">

                                <thead className="bg-[#E2F1EB] text-[#163A35]">
                                    <tr>
                                        <th className="p-4">#</th>
                                        <th className="p-4">Category Name</th>
                                        <th className="p-4">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredCategories.length > 0 ? (
                                        filteredCategories.map((item, index) => (
                                            <tr
                                                key={item._id}
                                                className="border-b border-[#E6EFEB] transition hover:bg-[#F3FAF6]"
                                            >
                                                <td className="p-4 text-gray-500">
                                                    {index + 1}
                                                </td>

                                                <td className="p-4 font-medium text-[#163A35]">
                                                    {item.name}
                                                </td>

                                                <td className="p-4">
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => handleEdit(item)}
                                                            className="rounded-lg bg-[#D9F1E7] px-4 py-2 text-sm font-semibold text-[#16745B] transition hover:bg-[#BCE6D3]"
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            onClick={() => handleDelete(item._id)}
                                                            className="rounded-lg bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-200"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="3" className="p-10 text-center text-gray-500">
                                                No Categories Found
                                            </td>
                                        </tr>
                                    )}
                                </tbody>

                            </table>
                        </div>
                    </div>
                </div>

            </div>

            {showForm && (
                <div
                    onClick={closeForm}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[#102B27]/70 px-4 backdrop-blur-sm"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
                    >
                        <div className="flex items-center justify-between bg-[#163A35] px-6 py-5 text-white">
                            <div>
                                <p className="text-sm text-[#A7D8CB]">
                                    CATEGORIES MANAGEMENT
                                </p>

                                <h2 className="mt-1 text-2xl font-bold">
                                    {editId ? "Update Category" : "Add Category"}
                                </h2>
                            </div>

                            <button
                                onClick={closeForm}
                                className="rounded-full bg-white/10 px-3 py-1 text-2xl transition hover:bg-white/20"
                            >
                                ×
                            </button>
                        </div>

                        <div className="p-6">
                            <label className="block text-sm font-semibold text-[#163A35]">
                                Category Name
                            </label>

                            <input
                                type="text"
                                placeholder="Enter category name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") handleSubmit();
                                }}
                                autoFocus
                                className="mt-2 w-full rounded-xl border border-[#C8DDD5] bg-[#F5FAF7] px-4 py-3 outline-none transition focus:border-[#16836D] focus:ring-2 focus:ring-[#16836D]/20"
                            />

                            <div className="mt-7 flex gap-3">
                                <button
                                    onClick={closeForm}
                                    className="flex-1 rounded-xl bg-gray-100 py-3 font-semibold text-gray-600 transition hover:bg-gray-200"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    className="flex-1 rounded-xl bg-[#16836D] py-3 font-semibold text-white transition hover:bg-[#116653] disabled:opacity-60"
                                >
                                    {loading
                                        ? "Please wait..."
                                        : editId
                                            ? "Update Category"
                                            : "Save Category"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default Categories;
