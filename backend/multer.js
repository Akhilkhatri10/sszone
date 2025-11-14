const multer = require("multer");
const fs = require("fs");
const path = require("path");

// Absolute path to backend/uploads
const uploadDir = path.join(__dirname, "uploads");

// Create folder if it doesn't exist
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log("📁 Created uploads folder at:", uploadDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); // ALWAYS save in backend/uploads
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: {
    fieldSize: 10 * 1024 * 1024, // 10MB
    fileSize: 5 * 1024 * 1024,   // 5MB
  },
});

module.exports = upload;
