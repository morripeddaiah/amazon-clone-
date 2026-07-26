import { useState } from "react";

function ReviewForm({ productId, onSubmit }) {
  const [review, setReview] = useState({
    name: "",
    rating: 5,
    comment: "",
  });

  const handleChange = (e) => {
    setReview({
      ...review,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      product: productId,
      user: "000000000000000000000000",
      name: review.name,
      rating: Number(review.rating),
      comment: review.comment,
    });

    setReview({
      name: "",
      rating: 5,
      comment: "",
    });
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Write a Review</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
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
          <option value={5}>★★★★★</option>
          <option value={4}>★★★★☆</option>
          <option value={3}>★★★☆☆</option>
          <option value={2}>★★☆☆☆</option>
          <option value={1}>★☆☆☆☆</option>
        </select>

        <br /><br />

        <textarea
          name="comment"
          placeholder="Write your review..."
          value={review.comment}
          onChange={handleChange}
          rows="4"
          cols="50"
          required
        />

        <br /><br />

        <button type="submit">
          Submit Review
        </button>
      </form>
    </div>
  );
}

export default ReviewForm;
