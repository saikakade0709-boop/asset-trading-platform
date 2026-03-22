const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let balance = 10000;
let price = 100;
let quantity = 0;

app.get("/data", (req, res) => {
  res.json({ balance, price, quantity });
});

app.post("/buy", (req, res) => {
  if (balance >= price) {
    balance -= price;
    quantity++;
    price += 5;
  }
  res.json({ balance, price, quantity });
});

app.post("/sell", (req, res) => {
  if (quantity > 0) {
    balance += price;
    quantity--;
    price -= 5;
  }
  res.json({ balance, price, quantity });
});

app.listen(5000, () => console.log("Server running on port 5000"));
