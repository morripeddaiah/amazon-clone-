import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

function ProductSection({ title, items, addToCart, addToWishlist }) {
  if (!items || items.length === 0) return null;

  return (
    <div style={{ marginBottom: "50px" }}>
      <h2 style={{ borderBottom: "2px solid #ddd", paddingBottom: "10px", marginBottom: "25px", color: "#232f3e", fontWeight: "bold" }}>
        {title}
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "25px",
        }}
      >
        {items.map((product) => (
          <div
            key={product._id}
            style={{
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              padding: "20px",
              background: "#fff",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
          >
            <div>
              <a href={`/product/${product._id}`} style={{ textDecoration: "none", color: "inherit" }}>
                <img
                  src={product.image}
                  alt={product.title}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "contain",
                    marginBottom: "15px"
                  }}
                />
                <h3 style={{ fontSize: "16px", margin: "0 0 10px 0", color: "#111", lineHeight: "1.4" }}>
                  {product.title}
                </h3>
              </a>
              <p style={{ fontSize: "13px", color: "#555", margin: "0 0 15px 0", height: "40px", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                {product.description}
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: "22px", margin: "0 0 15px 0", color: "#0f1111" }}>₹ {product.price}</h2>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => addToCart(product)}
                  style={{
                    flex: 1,
                    padding: "10px",
                    background: "#ff9900",
                    border: "none",
                    cursor: "pointer",
                    color: "#fff",
                    borderRadius: "4px",
                    fontWeight: "bold"
                  }}
                >
                  Add To Cart
                </button>
                <button
                  onClick={() => {
                    addToWishlist(product);
                    alert("Added to Wishlist! ❤️");
                  }}
                  style={{
                    padding: "10px 15px",
                    background: "#fff",
                    border: "1px solid #ccc",
                    cursor: "pointer",
                    color: "#333",
                    borderRadius: "4px",
                    fontSize: "16px"
                  }}
                  title="Add to Wishlist"
                >
                  ❤️
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Home() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/products`);
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Filter sections dynamically
  const phones = products.filter(p => ["phones", "mobiles"].includes(p.category.toLowerCase()));
  const devices = products.filter(p => ["devices", "laptops"].includes(p.category.toLowerCase()));
  const electronics = products.filter(p => p.category.toLowerCase() === "electronics");
  const clothes = products.filter(p => p.category.toLowerCase() === "clothes");

  // Fallbacks if any products don't fit the targets
  const uncategorized = products.filter(
    p =>
      !["phones", "mobiles", "devices", "laptops", "electronics", "clothes"].includes(
        p.category.toLowerCase()
      )
  );

  return (
    <div style={{ padding: "30px", maxWidth: "1400px", margin: "0 auto", background: "#eaeded" }}>
      {/* Banner/Hero area */}
      <div
        style={{
          background: "linear-gradient(to bottom, #131921, #232f3e)",
          color: "#fff",
          padding: "40px 30px",
          borderRadius: "8px",
          marginBottom: "30px",
          textAlign: "center"
        }}
      >
        <h1 style={{ margin: "0 0 10px 0", fontSize: "32px" }}>Welcome to Amazon Clone</h1>
        <p style={{ margin: "0", fontSize: "16px", color: "#ccc" }}>Discover best seller models in Phones, Devices, Clothes, and Electronics now!</p>
      </div>

      {products.length === 0 ? (
        <h3 style={{ textAlign: "center", padding: "40px" }}>No Products Available</h3>
      ) : (
        <div>
          <ProductSection title="📱 Mobiles & Phones" items={phones} addToCart={addToCart} addToWishlist={addToWishlist} />
          <ProductSection title="💻 Laptops & Devices" items={devices} addToCart={addToCart} addToWishlist={addToWishlist} />
          <ProductSection title="⚡ Electronics & Accessories" items={electronics} addToCart={addToCart} addToWishlist={addToWishlist} />
          <ProductSection title="👕 Apparel & Clothes" items={clothes} addToCart={addToCart} addToWishlist={addToWishlist} />
          <ProductSection title="📦 More Products" items={uncategorized} addToCart={addToCart} addToWishlist={addToWishlist} />
        </div>
      )}
    </div>
  );
}

export default Home;
