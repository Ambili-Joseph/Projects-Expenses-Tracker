const db = require("../config/db");

// ADD EXPENSE
exports.addExpense = async (req, res) => {
  const { project_id, description, amount, category } = req.body;

  const result = await db.query(
    "INSERT INTO expenses (project_id, description, amount, category) VALUES ($1,$2,$3,$4) RETURNING *",
    [project_id, description, amount, category]
  );

  res.json(result.rows[0]);
};

// UPDATE EXPENSE
exports.updateExpense = async (req, res) => {
  const { id } = req.params;
  const { description, amount, category } = req.body;

  const result = await db.query(
    "UPDATE expenses SET description=$1, amount=$2, category=$3 WHERE id=$4 RETURNING *",
    [description, amount, category, id]
  );

  res.json(result.rows[0]);
};

// DELETE EXPENSE
exports.deleteExpense = async (req, res) => {
  const { id } = req.params;
  await db.query("DELETE FROM expenses WHERE id=$1", [id]);
  res.json({ message: "Expense deleted" });
};
