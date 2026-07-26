import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    subtotal,
    shipping,
    tax,
    total,
  } = useContext(CartContext);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <>
          <h2>Your cart is empty.</h2>
          <Link to="/">
            <button>Continue Shopping</button>
          </Link>
        </>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                marginBottom: "20px",
                border: "1px solid #ddd",
                padding: "20px",
                borderRadius: "10px",
                alignItems: "center",
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                width="120"
                height="120"
                style={{ objectFit: "contain" }}
              />

              <div style={{ marginLeft: "20px", flex: 1 }}>
                <h3>{item.title}</h3>

                <p>⭐ {item.rating}</p>

                <h2>₹{item.price}</h2>

                <button
                  onClick={() => decreaseQuantity(item.id)}
                >
                  -
                </button>

                <span
                  style={{
                    margin: "0 15px",
                    fontWeight: "bold",
                  }}
                >
                  {item.quantity}
                </span>

                <button
                  onClick={() => increaseQuantity(item.id)}
                >
                  +
                </button>

                <br /><br />

                <button
                  onClick={() => removeItem(item.id)}
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "8px 15px",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <hr />

          <div style={{ maxWidth: "350px", marginLeft: "auto" }}>
            <h2>Order Summary</h2>

            <p>Subtotal : ₹{subtotal}</p>

            <p>Shipping : ₹{shipping}</p>

            <p>GST (18%) : ₹{tax}</p>

            <hr />

            <h2>Total : ₹{total}</h2>

            <Link to="/checkout">
              <button
                style={{
                  width: "100%",
                  padding: "12px",
                  background: "#ff9900",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Proceed to Checkout
              </button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
