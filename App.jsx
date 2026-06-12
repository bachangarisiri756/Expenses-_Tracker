import "./App.css";
import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";

import AddExpense from "./AddExpense";
import RecentExpenses from "./RecentExpenses";
import Reports from "./Reports";

function App() {
  const [expenses, setExpenses] = useState([]);

  return (
    <div className="container">
      <div className="sidebar">
        <h2>Expense Tracker</h2>

        <Link to="/">Add Expense</Link>
        <Link to="/recent">Recent Expenses</Link>
        <Link to="/reports">Reports</Link>
      </div>

      <div className="content">
        <Routes>
          <Route
            path="/"
            element={
              <AddExpense
                expenses={expenses}
                setExpenses={setExpenses}
              />
            }
          />

          <Route
            path="/recent"
            element={
              <RecentExpenses
                expenses={expenses}
                setExpenses={setExpenses}
              />
            }
          />

          <Route
            path="/reports"
            element={<Reports expenses={expenses} />}
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;