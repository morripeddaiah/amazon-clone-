import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";

function Wishlist() {
  const { wishlist, removeFromWishlist } =
    useContext(WishlistContext);

  return (
    <div style={{ padding: "30px" }}>
      <h1>My Wishlist ❤️</h1>

      {wishlist.length === 0 ? (
        <h2>No Products Added</h2>
      ) : (
        wishlist.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "20px",
              border: "1px solid #ddd",
              padding: "15px",
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              width="100"
            />

            <div style={{ marginLeft: "20px", flex: 1 }}>
              <h3>{item.title}</h3>

              <h2>₹{item.price}</h2>

              <button
                onClick={() => removeFromWishlist(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;
