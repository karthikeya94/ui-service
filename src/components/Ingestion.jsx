import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Globe, CreditCard, MapPin, Loader2 } from 'lucide-react';

const Ingestion = () => {
    const [formData, setFormData] = useState({
        customerId: 'C123456',
        amount: 5000.00,
        currency: 'USD',
        merchant: 'Amazon',
        merchantCategory: 'Electronics Retail',
        channel: 'online',
        device: 'mobile',
        country: 'IN',
        city: 'Bangalore',
        ip: '203.0.113.45'
    });

    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);
        setResponse(null);

        const payload = {
            customerId: formData.customerId,
            amount: parseFloat(formData.amount),
            currency: formData.currency,
            merchant: formData.merchant,
            merchantCategory: formData.merchantCategory,
            timestamp: new Date().toISOString(),
            channel: formData.channel,
            device: formData.device,
            location: {
                country: formData.country,
                city: formData.city,
                ip: formData.ip
            }
        };

        try {
            const res = await fetch('/api/ingestion/api/v1/transactions/ingest', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const data = await res.json();
            setStatus(res.ok ? 'success' : 'error');
            setResponse(data);
        } catch (error) {
            setStatus('error');
            setResponse({ error: 'Network Error', message: error.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Transaction Ingestion</h1>
                <p className="page-subtitle">Submit new transactions for processing and validation</p>
            </div>

            <div className="grid-cols-2" style={{ alignItems: 'start' }}>
                <div className="card glass-panel">
                    <div className="section-header">
                        <div className="section-icon" style={{ background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.15), rgba(124, 58, 237, 0.1))' }}>
                            <CreditCard size={20} style={{ color: 'var(--accent-primary)' }} />
                        </div>
                        <h3 className="section-title">Transaction Details</h3>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="grid-cols-2" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Customer ID</label>
                                <input
                                    type="text"
                                    name="customerId"
                                    className="input"
                                    value={formData.customerId}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Amount</label>
                                <input
                                    type="number"
                                    name="amount"
                                    className="input"
                                    value={formData.amount}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Currency</label>
                                <select name="currency" className="select" value={formData.currency} onChange={handleChange}>
                                    <option value="USD">USD</option>
                                    <option value="EUR">EUR</option>
                                    <option value="GBP">GBP</option>
                                    <option value="INR">INR</option>
                                </select>
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Merchant</label>
                                <input
                                    type="text"
                                    name="merchant"
                                    className="input"
                                    value={formData.merchant}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Category</label>
                                <input
                                    type="text"
                                    name="merchantCategory"
                                    className="input"
                                    value={formData.merchantCategory}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Channel</label>
                                <select name="channel" className="select" value={formData.channel} onChange={handleChange}>
                                    <option value="online">Online</option>
                                    <option value="atm">ATM</option>
                                    <option value="branch">Branch</option>
                                    <option value="mobile">Mobile</option>
                                </select>
                            </div>
                        </div>

                        <div style={{
                            height: '1px',
                            background: 'linear-gradient(90deg, transparent, var(--border-color), transparent)',
                            margin: '1.5rem 0'
                        }} />

                        <div className="section-header">
                            <div className="section-icon" style={{ background: 'linear-gradient(135deg, rgba(0, 230, 118, 0.15), rgba(0, 230, 118, 0.05))' }}>
                                <MapPin size={20} style={{ color: 'var(--success)' }} />
                            </div>
                            <h3 className="section-title">Location & Device</h3>
                        </div>

                        <div className="grid-cols-3" style={{ gap: '1rem' }}>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Country</label>
                                <input type="text" name="country" className="input" value={formData.country} onChange={handleChange} />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">City</label>
                                <input type="text" name="city" className="input" value={formData.city} onChange={handleChange} />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">IP Address</label>
                                <input type="text" name="ip" className="input" value={formData.ip} onChange={handleChange} />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: '100%', marginTop: '2rem' }}
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                <>
                                    <Send size={18} />
                                    Submit Transaction
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className="card glass-panel" style={{ height: 'fit-content' }}>
                    <div className="section-header">
                        <div className="section-icon" style={{ background: status === 'success' ? 'linear-gradient(135deg, rgba(0, 230, 118, 0.15), rgba(0, 230, 118, 0.05))' : status === 'error' ? 'linear-gradient(135deg, rgba(255, 82, 82, 0.15), rgba(255, 82, 82, 0.05))' : 'var(--gradient-subtle)' }}>
                            <Globe size={20} style={{ color: status === 'success' ? 'var(--success)' : status === 'error' ? 'var(--danger)' : 'var(--accent-primary)' }} />
                        </div>
                        <h3 className="section-title">API Response</h3>
                    </div>

                    {status === 'success' && (
                        <div className="alert alert-success animate-fade-in">
                            <CheckCircle size={20} className="alert-icon" style={{ color: 'var(--success)' }} />
                            <div className="alert-content">
                                <p className="alert-title" style={{ color: 'var(--success)' }}>Success</p>
                                <p className="alert-message">Transaction submitted successfully</p>
                            </div>
                        </div>
                    )}

                    {status === 'error' && (
                        <div className="alert alert-error animate-fade-in">
                            <AlertCircle size={20} className="alert-icon" style={{ color: 'var(--danger)' }} />
                            <div className="alert-content">
                                <p className="alert-title" style={{ color: 'var(--danger)' }}>Error</p>
                                <p className="alert-message">Submission failed</p>
                            </div>
                        </div>
                    )}

                    <div className="response-panel">
                        {response ? (
                            <pre className="animate-fade-in">{JSON.stringify(response, null, 2)}</pre>
                        ) : (
                            <div className="empty-state" style={{ minHeight: '280px' }}>
                                <Send size={48} className="empty-state-icon" />
                                <p className="empty-state-text">Waiting for submission...</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Ingestion;
