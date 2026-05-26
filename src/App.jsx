import { useState } from 'react'
import './App.css'
import Summary from './Summary'
import SpendingChart from './SpendingChart'

const CATEGORIES = ["food", "housing", "utilities", "transport", "entertainment", "salary", "other"];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const fmt = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, description: "Salary", amount: 5000, type: "income", category: "salary", date: "2025-01-01" },
    { id: 2, description: "Rent", amount: 1200, type: "expense", category: "housing", date: "2025-01-02" },
    { id: 3, description: "Groceries", amount: 150, type: "expense", category: "food", date: "2025-01-03" },
    { id: 4, description: "Freelance Work", amount: 800, type: "expense", category: "salary", date: "2025-01-05" },
    { id: 5, description: "Electric Bill", amount: 95, type: "expense", category: "utilities", date: "2025-01-06" },
    { id: 6, description: "Dinner Out", amount: 65, type: "expense", category: "food", date: "2025-01-07" },
    { id: 7, description: "Gas", amount: 45, type: "expense", category: "transport", date: "2025-01-08" },
    { id: 8, description: "Netflix", amount: 15, type: "expense", category: "entertainment", date: "2025-01-10" },
  ]);

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("food");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  let filteredTransactions = transactions;
  if (filterType !== "all") filteredTransactions = filteredTransactions.filter(t => t.type === filterType);
  if (filterCategory !== "all") filteredTransactions = filteredTransactions.filter(t => t.category === filterCategory);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) return;
    setTransactions([...transactions, {
      id: Date.now(),
      description,
      amount: parseFloat(amount),
      type,
      category,
      date: new Date().toISOString().split('T')[0],
    }]);
    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("food");
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this transaction?")) return;
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Finance Ledger</h1>
          <p className="subtitle">Personal wealth tracking</p>
        </div>
        <span className="header-count">{transactions.length} entries</span>
      </header>

      <Summary transactions={transactions} />

      <SpendingChart transactions={transactions} />

      <section className="add-transaction">
        <div className="section-label">New Entry</div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0"
            step="0.01"
          />
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cap(cat)}</option>
            ))}
          </select>
          <button type="submit">Add</button>
        </form>
      </section>

      <section className="transactions">
        <div className="transactions-header">
          <div>
            <div className="section-label">Ledger</div>
            <span className="tx-count">{filteredTransactions.length} of {transactions.length}</span>
          </div>
          <div className="filters">
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
              <option value="all">All Categories</option>
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cap(cat)}</option>
              ))}
            </select>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Amount</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map(t => (
              <tr key={t.id}>
                <td className="td-date">{t.date}</td>
                <td className="td-description">{t.description}</td>
                <td><span className={`category-badge cat-${t.category}`}>{t.category}</span></td>
                <td className={t.type === "income" ? "td-amount-income" : "td-amount-expense"}>
                  {t.type === "income" ? "+" : "−"}${fmt(t.amount)}
                </td>
                <td className="td-action">
                  <button className="delete-btn" onClick={() => handleDelete(t.id)}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredTransactions.length === 0 && (
          <div className="empty-state">No transactions match the current filters.</div>
        )}
      </section>
    </div>
  );
}

export default App;
