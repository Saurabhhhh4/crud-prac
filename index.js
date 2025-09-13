// index.js
import express from "express";
import userRoutes from "./routes/users.js"; // correct relative import

const app = express();
const PORT = 3000;

// Use built-in JSON parser before routes
app.use(express.json());

// Optional: request logger for debugging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Mount users router
app.use("/users", userRoutes);

// Friendly handler for invalid JSON
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }
  next(err);
});

// Fallback route
app.get("/", (req, res) => {
  res.send("Home page baby");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
