import React, { useState, useEffect } from 'react';
import TransactionForm from './components/TransactionForm';
import Dashboard from './components/Dashboard';
import api from './api';
import './App.css';

function App() {
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    try {
      const response = await api.get('/transactions/');
      setTransactions(response.data);
    } catch (error) {
      console.error("Error fetching transactions", error);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div className="app-container">
      <header>
        <h1>Personal Finance Tracker</h1>
      </header>
      <main>
        <Dashboard transactions={transactions} />
        <TransactionForm onTransactionAdded={fetchTransactions} />
        <div className="transaction-list">
          <h3>Recent Transactions</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr key={t.id}>
                    <td>{t.date}</td>
                    <td><span className={`badge ${t.type}`}>{t.type}</span></td>
                    <td>{t.category}</td>
                    <td>{t.description}</td>
                    <td className={`amount ${t.type}`}>
                      {t.type === 'credit' ? '+' : '-'} ₹{t.amount.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
