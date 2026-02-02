import React, { useState } from 'react';
import { Scale, FileText, CheckCircle, XCircle, UserCheck, Loader2, Shield, Landmark } from 'lucide-react';

const Compliance = () => {
    const [formData, setFormData] = useState({
        transactionId: 'T' + Math.floor(Math.random() * 1000000),
        customerId: 'C123456',
        amount: 5000.00,
        beneficiaryName: 'John Doe',
        beneficiaryAccount: 'ACC12345678',
        beneficiaryBank: 'BANK001'
    });

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleCheck = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);
        try {
            const res = await fetch('/api/compliance/api/v1/compliance/aml-check', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    transactionId: formData.transactionId,
                    customerId: formData.customerId,
                    amount: parseFloat(formData.amount),
                    beneficiary: {
                        name: formData.beneficiaryName,
                        accountNumber: formData.beneficiaryAccount,
                        bankCode: formData.beneficiaryBank
                    }
                })
            });
            const data = await res.json();
            setResult(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const isPassing = result?.amlStatus === 'PASS';

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Compliance & AML</h1>
                <p className="page-subtitle">Perform Anti-Money Laundering checks and sanctions screening</p>
            </div>

            <div className="grid-cols-2" style={{ alignItems: 'start' }}>
                <div className="glass-panel card">
                    <div className="section-header">
                        <div className="section-icon" style={{ background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.15), rgba(124, 58, 237, 0.1))' }}>
                            <FileText size={20} style={{ color: 'var(--accent-primary)' }} />
                        </div>
                        <h3 className="section-title">AML Check Request</h3>
                    </div>

                    <form onSubmit={handleCheck}>
                        <div className="grid-cols-2" style={{ gap: '1rem' }}>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Transaction ID</label>
                                <input type="text" className="input" value={formData.transactionId} onChange={e => setFormData({ ...formData, transactionId: e.target.value })} />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Customer ID</label>
                                <input type="text" className="input" value={formData.customerId} onChange={e => setFormData({ ...formData, customerId: e.target.value })} />
                            </div>
                        </div>
                        <div className="input-group" style={{ marginTop: '1.5rem' }}>
                            <label className="label">Amount</label>
                            <input type="number" className="input" value={formData.amount} onChange={e => setFormData({ ...formData, amount: e.target.value })} />
                        </div>

                        <div style={{
                            height: '1px',
                            background: 'linear-gradient(90deg, transparent, var(--border-color), transparent)',
                            margin: '1.5rem 0'
                        }} />

                        <div className="section-header">
                            <div className="section-icon" style={{ background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.15), rgba(124, 58, 237, 0.05))' }}>
                                <UserCheck size={20} style={{ color: 'var(--accent-secondary)' }} />
                            </div>
                            <h3 className="section-title">Beneficiary Details</h3>
                        </div>

                        <div className="input-group">
                            <label className="label">Name</label>
                            <input type="text" className="input" value={formData.beneficiaryName} onChange={e => setFormData({ ...formData, beneficiaryName: e.target.value })} />
                        </div>
                        <div className="grid-cols-2" style={{ gap: '1rem' }}>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Account Number</label>
                                <input type="text" className="input" value={formData.beneficiaryAccount} onChange={e => setFormData({ ...formData, beneficiaryAccount: e.target.value })} />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Bank Code</label>
                                <input type="text" className="input" value={formData.beneficiaryBank} onChange={e => setFormData({ ...formData, beneficiaryBank: e.target.value })} />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '2rem' }} disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    Checking...
                                </>
                            ) : (
                                <>
                                    <Shield size={18} />
                                    Run AML Check
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className="glass-panel card">
                    <div className="section-header">
                        <div className="section-icon" style={{ background: 'linear-gradient(135deg, rgba(0, 230, 118, 0.15), rgba(0, 230, 118, 0.05))' }}>
                            <Scale size={20} style={{ color: 'var(--success)' }} />
                        </div>
                        <h3 className="section-title">Check Results</h3>
                    </div>

                    {!result && (
                        <div className="empty-state">
                            <Landmark size={64} className="empty-state-icon" />
                            <p className="empty-state-text">Run a check to see results</p>
                        </div>
                    )}

                    {result && (
                        <div className="animate-fade-in">
                            <div className="result-card" style={{
                                background: isPassing ? 'rgba(0, 230, 118, 0.08)' : 'rgba(255, 82, 82, 0.08)',
                                border: `1px solid ${isPassing ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255, 82, 82, 0.2)'}`,
                                marginBottom: '2rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1.5rem'
                            }}>
                                <div style={{
                                    width: '64px',
                                    height: '64px',
                                    borderRadius: '50%',
                                    background: isPassing ? 'rgba(0, 230, 118, 0.15)' : 'rgba(255, 82, 82, 0.15)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0
                                }}>
                                    {isPassing ? (
                                        <CheckCircle size={32} style={{ color: 'var(--success)' }} />
                                    ) : (
                                        <XCircle size={32} style={{ color: 'var(--danger)' }} />
                                    )}
                                </div>
                                <div>
                                    <h3 style={{
                                        fontSize: '1.5rem',
                                        fontWeight: 700,
                                        color: isPassing ? 'var(--success)' : 'var(--danger)',
                                        marginBottom: '0.25rem'
                                    }}>
                                        {result.amlStatus}
                                    </h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
                                        Reporting Required: <span style={{
                                            color: result.reportingRequired ? 'var(--warning)' : 'var(--text-primary)',
                                            fontWeight: 600
                                        }}>
                                            {result.reportingRequired ? 'YES' : 'NO'}
                                        </span>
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
                                <FileText size={14} />
                                Detailed Checks
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                                {result.checks && Object.entries(result.checks).map(([key, value], index) => {
                                    const isPass = value === 'PASS' || value === 'NOT_TRIGGERED';
                                    return (
                                        <div
                                            key={key}
                                            className="data-row animate-fade-in"
                                            style={{ animationDelay: `${index * 0.05}s` }}
                                        >
                                            <span style={{ textTransform: 'capitalize', fontWeight: 500, color: 'var(--text-primary)' }}>
                                                {key.replace(/([A-Z])/g, ' $1').trim()}
                                            </span>
                                            <span className={`badge ${isPass ? 'badge-success' : 'badge-danger'}`}>
                                                {value}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Compliance;
