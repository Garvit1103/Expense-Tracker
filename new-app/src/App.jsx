import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AddExpense from "./pages/AddExpense";
import AddIncome from "./pages/AddIncome";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/expense" element={<AddExpense />} />
            <Route path="/income" element={<AddIncome />} />
        </Routes>
    );
}

export default App;