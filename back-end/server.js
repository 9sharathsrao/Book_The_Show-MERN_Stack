require('dotenv').config();
const express = require("express");
const app = express();
const connectDB = require('./dbConnection');
const cors = require("cors");

app.use(cors());
app.use(express.json());
connectDB();
app.use(express.urlencoded({ extended: false }));
app.use("/api", require("./routes"));

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`App listening to port ${PORT}`);
});