import { useEffect, useState } from "react";
import api from "../api/clientApi";
import ProductCard from "../components/ProductCard";

const inputClass =
  "border border-indigo-700 rounded-lg px-3 py-2 bg-indigo-900/50 text-indigo-50 placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-purple-500";

const mainButton =
  "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-5 py-2 rounded-lg shadow transition";

function Products() {
  const [showForm, setShowForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [update, setUpdate] = useState("");
  const [searchText, setSearchText] = useState("");
  const [searchedText, setSearchedText] = useState("");

  const getProducts = async () => {
    const { data } = await api.get("/getshow");
    setProducts(data);
  };

  const getCategoriesFromBackend = async () => {
    const { data } = await api.get("/categories");
    setCategories(data);
  };

  const resetForm = () => {
    setName("");
    setPrice("");
    setCategory("");
    setUpdate("");
  };

  const handleSubmit = async () => {
    if (update) {
      await api.post("/apiupdata", { name, price, category, _id: update._id });
    } else {
      await api.post("/data", { name, price, category });
    }
    getProducts();
    resetForm();
    setShowForm(false);
  };

  const handleEdit = (data) => {
    setUpdate(data);
    setName(data.name);
    setPrice(data.price);
    setCategory(data.CategoryId?._id || "");
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    await api.post("/delete", { id });
    getProducts();
  };

  const handleSearch = () => setSearchedText(searchText.trim());

  const handleClear = () => {
    setSearchText("");
    setSearchedText("");
  };

  const filteredProducts = products.filter((product) => {
    const text = searchedText.toLowerCase();
    return (
      product.name.toLowerCase().includes(text) ||
      (product.CategoryId?.name || "").toLowerCase().includes(text)
    );
  });

  useEffect(() => {
    getCategoriesFromBackend();
    getProducts();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-indigo-200">Products</h1>
        <button
          onClick={() => {
            setShowForm(!showForm);
            resetForm();
          }}
          className={mainButton}
        >
          {showForm ? "Close" : "Add"}
        </button>
      </div>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Search by name or category..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className={`flex-1 ${inputClass}`}
        />
        <button onClick={handleSearch} className={mainButton}>
          Search
        </button>
        {searchedText && (
          <button
            onClick={handleClear}
            className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-2 rounded-lg"
          >
            Clear
          </button>
        )}
      </div>

      {selectedProduct && (
        <div
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-50 bg-black/60 flex justify-center items-center p-4"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-2 right-2 z-50 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg"
            >
              Close
            </button>
            <ProductCard product={selectedProduct} />
          </div>
        </div>
      )}

      {showForm && (
        <div className="bg-indigo-950/60 border border-indigo-700 rounded-xl p-4 mb-6 grid grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={inputClass}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={inputClass}
          >
            <option value="" className="text-gray-900">
              Select a category
            </option>
            {categories.map((cate) => (
              <option key={cate._id} value={cate._id} className="text-gray-900">
                {cate.name}
              </option>
            ))}
          </select>
          <button onClick={handleSubmit} className={mainButton}>
            {update ? "Update" : "Save"}
          </button>
        </div>
      )}

      <div className="bg-indigo-950/60 border border-indigo-800 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white uppercase text-sm">
            <tr>
              <th className="p-3 w-16">#</th>
              <th className="p-3">Name</th>
              <th className="p-3">Price</th>
              <th className="p-3">Category</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan="5" className="p-6 text-center text-indigo-300">
                  No product found
                </td>
              </tr>
            )}

            {filteredProducts.map((product, index) => (
              <tr
                key={product._id}
                className="border-t border-indigo-800 hover:bg-indigo-900/50"
              >
                <td className="p-3 text-indigo-300">{index + 1}</td>
                <td className="p-3 font-medium text-indigo-50">{product.name}</td>
                <td className="p-3 text-indigo-200">{product.price}</td>
                <td className="p-3 text-indigo-200">{product.CategoryId?.name}</td>
                <td className="p-3 flex gap-2">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded-lg"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleEdit(product)}
                    className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded-lg"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="bg-pink-600 hover:bg-pink-700 text-white px-3 py-1 rounded-lg"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Products;