import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const PlaceOrder = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart, totalAmount } = location.state || { cart: {}, totalAmount: 0 };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    street: '',
    city: '',
    state: '',
    country: '',
    pincode: '',
  });

  const [statusMessage, setStatusMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage('');

    const orderItems = Object.values(cart).map(item => ({
      productId: item._id,
      quantity: item.qty,
      totalPrice: item.qty * item.price,
    }));

    const payload = {
      name: formData.name,
      email: formData.email,
      mobile: formData.mobile,
      address: formData.street,
      city: formData.city,
      state: formData.state,
      country: formData.country,
      pincode: formData.pincode,
      orderItems,
    };

    try {
      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/orders`, payload);

      // Optional WhatsApp logic (Uncomment if billMessage is defined elsewhere)
      // const encodedMessage = encodeURIComponent(billMessage);
      // const phone = "917904237345";
      // const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;
      // window.open(whatsappUrl, '_blank');

      setStatusMessage(' Order placed successfully!');
      setLoading(false);

      setTimeout(() => {
        navigate('/');
      }, 3000);
    } catch (err) {
      console.error("Order submission failed:", err);
      setStatusMessage(' Order failed to submit. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center mt-12 bg-gradient-to-br from-white to-rose-50 px-4 py-12">
      <motion.div
        className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-3xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-extrabold text-center mt-8 text-rose-600 mb-8"> PLACE ORDER</h2>

        <form onSubmit={handleSubmit} className="space-y-5 text-black">
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-300" />
            <input name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-300" />
          </section>

          <input name="mobile" placeholder="Mobile Number" value={formData.mobile} onChange={handleChange} required pattern="\d{10}" className="p-3 w-full rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-300" />

          <input name="street" placeholder="Street Address" value={formData.street} onChange={handleChange} required className="p-3 w-full rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-300" />

          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input name="city" placeholder="City" value={formData.city} onChange={handleChange} required className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-300" />
            <input name="state" placeholder="State" value={formData.state} onChange={handleChange} required className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-300" />
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input name="country" placeholder="Country" value={formData.country} onChange={handleChange} required className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-300" />
            <input name="pincode" placeholder="Pincode" value={formData.pincode} onChange={handleChange} required pattern="\d{6}" className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-300" />
          </section>

          <div className="mt-6">
            <h3 className="text-lg font-bold mb-2 text-rose-700"> Order Summary</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-200 rounded-xl shadow-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="px-4 py-2 text-left">Product</th>
                    <th className="px-4 py-2 text-center">Qty</th>
                    <th className="px-4 py-2 text-right">Price</th>
                    <th className="px-4 py-2 text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.values(cart).map(item => (
                    <tr key={item._id} className="border-b">
                      <td className="px-4 py-2">{item.title}</td>
                      <td className="px-4 py-2 text-center">{item.qty}</td>
                      <td className="px-4 py-2 text-right">₹{item.price}</td>
                      <td className="px-4 py-2 text-right font-semibold">₹{item.qty * item.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-xl font-bold text-center text-green-700 mt-6">
            Total Amount: ₹{totalAmount}
          </div>

          <div className="flex flex-col items-center mt-6">
            <button
              type="submit"
              disabled={loading}
              className={`bg-gradient-to-r from-green-500 to-lime-500 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition hover:scale-105 ${loading && 'opacity-50 cursor-not-allowed'}`}
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>

            {statusMessage && (
              <p className="mt-4 text-center text-md font-medium text-rose-600">{statusMessage}</p>
            )}
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default PlaceOrder;
