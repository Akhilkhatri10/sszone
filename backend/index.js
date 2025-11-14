const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { connect } = require("./config/database");
const cookieParser = require("cookie-parser");
const path = require("path");
require("dotenv").config();

const app = express();

// serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://sszonetechnologies.com",
        "https://www.sszonetechnologies.com", // if users use www
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

const blog_route = require("./routes/blogRoute");

app.use("/api/blogs", blog_route);

// app.use('/uploads', express.static('uploads'));

app.use("/", (req, res) => {
    return res.status(200).send({ message: "Welcome to backend" });
});

connect();

const port = process.env.PORT || 3453;
// app.listen(port, () => {
//   console.log(`Server is running on port ${port}`);
// });
app.listen(port, "0.0.0.0", (err) => {
    if (err) {
        console.error("Error starting server:", err);
        process.exit(1);
    }
    console.log(`Server is running on port ${port}`);
});