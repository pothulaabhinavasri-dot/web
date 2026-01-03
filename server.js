const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// API to create transaction
app.post("/create-transaction", (req, res) => {
  const { amount, pay } = req.body;

  const transaction = {
    txId: "TXN" + Math.floor(Math.random() * 1000000000),
    amount,
    pay,
    status: "pending"
  };

  res.json(transaction);
});

