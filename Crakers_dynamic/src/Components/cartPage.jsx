import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

const CartPage = () => {
  const [cart, setCart] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const handleQtyChange = (productId, delta) => {
    const updatedCart = { ...cart };
    if (updatedCart[productId]) {
      const newQty = updatedCart[productId].qty + delta;
      if (newQty <= 0) {
        delete updatedCart[productId];
      } else {
        updatedCart[productId].qty = newQty;
      }
      setCart(updatedCart);
    }
  };

  const handleRemove = (productId) => {
    const updatedCart = { ...cart };
    delete updatedCart[productId];
    setCart(updatedCart);
  };

  const totalAmount = Object.values(cart).reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Your Cart</h2>

        {Object.keys(cart).length === 0 ? (
          <div className="text-center text-gray-500">Your cart is empty.</div>
        ) : (
          <>
            <ul className="divide-y divide-gray-200 mb-6">
              {Object.values(cart).map((item) => (
                <li
                  key={item._id}
                  className="py-4 flex items-center justify-between gap-4 flex-wrap"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={`${import.meta.env.VITE_BACKEND_URL}${item.image}`}
                      alt={item.title}
                      className="w-20 h-20 object-cover rounded-lg shadow"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                      <p className="text-sm text-gray-500">{item.des}</p>
                      <p className="text-orange-500 font-medium mt-1">₹{item.price}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleQtyChange(item._id, -1)}
                      className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"
                    >
                      <FaMinus />
                    </button>
                    <span className="px-4 font-semibold">{item.qty}</span>
                    <button
                      onClick={() => handleQtyChange(item._id, 1)}
                      className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"
                    >
                      <FaPlus />
                    </button>
                    <button
                      onClick={() => handleRemove(item._id)}
                      className="ml-4 text-red-500 hover:text-red-700"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row justify-between items-center">
              <p className="text-xl font-bold text-gray-800">
                Total: ₹{totalAmount}
              </p>
              <div className="mt-4 sm:mt-0 flex gap-4">
                <button
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-5 py-2 rounded-xl font-medium"
                  onClick={() => navigate('/')}
                >
                  Continue Shopping
                </button>
                <button
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-xl font-medium"
                  onClick={() =>
                    navigate('/placeorder', {
                      state: { cart, totalAmount },
                    })
                  }
                >
                  Place Order
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPage;
