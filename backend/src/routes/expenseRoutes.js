const express = require("express");
const router = express.Router();
const {
  addExpense,
  updateExpense,
  deleteExpense,
} = require("../controllers/expenseController");

router.post("/", addExpense);
router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);

module.exports = router;
