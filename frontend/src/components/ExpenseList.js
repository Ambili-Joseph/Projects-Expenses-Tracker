import React, { useEffect, useState } from "react";
import {
  addExpense,
  deleteExpense,
  getProjectDetails,
  updateExpense
} from "../services/api";

function ExpenseList({ projectId, onUpdate }) {
  const [expenses, setExpenses] = useState([]);
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("material");

  const [editId, setEditId] = useState(null);
  const [editDesc, setEditDesc] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editCategory, setEditCategory] = useState("material");

  const loadExpenses = async () => {
    const data = await getProjectDetails(projectId);
    setExpenses(data.expenses);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  // ADD EXPENSE
  const submit = async () => {
    if (!desc || !amount) return alert("All fields required");

    await addExpense({
      project_id: projectId,
      description: desc,
      amount,
      category
    });

    setDesc("");
    setAmount("");
    setCategory("material");

    loadExpenses();
    onUpdate();
  };

  // UPDATE EXPENSE
  const saveEdit = async (id) => {
    await updateExpense(id, {
      description: editDesc,
      amount: editAmount,
      category: editCategory
    });

    setEditId(null);
    loadExpenses();
    onUpdate();
  };

  return (
    <>
      <h4>Expenses</h4>

      <table border="1" width="100%" cellPadding="6">
        <thead>
          <tr>
            <th>Description</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {expenses.map((e) => (
            <tr key={e.id}>
              <td>
                {editId === e.id ? (
                  <input
                    value={editDesc}
                    onChange={(ev) => setEditDesc(ev.target.value)}
                  />
                ) : (
                  e.description
                )}
              </td>

              <td>
                {editId === e.id ? (
                  <input
                    type="number"
                    value={editAmount}
                    onChange={(ev) => setEditAmount(ev.target.value)}
                  />
                ) : (
                  e.amount
                )}
              </td>

              <td>
                {editId === e.id ? (
                  <select
                    value={editCategory}
                    onChange={(ev) => setEditCategory(ev.target.value)}
                  >
                    <option value="material">Material</option>
                    <option value="labor">Labor</option>
                    <option value="other">Other</option>
                  </select>
                ) : (
                  e.category
                )}
              </td>

              <td>
                {editId === e.id ? (
                  <>
                    <button onClick={() => saveEdit(e.id)}>Save</button>{" "}
                    <button onClick={() => setEditId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setEditId(e.id);
                        setEditDesc(e.description);
                        setEditAmount(e.amount);
                        setEditCategory(e.category);
                      }}
                    >
                      Edit
                    </button>{" "}
                    <button
                      onClick={async () => {
                        await deleteExpense(e.id);
                        loadExpenses();
                        onUpdate();
                      }}
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h4>Add Expense</h4>
      <input
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="material">Material</option>
        <option value="labor">Labor</option>
        <option value="other">Other</option>
      </select>
      <button onClick={submit}>Add Expense</button>
    </>
  );
}

export default ExpenseList;
