const express = require("express");

const router = express.Router();

const {
  addReview,
  getReviews,
  deleteReview,
} = require("../controllers/reviewController");

router.post("/", addReview);

router.get("/:productId", getReviews);

router.delete("/:id", deleteReview);

module.exports = router;
