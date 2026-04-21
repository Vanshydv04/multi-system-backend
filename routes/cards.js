const express = require("express");
const router = express.Router();

let cards = [];

// Get all cards
router.get("/", (req, res) => {
res.json(cards);
});

// Add new card
router.post("/", (req, res) => {
const card = req.body;
cards.push(card);
res.json({ message: "Card added successfully", card });
});

// Delete card
router.delete("/:index", (req, res) => {
const index = req.params.index;
cards.splice(index, 1);
res.json({ message: "Card deleted successfully" });
});

module.exports = router;
