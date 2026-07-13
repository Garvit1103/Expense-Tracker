import { useState } from "react";

function AddExpense() {
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");
  const [date, setDate] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const response = await fetch("http://127.0.0.1:8000/expense/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: Number(amount),
        type: type,
        date: date,
      }),
    });

    const data = await response.json();

    console.log(data);

    if (response.ok) {
      alert("Expense added!");

      setAmount("");
      setType("");
      setDate("");
    } else {
      alert("Failed to add expense.");
    }
  }

  return (
    <div>
      <h1>Add Expense</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Type"
          value={type}
          onChange={(e) => setType(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default AddExpense;