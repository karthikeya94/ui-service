import React, { useState } from 'react';
import { Shield, AlertTriangle, Activity, Loader2, Gauge, Target } from 'lucide-react';

const Risk = () => {
    const [formData, setFormData] = useState({
        transactionId: 'T' + Math.floor(Math.random() * 1000000),
        customerId: 'C123456',
        amount: 5000.00,
        merchant: 'Amazon',
        country: 'IN',
        city: 'Bangalore'
    });

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const calculateRisk = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const res = await fetch('/api/risk/api/v1/risk/calculate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    transactionId: formData.transactionId,
                    customerId: formData.customerId,
                    amount: parseFloat(formData.amount),
                    merchant: formData.merchant,
                    location: {
                        country: formData.country,
                        city: formData.city
                    },
                    timestamp: new Date().toISOString()
                })
            });

            const data = await res.json();
            if (res.ok) {
                setResult(data);
            } else {
                setError(data);
            }
        } catch (err) {
            setError({ message: err.message });
        } finally {
            setLoading(false);
        }
    };

    const getRiskColor = (level) => {
        switch (level) {
            case 'LOW': return { color: 'var(--success)', bg: 'rgba(0, 230, 118, 0.1)', border: 'rgba(0, 230, 118, 0.25)', glow: 'rgba(0, 230, 118, 0.3)' };
            case 'MEDIUM': return { color: 'var(--warning)', bg: 'rgba(255, 171, 0, 0.1)', border: 'rgba(255, 171, 0, 0.25)', glow: 'rgba(255, 171, 0, 0.3)' };
            case 'HIGH': return { color: 'var(--danger)', bg: 'rgba(255, 82, 82, 0.1)', border: 'rgba(255, 82, 82, 0.25)', glow: 'rgba(255, 82, 82, 0.3)' };
            default: return { color: 'var(--text-secondary)', bg: 'transparent', border: 'var(--border-color)', glow: 'transparent' };
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Risk Scoring</h1>
                <p className="page-subtitle">Calculate real-time risk scores for transactions</p>
            </div>

            <div className="grid-cols-2" style={{ alignItems: 'start' }}>
                <div className="glass-panel card">
                    <div className="section-header">
                        <div className="section-icon" style={{ background: 'linear-gradient(135deg, rgba(0, 230, 118, 0.15), rgba(0, 230, 118, 0.05))' }}>
                            <Activity size={20} style={{ color: 'var(--success)' }} />
                        </div>
                        <h3 className="section-title">Transaction Context</h3>
                    </div>

                    <form onSubmit={calculateRisk}>
                        <div className="input-group">
                            <label className="label">Transaction ID</label>
                            <input type="text" name="transactionId" className="input" value={formData.transactionId} onChange={handleChange} />
                        </div>
                        <div className="input-group">
                            <label className="label">Customer ID</label>
                            <input type="text" name="customerId" className="input" value={formData.customerId} onChange={handleChange} />
                        </div>
                        <div className="grid-cols-2" style={{ gap: '1rem' }}>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Amount</label>
                                <input type="number" name="amount" className="input" value={formData.amount} onChange={handleChange} />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Merchant</label>
                                <input type="text" name="merchant" className="input" value={formData.merchant} onChange={handleChange} />
                            </div>
                        </div>
                        <div className="grid-cols-2" style={{ gap: '1rem', marginTop: '1.5rem' }}>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Country</label>
                                <input type="text" name="country" className="input" value={formData.country} onChange={handleChange} />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">City</label>
                                <input type="text" name="city" className="input" value={formData.city} onChange={handleChange} />
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '2rem' }} disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    Calculating...
                                </>
                            ) : (
                                <>
                                    <Shield size={18} />
                                    Calculate Risk
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className="glass-panel card">
                    <div className="section-header">
                        <div className="section-icon" style={{ background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.15), rgba(124, 58, 237, 0.05))' }}>
                            <Gauge size={20} style={{ color: 'var(--accent-secondary)' }} />
                        </div>
                        <h3 className="section-title">Risk Assessment</h3>
                    </div>

                    {error && (
                        <div className="alert alert-error animate-fade-in">
                            <AlertTriangle size={20} style={{ color: 'var(--danger)' }} />
                            <div className="alert-content">
                                <p className="alert-title" style={{ color: 'var(--danger)' }}>Error</p>
                                <p className="alert-message">{error.message || JSON.stringify(error)}</p>
                            </div>
                        </div>
                    )}

                    {result && result.riskAssessment && (
                        <div className="animate-fade-in">
                            <div className="result-card" style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1.5rem',
                                marginBottom: '2rem',
                                background: getRiskColor(result.riskAssessment.riskLevel).bg,
                                borderColor: getRiskColor(result.riskAssessment.riskLevel).border
                            }}>
                                <div className={`score-circle score-circle-${result.riskAssessment.riskLevel.toLowerCase()}`}>
                                    {result.riskAssessment.riskScore}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h3 style={{
                                        fontSize: '1.75rem',
                                        fontWeight: 700,
                                        marginBottom: '0.25rem',
                                        color: getRiskColor(result.riskAssessment.riskLevel).color
                                    }}>
                                        {result.riskAssessment.riskLevel}
                                    </h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
                                        Decision: <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{result.riskAssessment.decision}</span>
                                    </p>
                                </div>
                            </div>

                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                marginBottom: '1rem',
                                color: 'var(--text-muted)',
                                fontSize: '0.75rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em',
                                fontWeight: 600
                            }}>
                                <Target size={14} />
                                Risk Factors
                            </div>

                            <div className="grid-cols-2" style={{ gap: '0.75rem' }}>
                                {Object.entries(result.riskAssessment.riskFactors).map(([key, value], index) => (
                                    <div
                                        key={key}
                                        className="animate-fade-in"
                                        style={{
                                            padding: '1rem',
                                            background: 'rgba(255, 255, 255, 0.02)',
                                            borderRadius: 'var(--radius-md)',
                                            border: '1px solid var(--border-color)',
                                            animationDelay: `${index * 0.05}s`
                                        }}
                                    >
                                        <p style={{
                                            fontSize: '0.6875rem',
                                            color: 'var(--text-muted)',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.05em',
                                            marginBottom: '0.375rem'
                                        }}>
                                            {key.replace(/([A-Z])/g, ' $1').trim()}
                                        </p>
                                        <p style={{ fontWeight: 600, fontSize: '1.125rem', color: 'var(--text-primary)' }}>{value}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {!result && !error && (
                        <div className="empty-state">
                            <Shield size={64} className="empty-state-icon" />
                            <p className="empty-state-text">Submit transaction details to calculate risk</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Risk;
