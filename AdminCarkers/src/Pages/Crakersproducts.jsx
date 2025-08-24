import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = `${import.meta.env.VITE_BACKEND_URL}/products`;

const AdminPanel = () => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    des: "",
    price: "",
    Discountprice: "",
    category: "",
    rating: "",
    image: null,
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(API_URL);
      setProducts(res.data.products || res.data);
    } catch (err) {
      console.error("❌ Fetch Products Error:", err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();

    // append all fields (don’t skip required ones)
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== null) {
        if (["price", "Discountprice", "rating"].includes(key)) {
          data.append(key, value === "" ? 0 : Number(value));
        } else {
          data.append(key, value);
        }
      }
    });

    // 🔎 debug what’s being sent
    for (let [key, val] of data.entries()) {
      console.log("➡️", key, val);
    }

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await axios.post(API_URL, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      resetForm();
      fetchProducts();
    } catch (err) {
      console.error("❌ Submit Error:", err.response?.data || err.message);
      alert(
        err.response?.data?.message || "Something went wrong while saving!"
      );
    }
  };

  const handleEdit = (product) => {
    setFormData({
      title: product.title,
      des: product.des,
      price: product.price,
      Discountprice: product.Discountprice,
      category: product.category,
      rating: product.rating,
      image: null, // reset image
    });
    setEditingId(product._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchProducts();
    } catch (err) {
      console.error("❌ Delete Error:", err.response?.data || err.message);
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      des: "",
      price: "",
      Discountprice: "",
      category: "",
      rating: "",
      image: null,
    });
    setEditingId(null);
  };

  return (
    <div className="bg-gradient-to-br from-gray-100 via-white to-gray-200 min-h-screen pb-12">
      <header className="bg-white py-16 text-center">
        <h1 className="text-4xl font-extrabold text-[#EC003F] tracking-wide">
          Admin Panel
        </h1>
        <p className="mt-2 text-lg opacity-90 text-[#0c4de7]">
          Manage your festive cracker products easily
        </p>
      </header>

      <div className="max-w-5xl mx-auto px-4 mt-10">
        {/* Form */}
        <section className="bg-white p-6 md:p-8 rounded-lg shadow-md border border-gray-200 mb-12">
          <h2 className="text-2xl font-bold text-gray-700 mb-6">
            {editingId ? "Edit Product" : "Add New Product"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {["title", "des", "price", "Discountprice", "rating"].map(
              (field) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-gray-600 capitalize mb-1">
                    {field}
                  </label>
                  <input
                    type={
                      ["price", "Discountprice", "rating"].includes(field)
                        ? "number"
                        : "text"
                    }
                    name={field}
                    value={formData[field]}
                    onChange={handleInputChange}
                    required
                    className="w-full border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder={`Enter ${field}`}
                  />
                </div>
              )
            )}

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                <option value="">Select Category</option>
                <option value="Atom-Bomb">Atom Bomb</option>
                <option value="Flower-Pot">Flower Pot</option>
                <option value="Sparklers">Sparklers</option>
                <option value="Chakra">Chakra</option>
                <option value="Rockets">Rockets</option>
                <option value="Pencil">Pencil</option>
                <option value="Ground-Chakkar">Ground Chakkar</option>
                <option value="Twinkling-Star">Twinkling Star</option>
                <option value="Garland">Garland</option>
                <option value="Colour-Matches">Colour Matches</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Image
              </label>
              <input
                type="file"
                name="image"
                onChange={handleInputChange}
                accept="image/*"
                className="w-full border border-gray-300 rounded-md py-2 px-4"
                required={!editingId}
              />
            </div>

            <div className="md:col-span-2 text-right">
              <button
                type="submit"
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold py-2 px-6 rounded-lg shadow hover:shadow-lg hover:scale-105 transition-all"
              >
                {editingId ? "Update Product" : "Add Product"}
              </button>
            </div>
          </form>
        </section>

        {/* Product Cards */}
        <section>
          <h2 className="text-2xl font-bold text-gray-700 mb-6">
            Product List
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.isArray(products) &&
              products.map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-lg border shadow hover:shadow-lg transition duration-300"
                >
                  <img
                    src={`${import.meta.env.VITE_BACKEND_URL}${product.image}`}
                    alt={product.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-orange-600">
                      {product.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                      {product.des}
                    </p>

                    {/* Prices */}
                    <div className="mt-2 text-sm">
                      <span className="text-gray-500 line-through mr-2">
                        ₹{product.price}
                      </span>
                      <span className="text-green-600 font-bold">
                        ₹{product.Discountprice}
                      </span>
                    </div>

                    <div className="mt-2 flex justify-between text-sm text-gray-500">
                      <span>⭐ {product.rating}</span>
                      <span>{product.category}</span>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="flex-1 bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminPanel;
