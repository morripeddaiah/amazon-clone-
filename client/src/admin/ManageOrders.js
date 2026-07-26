import { useEffect, useState } from "react";
import { getOrders, updateOrderStatus } from "../services/orderService";

function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await getOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    setLoading(true);
    try {
      await updateOrderStatus(orderId, newStatus);
      setMessage(`Order status updated to "${newStatus}"!`);
      loadOrders(); // Refresh order details
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    } finally {
      setLoading(false);
    }
  };

  const handleDeliveryDateChange = async (orderId, newDate) => {
    setLoading(true);
    try {
      await updateOrderStatus(orderId, undefined, newDate);
      setMessage(`Order estimated delivery date updated to "${newDate}"!`);
      loadOrders();
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error(err);
      alert("Failed to update estimated delivery date");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h1>Admin - Manage Orders</h1>
        {message && (
          <div style={{ padding: "10px 20px", background: "#d4edda", color: "#155724", borderRadius: "4px", fontWeight: "bold" }}>
            {message}
          </div>
        )}
      </div>

      {orders.length === 0 ? (
        <h3>No Orders Found</h3>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table 
            style={{ 
              width: "100%", 
              borderCollapse: "collapse", 
              background: "#fff", 
              boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
              border: "1px solid #ddd" 
            }}
          >
            <thead>
              <tr style={{ background: "#232f3e", color: "#fff", textAlign: "left" }}>
                <th style={{ padding: "15px" }}>Order ID</th>
                <th style={{ padding: "15px" }}>Customer Name</th>
                <th style={{ padding: "15px" }}>Items & Quantities</th>
                <th style={{ padding: "15px" }}>Total</th>
                <th style={{ padding: "15px" }}>Payment Method</th>
                <th style={{ padding: "15px" }}>Shipping Address</th>
                <th style={{ padding: "15px" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} style={{ borderBottom: "1px solid #ddd" }}>
                  <td style={{ padding: "15px", fontFamily: "monospace" }}>{order._id}</td>
                  <td style={{ padding: "15px" }}>{order.shippingAddress?.fullName || "N/A"}</td>
                  <td style={{ padding: "15px" }}>
                    {order.items && order.items.map((item, idx) => (
                      <div key={idx} style={{ fontSize: "13px", color: "#555" }}>
                        {item.title} (x{item.quantity})
                      </div>
                    ))}
                  </td>
                  <td style={{ padding: "15px", fontWeight: "bold" }}>₹{order.total}</td>
                  <td style={{ padding: "15px" }}>{order.paymentMethod || "Cash on Delivery"}</td>
                  <td style={{ padding: "15px", fontSize: "12px", color: "#666", lineHeight: "1.4" }}>
                    {order.shippingAddress ? (
                      <div>
                        {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                      </div>
                    ) : "N/A"}
                  </td>
                  <td style={{ padding: "15px" }}>
                    <select
                      value={order.status || "Pending"}
                      disabled={loading}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      style={{
                        padding: "8px 12px",
                        borderRadius: "4px",
                        border: "1px solid #ccc",
                        background: order.status === "Delivered" ? "#e6f4ea" : order.status === "Cancelled" ? "#fce8e6" : "#fef7e0",
                        color: order.status === "Delivered" ? "#137333" : order.status === "Cancelled" ? "#c5221f" : "#b06000",
                        fontWeight: "bold",
                        cursor: "pointer",
                        width: "100%"
                      }}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Delivering in 7 Days">Delivering in 7 Days</option>
                      <option value="Delivering in 5 Days">Delivering in 5 Days</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>

                    <div style={{ marginTop: "15px", borderTop: "1px dashed #ccc", paddingTop: "10px" }}>
                      <span style={{ fontSize: "11px", color: "#666", fontWeight: "bold", display: "block", marginBottom: "4px" }}>
                        Delivery Date/Info:
                      </span>
                      <div style={{ display: "flex", gap: "5px" }}>
                        <input
                          type="text"
                          placeholder="e.g. Aug 1, 2026 or 5 days"
                          defaultValue={order.estimatedDelivery || ""}
                          id={`delivery-${order._id}`}
                          style={{
                            padding: "6px 8px",
                            fontSize: "12px",
                            borderRadius: "4px",
                            border: "1px solid #ccc",
                            flex: 1
                          }}
                        />
                        <button
                          onClick={() => {
                            const val = document.getElementById(`delivery-${order._id}`).value;
                            handleDeliveryDateChange(order._id, val);
                          }}
                          style={{
                            padding: "5px 10px",
                            background: "#007185",
                            color: "#fff",
                            border: "none",
                            borderRadius: "4px",
                            fontSize: "12px",
                            cursor: "pointer",
                            fontWeight: "bold"
                          }}
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ManageOrders;
