import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaShoppingBasket, FaTimes } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Home from './home';

const ProductListing = () => {
  const [products, setProducts] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [cart, setCart] = useState({});
  const [quantities, setQuantities] = useState({});
  const [showBill, setShowBill] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem('cart');
    setCart({});
    setQuantities({});
  }, []);

  
useEffect(() => {
  const fetchProducts = async () => {
    try {
      const baseUrl = import.meta.env.VITE_BACKEND_URL;
      console.log(baseUrl, " baseUrl");

      const res = await axios.get(`${baseUrl}/products`);
      if (res.data.success && Array.isArray(res.data.products)) {
        setProducts(res.data.products);
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      setProducts([]); // fallback to empty array on failure
    }
  };

  fetchProducts();
}, []);

  useEffect(() => {
    if (Object.keys(cart).length > 0) {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart]);

  const handleQtyChange = (productId, delta) => {
    setQuantities((prev) => {
      const newQty = Math.max((prev[productId] || 1) + delta, 1);
      return { ...prev, [productId]: newQty };
    });
  };

  const handleAddToCart = (product) => {
    const qty = quantities[product._id] || 1;
    const updatedCart = { ...cart };

    updatedCart[product._id] = updatedCart[product._id]
      ? { ...updatedCart[product._id], qty: updatedCart[product._id].qty + qty }
      : { ...product, qty };

    setCart(updatedCart);
    setShowBill(true);
  };

  const filteredProducts = Array.isArray(products)
    ? products.filter(
        (product) =>
          product.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
          (selectedCategory ? product.category === selectedCategory : true)
      )
    : [];

  const totalAmount = Object.values(cart).reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const categories = Array.isArray(products)
    ? [...new Set(products.map((p) => p.category?.trim()))].filter(Boolean)
    : [];

  if (products === null) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center text-gray-700 px-4">
        <Home />
        <h2 className="text-2xl font-bold mt-6">Loading products...</h2>
      </div>
    );
  }

  if (!Array.isArray(products)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center text-gray-700 px-4">
        <Home />
        <h2 className="text-2xl font-bold mt-6">Error loading products</h2>
        <p className="mt-2 text-gray-500">Please try again later.</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
       <>
      <Home />
      <section className="min-h-screen flex flex-col items-center justify-center text-center text-gray-700 px-4 py-20 bg-white">
        <h2 className="text-2xl font-bold mt-6">No Products Available</h2>
        <p className="mt-4 text-sm text-gray-500 italic">
  Looks like the fireworks haven’t arrived yet!
</p>

        <p className="mt-2 text-gray-500">Please check back later.</p>
      </section>
    </>
    );
  }

  if (filteredProducts.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center text-gray-700 px-4">
        <Home />
        <h2 className="text-2xl font-bold mt-6">No matching products found</h2>
        <p className="mt-2 text-gray-500">Try a different search or category filter.</p>
      </div>
    );
  }

  return (
    <>
      <Home />
      <div className="bg-transparent min-h-screen py-12 px-4">
        {/* Search & Filter */}
        <div className="max-w-4xl mx-auto mb-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.input
            type="text"
            placeholder="Search crackers..."
            className="px-5 py-3 rounded-xl border border-gray-300 w-full focus:outline-none focus:ring-4 focus:ring-orange-200 shadow"
            onChange={(e) => setSearchQuery(e.target.value)}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
          <motion.select
            className="px-5 py-3 rounded-xl border border-gray-300 w-full shadow"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <option value="">All Categories</option>
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>
                {cat}
              </option>
            ))}
          </motion.select>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product._id}
              className="bg-white rounded-xl overflow-hidden shadow-md group relative hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={`${import.meta.env.VITE_BACKEND_URL}${product.image}`}
                  alt={product.title}
                  className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                />
                {cart[product._id] && (
                  <div className="absolute top-2 right-2 bg-white p-2 rounded-full shadow">
                    <FaShoppingBasket className="text-green-600 text-lg" />
                  </div>
                )}
              </div>
              <div className="p-5 text-center text-black">
                <h2 className="font-bold text-xl text-rose-700">{product.title}</h2>
                <p className="text-sm mt-1 text-gray-600">{product.des}</p>
                {/* <p className="text-orange-500 font-bold mt-2 text-lg">₹{product.price}</p> */}
                <div className="mt-2 flex items-center justify-center gap-2">
  {product.Discountprice ? (
    <>
      <span className="text-gray-500 line-through text-base">₹{product.price}</span>
      <span className="text-orange-500 font-bold text-lg">₹{product.Discountprice}</span>
    </>
  ) : (
    <span className="text-orange-500 font-bold text-lg">₹{product.price}</span>
  )}
</div>

                <div className="flex justify-center gap-1 mt-2 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={i < Math.floor(product.rating) ? '' : 'text-gray-300'}
                    />
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-center gap-3">
                  <button
                    onClick={() => handleQtyChange(product._id, -1)}
                    className="bg-gray-200 px-3 py-1 rounded-full text-black hover:bg-gray-300"
                  >
                    −
                  </button>
                  <span className="text-lg font-semibold text-black">
                    {quantities[product._id] || 1}
                  </span>
                  <button
                    onClick={() => handleQtyChange(product._id, 1)}
                    className="bg-gray-200 px-3 py-1 rounded-full text-black hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>

                <button
                  className="mt-2 bg-gradient-to-r from-pink-500 to-yellow-500 text-white px-6 py-2 rounded-full font-semibold hover:scale-105 transition"
                  onClick={() => handleAddToCart(product)}
                >
                  🛒 Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bill Popup */}
        <AnimatePresence>
          {showBill && (
            <>
              <motion.div
                className="fixed inset-0 bg-black/30 z-40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowBill(false)}
              />
              <motion.div
                className="fixed inset-0 z-50 flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <div
                  className="relative w-[95vw] max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl bg-white/40 backdrop-blur-xl shadow-2xl rounded-2xl p-6 max-h-[90vh] overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => setShowBill(false)}
                    className="absolute top-3 right-4 text-gray-700 hover:text-red-500 text-xl"
                  >
                    <FaTimes />
                  </button>

                  <h2 className="text-2xl font-bold text-center text-black mb-4"> Your Cart</h2>
                  <div className="max-h-56 overflow-y-auto mb-4 text-black px-1">
                    <ul className="space-y-2 text-sm sm:text-base">
                      {Object.values(cart).map((item) => (
                        <li key={item._id}>
                          {item.title} x {item.qty} = ₹{item.price * item.qty}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-xl font-semibold text-black text-center">
                    Total: ₹{totalAmount}
                  </p>
                  <div className="flex justify-center mt-6">
                    <button
                      onClick={() => {
                        setShowBill(false);
                        navigate('/placeorder', {
                          state: {
                            cart,
                            totalAmount,
                          },
                        });
                      }}
                      className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl shadow-md hover:scale-105 transition-transform text-sm sm:text-base"
                    >
                      ✅ Place Order
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default ProductListing;
