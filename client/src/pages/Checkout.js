import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { createOrder } from "../services/orderService";

function Checkout() {
  const navigate = useNavigate();

  const {
    cart,
    subtotal,
    shipping,
    tax,
    total,
    clearCart,
  } = useContext(CartContext);

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "Cash on Delivery",
  });

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = async (e) => {
    e.preventDefault();

    try {
      await createOrder({
        items: cart,
        shippingAddress: {
          fullName: address.fullName,
          phone: address.phone,
          address: address.address,
          city: address.city,
          state: address.state,
          pincode: address.pincode,
        },
        paymentMethod: address.paymentMethod,
        subtotal,
        shipping,
        tax,
        total,
      });

      alert("✅ Order Placed Successfully");

      clearCart();

      navigate("/orders");

    } catch (error) {
      alert("Failed to place order");
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "30px auto" }}>

      <h1>Checkout</h1>

      <form onSubmit={placeOrder}>

        <input
          name="fullName"
          placeholder="Full Name"
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
          required
        />

        <br /><br />

        <textarea
          name="address"
          placeholder="Address"
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          name="city"
          placeholder="City"
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          name="state"
          placeholder="State"
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          name="pincode"
          placeholder="Pincode"
          onChange={handleChange}
          required
        />

        <br /><br />

        <select
          name="paymentMethod"
          onChange={handleChange}
        >
          <option>Cash on Delivery</option>
          <option>UPI</option>
          <option>Credit Card</option>
          <option>Debit Card</option>
        </select>

        <br /><br />

        <h3>Subtotal : ₹{subtotal}</h3>

        <h3>Shipping : ₹{shipping}</h3>

        <h3>GST : ₹{tax}</h3>

        <h2>Total : ₹{total}</h2>

        <button
          style={{
            width: "100%",
            padding: "15px",
            background: "#ff9900",
            border: "none",
            cursor: "pointer",
          }}
        >
          Place Order
        </button>

      </form>

    </div>
  );
}

export default Checkout;
