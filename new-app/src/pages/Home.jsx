import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Home() {
    const [expenses, setExpenses] = useState([]);
    const [income, setIncome] = useState([]);

    useEffect(() => {
        getExpenses();
    }, []);

    useEffect(() => {
        getIncome();
    }, []);

    async function getExpenses() {
        const response = await fetch("http://127.0.0.1:8000/expense/");
        const data = await response.json();

        setExpenses(data);
    }

    async function getIncome() {
        const response = await fetch("http://127.0.0.1:8000/income/");
        const data = await response.json();

        setIncome(data);
    }

    return (
        <div>
            <h1>Home Page</h1>

            <Link to="/expense">
                <button>Add Expense</button>
            </Link>

            <Link to="/income">
                <button>Add Income</button>
            </Link>

            <hr />

            <h1>Expenses</h1>

            {expenses.map((expense) => (
                <div key={expense.id}>
                    <p>Amount: {expense.amount}</p>
                    <p>Type: {expense.type}</p>
                    <p>Date: {expense.date}</p>
                    <hr />
                </div>
            ))}

            <h1>Income</h1>
            {income.map((inc) => (
                <div key={inc.id}>
                    <p>Amount: {inc.amount}</p>
                    <p>Type: {inc.type}</p>
                    <p>Date: {inc.date}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
}

export default Home;