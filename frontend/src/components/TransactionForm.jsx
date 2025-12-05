import React, { useState } from 'react';
import api from '../api';

const TransactionForm = ({ onTransactionAdded }) => {
    const [formData, setFormData] = useState({
        amount: '',
        type: 'debit',
        category: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/transactions/', formData);
            onTransactionAdded();
            setFormData({
                amount: '',
                type: 'debit',
                category: '',
                description: '',
                date: new Date().toISOString().split('T')[0],
            });
        } catch (error) {
            console.error("Error adding transaction", error);
        }
    };

    return (
        <div className="transaction-form-container">
            <h3>Add Transaction</h3>
            <form onSubmit={handleSubmit} className="transaction-form">
                <div className="form-group">
                    <label>Amount</label>
                    <input type="number" name="amount" value={formData.amount} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Type</label>
                    <select name="type" value={formData.type} onChange={handleChange}>
                        <option value="credit">Credit</option>
                        <option value="debit">Debit</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Category</label>
                    <input type="text" name="category" value={formData.category} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Description</label>
                    <input type="text" name="description" value={formData.description} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Date</label>
                    <input type="date" name="date" value={formData.date} onChange={handleChange} required />
                </div>
                <button type="submit">Add Transaction</button>
            </form>
        </div>
    );
};

export default TransactionForm;
