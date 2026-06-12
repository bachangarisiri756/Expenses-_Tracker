function Reports({ expenses }) {
  const totalExpense = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const categoryCount = {};

  expenses.forEach((expense) => {
    categoryCount[expense.category] =
      (categoryCount[expense.category] || 0) + 1;
  });

  let highestCategory = "No Data";

  if (expenses.length > 0) {
    highestCategory = Object.keys(categoryCount).reduce(
      (a, b) =>
        categoryCount[a] > categoryCount[b] ? a : b
    );
  }

  return (
    <div className="card">
      <h1>Reports</h1>

      <div className="report-box">
        <h3>Total Expenses</h3>
        <p>₹{totalExpense}</p>
      </div>

      <div className="report-box">
        <h3>Total Transactions</h3>
        <p>{expenses.length}</p>
      </div>

      <div className="report-box">
        <h3>Highest Category</h3>
        <p>{highestCategory}</p>
      </div>
    </div>
  );
}

export default Reports;