import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import "./ProductCard.css";

function ProductCard({ id, image, title, price, rating }) {

  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  return (
    <div className="product">

      <Link
        to={`/product/${id}`}
        style={{ textDecoration: "none", color: "black" }}
      >
        <img src={image} alt={title} />

        <h3>{title}</h3>

        <h2>₹{price}</h2>

        <p>⭐ {rating}</p>
      </Link>

      <button
        onClick={() =>
          addToWishlist({
            id,
            image,
            title,
            price,
            rating,
          })
        }
      >
        ❤️ Wishlist
      </button>

      <br /><br />

      <button
        onClick={() =>
          addToCart({
            id,
            image,
            title,
            price,
            rating,
          })
        }
      >
        🛒 Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
