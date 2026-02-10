const BASE_URL = "http://localhost:5000/api";

export const getProjects = async () => {
  const res = await fetch(`${BASE_URL}/projects`);
  return res.json();
};

export const addProject = async (project) => {
  await fetch(`${BASE_URL}/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(project)
  });
};

export const getProjectDetails = async (id) => {
  const res = await fetch(`${BASE_URL}/projects/${id}`);
  return res.json();
};

export const addExpense = async (expense) => {
  await fetch(`${BASE_URL}/expenses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expense)
  });
};

export const updateExpense = async (id, expense) => {
  await fetch(`${BASE_URL}/expenses/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expense)
  });
};

export const deleteExpense = async (id) => {
  await fetch(`${BASE_URL}/expenses/${id}`, {
    method: "DELETE"
  });
};

