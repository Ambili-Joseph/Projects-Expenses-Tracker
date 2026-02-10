import React, { useState } from "react";
import API from "../services/api";

function AddExpense({ projectId }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const addExpense = async (e) => {
    e.preventDefault();

    await API.post("/expenses", {
      project_id: projectId,
      description,
      amount,
      category
    });

    alert("Expense Added");
    window.location.reload();
  };

  return (
    <form onSubmit={addExpense}>
      <h4>Add Expense</h4>

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      /><br />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      /><br />

      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      /><br /><br />

      <button type="submit">Add Expense</button>
    </form>
  );
}

export default AddExpense;
