const express = require("express");
const app = express();
const cardRoutes = require("./routes/cards");

app.use(express.json());
app.use("/cards", cardRoutes);

app.listen(3000, () => {
console.log("Server running at http://localhost:3000");
});
