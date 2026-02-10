const db = require("../config/db");

// CREATE PROJECT
exports.createProject = async (req, res) => {
  const { name, client_name, estimated_budget } = req.body;

  const result = await db.query(
    "INSERT INTO projects (name, client_name, estimated_budget) VALUES ($1,$2,$3) RETURNING *",
    [name, client_name, estimated_budget]
  );

  res.json(result.rows[0]);
};

// GET ALL PROJECTS WITH BUDGET SUMMARY
exports.getProjects = async (req, res) => {
  const result = await db.query(`
    SELECT p.id, p.name, p.client_name, p.estimated_budget,
    COALESCE(SUM(e.amount),0) AS total_expenses,
    p.estimated_budget - COALESCE(SUM(e.amount),0) AS remaining_budget
    FROM projects p
    LEFT JOIN expenses e ON p.id = e.project_id
    GROUP BY p.id
  `);

  res.json(result.rows);
};

// GET SINGLE PROJECT + EXPENSES
exports.getProjectById = async (req, res) => {
  const { id } = req.params;

  const project = await db.query(
    "SELECT * FROM projects WHERE id=$1",
    [id]
  );

  const expenses = await db.query(
    "SELECT * FROM expenses WHERE project_id=$1",
    [id]
  );

  res.json({
    project: project.rows[0],
    expenses: expenses.rows,
  });
};
