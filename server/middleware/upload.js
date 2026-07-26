const multer = require("multer");
const path = require("path");
const fs = require("fs");

let storage;

const CLOUDINARY_SECRET = process.env.CLOUDINARY_API_SECRET;
const isCloudinaryConfigured = CLOUDINARY_SECRET && 
  CLOUDINARY_SECRET !== "YOUR_ACTUAL_API_SECRET" && 
  CLOUDINARY_SECRET.trim() !== "";

if (isCloudinaryConfigured) {
  const cloudinary = require("../config/cloudinary");
  const { CloudinaryStorage } = require("multer-storage-cloudinary");

  storage = new CloudinaryStorage({
    cloudinary,
    params: {
      folder: "amazon-clone",
      allowed_formats: ["jpg", "jpeg", "png", "webp"],
    },
  });
  console.log("☁️ Using Cloudinary for uploads");
} else {
  // Local storage fallback
  storage = multer.diskStorage({
    destination: function (req, file, cb) {
      const dir = path.join(__dirname, "../uploads");
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      cb(null, dir);
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, uniqueSuffix + path.extname(file.originalname));
    }
  });
  console.log("📁 Cloudinary credentials not configured. Using local uploads directory fallback.");
}

module.exports = multer({
  storage,
});
