import { useEffect, useState } from "react";
import { getOrders } from "../services/orderService";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await getOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load orders");
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1>My Orders</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {orders.length === 0 ? (
        <h3>No Orders Found</h3>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
          {orders.map((order) => (
            <div
              key={order._id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                overflow: "hidden",
                background: "#fff",
                boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
              }}
            >
              {/* Order Header */}
              <div
                style={{
                  background: "#f6f6f6",
                  padding: "15px 20px",
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  borderBottom: "1px solid #ddd",
                  gap: "15px"
                }}
              >
                <div>
                  <span style={{ fontSize: "12px", color: "#555", textTransform: "uppercase" }}>Order Placed</span>
                  <div style={{ fontWeight: "500", fontSize: "14px", marginTop: "4px" }}>
                    {order.createdAt ? new Date(order.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : "N/A"}
                  </div>
                </div>
                <div>
                  <span style={{ fontSize: "12px", color: "#555", textTransform: "uppercase" }}>Total</span>
                  <div style={{ fontWeight: "500", fontSize: "14px", marginTop: "4px" }}>
                    ₹ {order.total}
                  </div>
                </div>
                <div>
                  <span style={{ fontSize: "12px", color: "#555", textTransform: "uppercase" }}>Status</span>
                  <div
                    style={{
                      fontWeight: "bold",
                      fontSize: "14px",
                      marginTop: "4px",
                      color: order.status === "Delivered" ? "green" : order.status === "Cancelled" ? "red" : "#ff9900"
                    }}
                  >
                    {order.status}
                  </div>
                </div>
                <div>
                  <span style={{ fontSize: "12px", color: "#555", textTransform: "uppercase" }}>Estimated Delivery</span>
                  <div style={{ fontWeight: "bold", fontSize: "14px", marginTop: "4px", color: "#007185" }}>
                    {order.estimatedDelivery || "Not Scheduled Yet"}
                  </div>
                </div>
                <div style={{ marginLeft: "auto", textAlign: "right" }}>
                  <span style={{ fontSize: "12px", color: "#555", textTransform: "uppercase" }}>Order ID</span>
                  <div style={{ fontFamily: "monospace", fontSize: "14px", marginTop: "4px" }}>
                    {order._id}
                  </div>
                </div>
              </div>

              {/* Order Body */}
              <div style={{ padding: "20px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "25px" }}>
                  
                  {/* Items List */}
                  <div>
                    <h4 style={{ margin: "0 0 15px 0", borderBottom: "1px solid #eee", paddingBottom: "5px" }}>Items</h4>
                    {order.items && order.items.map((item, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          marginBottom: "15px",
                          gap: "15px"
                        }}
                      >
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.title}
                            style={{ width: "60px", height: "60px", objectFit: "contain", border: "1px solid #eee", borderRadius: "4px", padding: "2px" }}
                          />
                        )}
                        <div>
                          <div style={{ fontWeight: "500", fontSize: "15px" }}>{item.title}</div>
                          <div style={{ color: "#555", fontSize: "14px", marginTop: "3px" }}>
                            Quantity: {item.quantity} × ₹ {item.price}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Details & Address (Subtotal, Address) */}
                  <div style={{ background: "#fafafa", padding: "15px", borderRadius: "6px", border: "1px solid #f0f0f0" }}>
                    <h4 style={{ margin: "0 0 10px 0", borderBottom: "1px solid #eee", paddingBottom: "5px" }}>Shipping Details</h4>
                    {order.shippingAddress ? (
                      <div style={{ fontSize: "13px", lineHeight: "1.5", color: "#444" }}>
                        <strong>{order.shippingAddress.fullName}</strong><br />
                        {order.shippingAddress.address}<br />
                        {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}<br />
                        Phone: {order.shippingAddress.phone}
                      </div>
                    ) : (
                      <div style={{ fontSize: "13px", color: "#777" }}>No shipping address provided</div>
                    )}

                    <h4 style={{ margin: "20px 0 10px 0", borderBottom: "1px solid #eee", paddingBottom: "5px" }}>Payment Info</h4>
                    <div style={{ fontSize: "13px", color: "#444" }}>
                      Method: {order.paymentMethod || "Cash on Delivery"}<br />
                      GST (18%): ₹ {order.tax || 0}<br />
                      Shipping: ₹ {order.shipping || 0}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
