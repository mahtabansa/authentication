require('dotenv').config();
const mongoose = require('mongoose');
const express = require('express');
const cors = require("cors");
const app = express();
const cookieParser = require("cookie-parser");
const authRoute = require("./routes/AuthRoute");
const port =process.env.PORT || 8001;
const  mongoUrl = process.env.MONGO_URL;
mongoose
  .connect(mongoUrl
  )
  .then(() => console.log("MongoDB is  connected successfully"))
  .catch((err) => console.error(err));

app.use(
  cors({
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(cookieParser());

app.use(express.json());

app.use("/", authRoute);

app.listen(port, () => console.log(`server is running on ${port}`));