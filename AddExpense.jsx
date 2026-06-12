import { useState } from "react";

function AddExpense({ expenses, setExpenses }) {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");

    const addExpense = () => {
        if (!title || !amount || !category) {
            alert("Please fill all fields");
            return;
        }

        const newExpense = {
            id: Date.now(),
            title,
            amount: Number(amount),
            category,
        };

        setExpenses([...expenses, newExpense]);

        setTitle("");
        setAmount("");
        setCategory("");
    };

    return (
        <div className="card">
            <h1>Add New Expense</h1>

            <input
                type="text"
                placeholder="Enter Expense Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <input
                type="number"
                placeholder="Enter Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="">Select Category</option>
                <option value="Food">Food</option>
                <option value="Travel">Travel</option>
                <option value="Shopping">Shopping</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Bills">Bills</option>
                <option value="Education">Education</option>
                <option value="Healthcare">Healthcare</option>
            </select>

            <button onClick={addExpense}>
                Add Expense
            </button>
        </div>
    );
}

export default AddExpense;