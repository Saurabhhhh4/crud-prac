// routes/users.js
import express from "express";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();

// In-memory users array (demo)
const users = [];

// GET /users
router.get("/", (req, res) => {
  res.json(users);
});

// GET /users/:id
router.get("/:id", (req, res) => {
  const user = users.find((u) => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

// POST /users
router.post("/", (req, res) => {
  const { first_name, last_name, email } = req.body;
  if (!first_name || !last_name || !email) {
    return res
      .status(400)
      .json({ error: "first_name, last_name and email are required" });
  }

  const newUser = { id: uuidv4(), first_name, last_name, email };
  users.push(newUser);
  res.status(201).json({ message: "User created", user: newUser });
});

// DELETE /users/:id
router.delete("/:id", (req, res) => {
  const userIndex = users.findIndex((u) => u.id === req.params.id); // ✅
  if (userIndex === -1)
    return res.status(404).json({ error: "User not found" });

  users.splice(userIndex, 1);
  res.json({ message: "User deleted" });
});

export default router;
