const fmt = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function Summary({ transactions }) {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  return (
    <div className="summary">
      <div className="summary-card summary-income">
        <h3>Total Income</h3>
        <p className="income-amount">${fmt(totalIncome)}</p>
      </div>
      <div className="summary-card summary-expenses">
        <h3>Total Expenses</h3>
        <p className="expense-amount">${fmt(totalExpenses)}</p>
      </div>
      <div className="summary-card summary-balance">
        <h3>Net Balance</h3>
        <p className={`balance-amount${balance < 0 ? ' balance-negative' : ''}`}>
          {balance < 0 ? '−' : ''}${fmt(Math.abs(balance))}
        </p>
      </div>
    </div>
  );
}

export default Summary;
