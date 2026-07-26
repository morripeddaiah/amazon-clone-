import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { getProduct } from "../services/productService";
import { addReview, getReviews } from "../services/reviewService";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);

  const [review, setReview] = useState({
    name: "",
    rating: 5,
    comment: "",
  });

  useEffect(() => {
    loadProduct();
    loadReviews();
  }, []);

  const loadProduct = async () => {
    const data = await getProduct(id);
    setProduct(data);
  };

  const loadReviews = async () => {
    const data = await getReviews(id);
    setReviews(data);
  };

  const handleChange = (e) => {
    setReview({
      ...review,
      [e.target.name]: e.target.value,
    });
  };

  const submitReview = async (e) => {
    e.preventDefault();

    await addReview({
      product: id,
      user: "000000000000000000000000",
      name: review.name,
      rating: review.rating,
      comment: review.comment,
    });

    alert("Review Added");

    setReview({
      name: "",
      rating: 5,
      comment: "",
    });

    loadReviews();
  };

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <img
        src={product.image}
        alt={product.title}
        width="300"
      />

      <h1>{product.title}</h1>

      <h2>₹{product.price}</h2>

      <h3>⭐ {product.rating}</h3>

      <p>{product.description}</p>

      <div style={{ display: "flex", gap: "15px", marginTop: "10px", marginBottom: "20px" }}>
        <button
          onClick={() => addToCart(product)}
          style={{
            padding: "10px 25px",
            background: "#ff9900",
            border: "none",
            cursor: "pointer",
            color: "#fff",
            fontSize: "16px",
            fontWeight: "bold",
            borderRadius: "4px",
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
            padding: "10px 20px",
            background: "#fff",
            border: "1px solid #ccc",
            cursor: "pointer",
            color: "#333",
            fontSize: "16px",
            fontWeight: "500",
            borderRadius: "4px",
          }}
        >
          ❤️ Wishlist
        </button>
      </div>

      <hr />

      <h2>Write a Review</h2>

      <form onSubmit={submitReview}>

        <input
          name="name"
          placeholder="Your Name"
          value={review.name}
          onChange={handleChange}
          required
        />

        <br /><br />

        <select
          name="rating"
          value={review.rating}
          onChange={handleChange}
        >
          <option value="5">★★★★★</option>
          <option value="4">★★★★</option>
          <option value="3">★★★</option>
          <option value="2">★★</option>
          <option value="1">★</option>
        </select>

        <br /><br />

        <textarea
          name="comment"
          placeholder="Write your review"
          value={review.comment}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">
          Submit Review
        </button>

      </form>

      <hr />

      <h2>Customer Reviews</h2>

      {reviews.length === 0 ? (
        <p>No Reviews Yet</p>
      ) : (
        reviews.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "15px",
            }}
          >
            <h3>{item.name}</h3>

            <p>⭐ {item.rating}</p>

            <p>{item.comment}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default ProductDetails;
