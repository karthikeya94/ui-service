import React, { useState, useEffect } from 'react';
import { GitMerge, Play, RefreshCw, CheckCircle, Clock, XCircle, Loader2, Workflow, ArrowRight } from 'lucide-react';

const Orchestration = () => {
    const [transactionId, setTransactionId] = useState('T' + Math.floor(Math.random() * 1000000));
    const [sagaStatus, setSagaStatus] = useState(null);
    const [loading, setLoading] = useState(false);
    const [polling, setPolling] = useState(false);

    const startSaga = async () => {
        setLoading(true);
        setSagaStatus(null);
        try {
            const res = await fetch('/api/orchestration/api/v1/orchestration/start', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ transactionId })
            });
            const data = await res.json();
            setSagaStatus(data);
            setPolling(true);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const checkStatus = async () => {
        if (!transactionId) return;
        try {
            const res = await fetch(`/api/orchestration/api/v1/orchestration/transaction/${transactionId}/status`);
            if (res.ok) {
                const data = await res.json();
                setSagaStatus(data);
                if (data.status === 'COMPLETED' || data.status === 'FAILED' || data.status === 'REJECTED') {
                    setPolling(false);
                }
            }
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        let interval;
        if (polling) {
            interval = setInterval(checkStatus, 2000);
        }
        return () => clearInterval(interval);
    }, [polling, transactionId]);

    const getStepIcon = (status) => {
        switch (status) {
            case 'COMPLETED': return <CheckCircle size={22} style={{ color: 'var(--success)' }} />;
            case 'PENDING': return <Clock size={22} style={{ color: 'var(--warning)' }} />;
            case 'FAILED': return <XCircle size={22} style={{ color: 'var(--danger)' }} />;
            default: return <div style={{ width: 22, height: 22, borderRadius: '50%', border: '2px solid var(--text-muted)', opacity: 0.3 }} />;
        }
    };

    const getStepColor = (status) => {
        switch (status) {
            case 'COMPLETED': return { bg: 'rgba(0, 230, 118, 0.1)', border: 'rgba(0, 230, 118, 0.2)' };
            case 'PENDING': return { bg: 'rgba(255, 171, 0, 0.1)', border: 'rgba(255, 171, 0, 0.2)' };
            case 'FAILED': return { bg: 'rgba(255, 82, 82, 0.1)', border: 'rgba(255, 82, 82, 0.2)' };
            default: return { bg: 'transparent', border: 'var(--border-color)' };
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Transaction Orchestration</h1>
                <p className="page-subtitle">Manage and monitor distributed transaction sagas</p>
            </div>

            <div className="glass-panel card" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                    <div className="input-group" style={{ flex: 1, marginBottom: 0 }}>
                        <label className="label">Transaction ID</label>
                        <input
                            type="text"
                            className="input"
                            value={transactionId}
                            onChange={e => setTransactionId(e.target.value)}
                        />
                    </div>
                    <button
                        className="btn btn-primary"
                        onClick={startSaga}
                        disabled={loading || polling}
                        style={{ height: '50px' }}
                    >
                        {loading ? (
                            <>
                                <Loader2 size={18} className="animate-spin" />
                                Starting...
                            </>
                        ) : (
                            <>
                                <Play size={18} />
                                Start Saga
                            </>
                        )}
                    </button>
                    {sagaStatus && (
                        <button className="btn btn-secondary" onClick={checkStatus} style={{ height: '50px' }}>
                            <RefreshCw size={18} />
                            Refresh
                        </button>
                    )}
                </div>
            </div>

            {!sagaStatus && (
                <div className="glass-panel card">
                    <div className="empty-state" style={{ minHeight: '300px' }}>
                        <Workflow size={64} className="empty-state-icon" />
                        <p className="empty-state-text">Start a saga to view orchestration progress</p>
                    </div>
                </div>
            )}

            {sagaStatus && (
                <div className="glass-panel card animate-fade-in">
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '2.5rem',
                        paddingBottom: '1.5rem',
                        borderBottom: '1px solid var(--border-color)'
                    }}>
                        <div>
                            <div className="section-header" style={{ marginBottom: '0.5rem' }}>
                                <div className="section-icon">
                                    <GitMerge size={20} style={{ color: 'var(--accent-primary)' }} />
                                </div>
                                <h3 className="section-title" style={{ fontSize: '1.25rem' }}>Saga Status</h3>
                            </div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem', marginLeft: '3.25rem' }}>
                                ID: <span style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{sagaStatus.sagaId}</span>
                            </p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <span className={`badge ${sagaStatus.status === 'COMPLETED' ? 'badge-success' :
                                    sagaStatus.status === 'FAILED' ? 'badge-danger' :
                                        'badge-warning'
                                }`} style={{ fontSize: '1rem', padding: '0.625rem 1.25rem', marginBottom: '0.5rem' }}>
                                {sagaStatus.status}
                            </span>
                            {sagaStatus.finalDecision && (
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem', marginTop: '0.5rem' }}>
                                    Decision: <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{sagaStatus.finalDecision}</span>
                                </p>
                            )}
                        </div>
                    </div>

                    <div style={{ position: 'relative' }}>
                        <div style={{
                            position: 'absolute',
                            left: '19px',
                            top: '2rem',
                            bottom: '2rem',
                            width: '2px',
                            background: 'linear-gradient(to bottom, var(--accent-primary), var(--accent-secondary), var(--border-color))',
                            opacity: 0.3,
                            borderRadius: '1px'
                        }} />

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {(sagaStatus.steps || sagaStatus.stepProgress || []).map((step, index) => (
                                <div
                                    key={index}
                                    className="animate-fade-in"
                                    style={{
                                        display: 'flex',
                                        gap: '1.5rem',
                                        position: 'relative',
                                        zIndex: 1,
                                        animationDelay: `${index * 0.1}s`
                                    }}
                                >
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        background: getStepColor(step.status).bg,
                                        border: `2px solid ${getStepColor(step.status).border}`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                        boxShadow: step.status === 'COMPLETED' ? '0 0 20px rgba(0, 230, 118, 0.2)' :
                                            step.status === 'PENDING' ? '0 0 20px rgba(255, 171, 0, 0.2)' : 'none'
                                    }}>
                                        {getStepIcon(step.status)}
                                    </div>

                                    <div style={{
                                        flex: 1,
                                        background: 'rgba(255, 255, 255, 0.02)',
                                        padding: '1.25rem 1.5rem',
                                        borderRadius: 'var(--radius-lg)',
                                        border: '1px solid var(--border-color)'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', alignItems: 'center' }}>
                                            <h4 style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--text-primary)' }}>{step.stepName}</h4>
                                            <span className={`badge ${step.status === 'COMPLETED' ? 'badge-success' :
                                                    step.status === 'PENDING' ? 'badge-warning' :
                                                        'badge-secondary'
                                                }`}>
                                                {step.status}
                                            </span>
                                        </div>
                                        {step.result && (
                                            <div style={{
                                                fontSize: '0.8125rem',
                                                background: 'rgba(0, 0, 0, 0.3)',
                                                padding: '1rem',
                                                borderRadius: 'var(--radius-md)',
                                                overflow: 'auto',
                                                border: '1px solid var(--border-color)'
                                            }}>
                                                <pre style={{ margin: 0, fontFamily: 'monospace', color: 'var(--text-secondary)' }}>
                                                    {JSON.stringify(step.result, null, 2)}
                                                </pre>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Orchestration;
