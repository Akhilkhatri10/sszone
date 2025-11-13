const multer = require("multer");
const fs = require("fs");
const path = require("path");

const uploadDir = path.join(__dirname, "../uploads");

// Create folder if missing
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

// const upload = multer({ storage });

const upload = multer({
    storage,
    limits: {
        fieldSize: 10 * 1024 * 1024,    // <— allow 10MB text fields
        fileSize: 5 * 1024 * 1024,      // <— limit file size (optional)
    },
});


module.exports = upload;

// const multer = require("multer");
// const path = require("path");

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req, file, cb) => {
//     cb(null, `${Date.now()}-${file.originalname}`);
//   },
// });


// const upload = multer({ storage });

// module.exports = upload;
//------------------------

// const multer = require("multer");

// const { storage } = require("./middleware/cloudinary"); // use the above file

// const upload = multer({ storage });

// module.exports = upload;