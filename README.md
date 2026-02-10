built as a full-stack application using React (Frontend), Node.js + Express (Backend), and PostgreSQL (Database)

Create projects with budgets

Add, edit, and delete expenses

Track total expenses

View remaining project budgets in real time

Features

Projects

Create a new project

View all projects

View estimated budget

View total expenses

View remaining budget

Expenses

Add expenses to a project

Edit expenses

Delete expenses

Categorize expenses (material, labor, other)

Automatically update budget calculations

Tech Stack

Frontend

React.js

JavaScript (ES6)

HTML & CSS

Fetch API

Backend

Node.js

Express.js

PostgreSQL

pg (PostgreSQL client)

dotenv

cors

Tools

Postman (API testing)

pgAdmin (Database management)

Git & GitHub

Project Folder Structure

project-tracker/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── projectController.js
│   │   │   └── expenseController.js
│   │   ├── routes/
│   │   │   ├── projectRoutes.js
│   │   │   └── expenseRoutes.js
│   │   └── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddProject.js
│   │   │   ├── ProjectList.js
│   │   │   ├── ProjectItem.js
│   │   │   └── ExpenseList.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── public/
│
└── README.md

Database Name

project_tracker

Projects Table

CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  client_name VARCHAR(100),
  estimated_budget NUMERIC
);

Expenses Table

CREATE TABLE expenses (
  id SERIAL PRIMARY KEY,
  project_id INT REFERENCES projects(id) ON DELETE CASCADE,
  description TEXT,
  amount NUMERIC,
  category VARCHAR(50)
);

Backend Setup

cd backend
npm install

Create .env File

PORT=5000
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=project_tracker
DB_PORT=5432


Start Backend Server

npm start

http://localhost:5000

project Api's

POST	/api/projects	  Create a project
GET	/api/projects	     Get all projects 
GET	/api/projects/:id 	Get single project with expenses

Expenses APIs

POST	/api/expenses	      Add expense to project
GET	/api/projects/:id	    Fetch expenses of project
PUT	/api/expenses/:id   	Update expense
DELETE	/api/expenses/:id	  Delete expense


Frontend Setup

cd frontend
npm install
npm start

http://localhost:3000

  










































