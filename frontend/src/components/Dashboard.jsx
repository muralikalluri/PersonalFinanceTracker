import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Dashboard = ({ transactions }) => {
    const [summary, setSummary] = useState({ credit: 0, debit: 0 });
    const [timeRange, setTimeRange] = useState('all'); // all, week, month, year

    useEffect(() => {
        const now = new Date();
        const filteredTransactions = transactions.filter(t => {
            if (timeRange === 'all') return true;
            const tDate = new Date(t.date);
            if (timeRange === 'week') {
                const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                return tDate >= oneWeekAgo;
            }
            if (timeRange === 'month') {
                const oneMonthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
                return tDate >= oneMonthAgo;
            }
            if (timeRange === 'year') {
                const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
                return tDate >= oneYearAgo;
            }
            return true;
        });

        const credit = filteredTransactions.filter(t => t.type === 'credit').reduce((acc, curr) => acc + curr.amount, 0);
        const debit = filteredTransactions.filter(t => t.type === 'debit').reduce((acc, curr) => acc + curr.amount, 0);
        setSummary({ credit, debit });
    }, [transactions, timeRange]);

    const data = {
        labels: ['Credit', 'Debit'],
        datasets: [
            {
                label: 'Amount',
                data: [summary.credit, summary.debit],
                backgroundColor: ['rgba(75, 192, 192, 0.6)', 'rgba(255, 99, 132, 0.6)'],
            },
        ],
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h2>Financial Overview</h2>
                <div className="time-range-selector">
                    <button className={timeRange === 'all' ? 'active' : ''} onClick={() => setTimeRange('all')}>All Time</button>
                    <button className={timeRange === 'week' ? 'active' : ''} onClick={() => setTimeRange('week')}>Last 7 Days</button>
                    <button className={timeRange === 'month' ? 'active' : ''} onClick={() => setTimeRange('month')}>Last Month</button>
                    <button className={timeRange === 'year' ? 'active' : ''} onClick={() => setTimeRange('year')}>Last Year</button>
                </div>
            </div>

            <div className="summary-cards">
                <div className="card credit">
                    <h3>Total Income</h3>
                    <p>₹{summary.credit.toFixed(2)}</p>
                </div>
                <div className="card debit">
                    <h3>Total Expenses</h3>
                    <p>₹{summary.debit.toFixed(2)}</p>
                </div>
                <div className="card balance">
                    <h3>Balance</h3>
                    <p>₹{(summary.credit - summary.debit).toFixed(2)}</p>
                </div>
            </div>
            <div className="charts">
                <div className="chart-container">
                    <Bar data={data} options={{ responsive: true, plugins: { legend: { position: 'top' }, title: { display: true, text: 'Income vs Expense' } } }} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
