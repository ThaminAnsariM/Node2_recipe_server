const express = require("express");
require("dotenv").config();
const connectToDatabase = require("./db_config");
const cors = require("cors");

const recipeRoutes = require("./Routes/Recipe_Route");
// const authRoutes = require("./Routes/Auth_Route"); // If you add this

const app = express();

// Connect to DB
(async () => {
  try {
    await connectToDatabase();
    console.log("DB Connected");
  } catch (err) {
    console.error("DB Connection Error:", err);
  }
})();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json("Welcome to Recipe API"));

app.use("/api/recipes", recipeRoutes);
// app.use("/api/auth", authRoutes); // Uncomment when ready

// Optional error handling
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(process.env.PORT || 3000, () =>
  console.log(`Server running on port ${process.env.PORT || 3000}`)
);
