import React, { useEffect, useState } from 'react';

const OrdersList = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/orders`);
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status })
      });

      if (res.ok) {
        fetchOrders(); // Refresh orders list
      } else {
        console.error('Failed to update status');
      }
    } catch (err) {
      console.error('Error updating order status:', err);
    }
  };

  const openModal = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedOrder(null);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-rose-600 mb-8">ORDER SUMMARY</h2>

        <div className="overflow-x-auto shadow-lg rounded-2xl bg-white">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-rose-600 text-white sticky top-0 z-10">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase">Mobile</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase">City</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100 text-sm text-gray-700">
              {orders.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{order.name}</td>
                  <td className="px-6 py-4">{order.email}</td>
                  <td className="px-6 py-4">{order.mobile}</td>
                  <td className="px-6 py-4">{order.city}</td>
                  <td className="px-6 py-4 font-semibold">{order.status}</td>
                  <td className="px-6 py-4 flex flex-wrap gap-2">
                    <button
                      onClick={() => openModal(order)}
                      className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs hover:bg-blue-600"
                    >
                      View
                    </button>

                    {order.status !== 'Shipped' && (
                      <button
                        onClick={() => updateOrderStatus(order._id, 'Shipped')}
                        className="bg-green-500 text-white px-3 py-1 rounded-full text-xs hover:bg-green-600"
                      >
                        Shipped
                      </button>
                    )}

                    {order.status !== 'Shipped' && order.status !== 'Cancelled' && (
                      <button
                        onClick={() => updateOrderStatus(order._id, 'Cancelled')}
                        className="bg-red-500 text-white px-3 py-1 rounded-full text-xs hover:bg-red-600"
                      >
                        Cancelled
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-400">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 relative">
            <h3 className="text-2xl font-semibold text-rose-600 mb-4">Order Details</h3>
            <div className="space-y-2 text-sm">
              <p><strong>Name:</strong> {selectedOrder.name}</p>
              <p><strong>Email:</strong> {selectedOrder.email}</p>
              <p><strong>Mobile:</strong> {selectedOrder.mobile}</p>
              <p><strong>Address:</strong> {selectedOrder.address}</p>
              <p><strong>City:</strong> {selectedOrder.city}</p>
              <p><strong>State:</strong> {selectedOrder.state}</p>
              <p><strong>Country:</strong> {selectedOrder.country}</p>
              <p><strong>Pincode:</strong> {selectedOrder.pincode}</p>
              <p><strong>Status:</strong> {selectedOrder.status}</p>
              <p><strong>Placed At:</strong> {new Date(selectedOrder.createdAt).toLocaleString()}</p>

              {selectedOrder.orderItems?.length > 0 && (
                <div className="mt-4">
                  <p className="font-semibold mb-1">Ordered Items:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    {selectedOrder.orderItems.map((item, index) => (
                      <li key={index}>
                        Product ID: {item.productId} | Quantity: {item.quantity} | ₹{item.totalPrice}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-gray-400 hover:text-black text-xl font-bold"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersList;
