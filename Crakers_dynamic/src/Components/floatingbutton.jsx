import React from 'react';
import { FaWhatsapp, FaShoppingCart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const FloatingButtons = ({ cartCount = 0 }) => {
  const navigate = useNavigate();

  const openWhatsApp = () => {
    const phoneNumber = '918610434533'; // replace with your number (with country code)
    const message = encodeURIComponent("Hello! I would like to enquire about crackers.");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const openCart = () => {
    navigate('/cart'); // change to open modal if needed
  };

return (
    <>
        {/* WhatsApp Button */}
        <div
            className="fixed right-4 bottom-4 z-50"
            onClick={openWhatsApp}
        >
            <div className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-all cursor-pointer animate-bounce">
                <FaWhatsapp size={24} />
            </div>
        </div>

        {/* Cart Button */}
        <div
            className="fixed left-4 top-1/2 transform -translate-y-1/2 z-50"
            onClick={() => navigate('/all')} // Navigate to all.jsx page
        >
            <div className="relative bg-red-500 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-all cursor-pointer animate-bounce">
                <FaShoppingCart size={24} />
                {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-yellow-400 text-black rounded-full px-1.5 text-xs font-bold">
                        {cartCount}
                    </span>
                )}
            </div>
        </div>
    </>
);
};

export default FloatingButtons;
