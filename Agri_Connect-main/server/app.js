require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Routes
app.use("/auth", require("./routes/authRoutes"));
app.use("/users", require("./routes/userRoutes"));
app.use("/crops", require("./routes/cropRoutes"));
app.use("/orders", require("./routes/orderRoutes"));
app.use("/payments", require("./routes/paymentRoutes"));
app.use("/logistics", require("./routes/logisticsRoutes"));
app.use("/admin", require("./routes/adminRoutes"));
app.use("/discussions", require("./routes/discussionRoutes"));
app.use("/requirements", require("./routes/requirementRoutes"));
app.use("/mandi", require("./routes/mandiRoutes"));
app.use("/equipments", require("./routes/equipmentRoutes"));

const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/agriconnect";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error(err));
