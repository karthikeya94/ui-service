import React, { useState, useEffect } from 'react';
import { ShieldAlert, Search, Loader2, Fingerprint, TrendingUp, AlertOctagon, Zap } from 'lucide-react';

const Fraud = () => {
    const [patterns, setPatterns] = useState([]);
    const [loadingPatterns, setLoadingPatterns] = useState(false);

    const [analyzeData, setAnalyzeData] = useState({
        transactionId: 'T' + Math.floor(Math.random() * 1000000),
        customerId: 'C123456',
        amount: 5000.00,
        merchant: 'Amazon',
        merchantCategory: 'Electronics',
        country: 'IN',
        city: 'Bangalore',
        ip: '203.0.113.45'
    });

    const [analysisResult, setAnalysisResult] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);

    useEffect(() => {
        fetchPatterns();
    }, []);

    const fetchPatterns = async () => {
        setLoadingPatterns(true);
        try {
            const res = await fetch('/api/fraud/api/v1/fraud/patterns');
            if (res.ok) {
                const data = await res.json();
                setPatterns(data.patterns || []);
            }
        } catch (error) {
            console.error("Failed to fetch patterns", error);
        } finally {
            setLoadingPatterns(false);
        }
    };

    const handleAnalyze = async (e) => {
        e.preventDefault();
        setAnalyzing(true);
        setAnalysisResult(null);
        try {
            const res = await fetch('/api/fraud/api/v1/fraud/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    transactionId: analyzeData.transactionId,
                    customerId: analyzeData.customerId,
                    amount: parseFloat(analyzeData.amount),
                    merchant: analyzeData.merchant,
                    merchantCategory: analyzeData.merchantCategory,
                    timestamp: new Date().toISOString(),
                    location: {
                        country: analyzeData.country,
                        city: analyzeData.city,
                        ip: analyzeData.ip
                    },
                    device: {
                        deviceId: 'DEV-' + Math.floor(Math.random() * 1000),
                        type: 'MOBILE',
                        isNewDevice: false
                    }
                })
            });
            const data = await res.json();
            setAnalysisResult(data);
        } catch (error) {
            console.error(error);
        } finally {
            setAnalyzing(false);
        }
    };

    const getConfidenceColor = (confidence) => {
        if (confidence > 70) return { color: 'var(--danger)', bg: 'rgba(255, 82, 82, 0.1)', border: 'rgba(255, 82, 82, 0.2)' };
        if (confidence > 40) return { color: 'var(--warning)', bg: 'rgba(255, 171, 0, 0.1)', border: 'rgba(255, 171, 0, 0.2)' };
        return { color: 'var(--success)', bg: 'rgba(0, 230, 118, 0.1)', border: 'rgba(0, 230, 118, 0.2)' };
    };

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Fraud Detection</h1>
                <p className="page-subtitle">Monitor fraud patterns and analyze transactions</p>
            </div>

            <div className="grid-cols-2" style={{ alignItems: 'start' }}>
                <div className="glass-panel card">
                    <div className="section-header">
                        <div className="section-icon" style={{ background: 'linear-gradient(135deg, rgba(255, 82, 82, 0.15), rgba(255, 82, 82, 0.05))' }}>
                            <Search size={20} style={{ color: 'var(--danger)' }} />
                        </div>
                        <h3 className="section-title">Analyze Transaction</h3>
                    </div>

                    <form onSubmit={handleAnalyze}>
                        <div className="grid-cols-2" style={{ gap: '1rem' }}>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Transaction ID</label>
                                <input type="text" className="input" value={analyzeData.transactionId} onChange={e => setAnalyzeData({ ...analyzeData, transactionId: e.target.value })} />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Customer ID</label>
                                <input type="text" className="input" value={analyzeData.customerId} onChange={e => setAnalyzeData({ ...analyzeData, customerId: e.target.value })} />
                            </div>
                        </div>
                        <div className="grid-cols-2" style={{ gap: '1rem', marginTop: '1.5rem' }}>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Amount</label>
                                <input type="number" className="input" value={analyzeData.amount} onChange={e => setAnalyzeData({ ...analyzeData, amount: e.target.value })} />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Merchant</label>
                                <input type="text" className="input" value={analyzeData.merchant} onChange={e => setAnalyzeData({ ...analyzeData, merchant: e.target.value })} />
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '2rem' }} disabled={analyzing}>
                            {analyzing ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    Analyzing...
                                </>
                            ) : (
                                <>
                                    <Fingerprint size={18} />
                                    Run Fraud Analysis
                                </>
                            )}
                        </button>
                    </form>

                    {analysisResult && analysisResult.fraudAnalysis && (
                        <div className="animate-fade-in" style={{ marginTop: '2rem' }}>
                            <div style={{
                                height: '1px',
                                background: 'linear-gradient(90deg, transparent, var(--border-color), transparent)',
                                marginBottom: '2rem'
                            }} />

                            <div className="result-card" style={{ marginBottom: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                    <div>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.375rem' }}>Confidence Score</p>
                                        <div style={{
                                            fontSize: '2.5rem',
                                            fontWeight: 800,
                                            color: getConfidenceColor(analysisResult.fraudAnalysis.overallFraudConfidence).color,
                                            letterSpacing: '-0.03em'
                                        }}>
                                            {analysisResult.fraudAnalysis.overallFraudConfidence}%
                                        </div>
                                    </div>
                                    <span className={`badge ${analysisResult.fraudAnalysis.status === 'BLOCKED' ? 'badge-danger' : 'badge-success'}`} style={{ fontSize: '1rem', padding: '0.625rem 1.25rem' }}>
                                        {analysisResult.fraudAnalysis.status}
                                    </span>
                                </div>

                                <div style={{
                                    padding: '1rem',
                                    background: 'rgba(255, 255, 255, 0.02)',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--border-color)'
                                }}>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Recommended Action</p>
                                    <p style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--text-primary)' }}>{analysisResult.fraudAnalysis.recommendedAction}</p>
                                </div>
                            </div>

                            {analysisResult.fraudAnalysis.detectionTypes.length > 0 && (
                                <div>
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
                                        <AlertOctagon size={14} />
                                        Detections
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                        {analysisResult.fraudAnalysis.detectionTypes.map((d, i) => (
                                            <div
                                                key={i}
                                                className="animate-fade-in"
                                                style={{
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center',
                                                    padding: '1rem',
                                                    background: 'rgba(255, 82, 82, 0.06)',
                                                    borderRadius: 'var(--radius-md)',
                                                    border: '1px solid rgba(255, 82, 82, 0.15)',
                                                    animationDelay: `${i * 0.05}s`
                                                }}
                                            >
                                                <span style={{ color: 'var(--danger)', fontWeight: 500 }}>{d.type}</span>
                                                <span style={{
                                                    fontWeight: 700,
                                                    fontSize: '1.125rem',
                                                    color: getConfidenceColor(d.confidence).color
                                                }}>{d.confidence}%</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <div className="glass-panel card">
                    <div className="section-header">
                        <div className="section-icon" style={{ background: 'linear-gradient(135deg, rgba(255, 171, 0, 0.15), rgba(255, 171, 0, 0.05))' }}>
                            <TrendingUp size={20} style={{ color: 'var(--warning)' }} />
                        </div>
                        <h3 className="section-title">Detected Patterns</h3>
                    </div>

                    {loadingPatterns ? (
                        <div className="empty-state" style={{ minHeight: '200px' }}>
                            <div className="spinner"></div>
                            <p className="empty-state-text">Loading patterns...</p>
                        </div>
                    ) : patterns.length === 0 ? (
                        <div className="empty-state" style={{ minHeight: '300px' }}>
                            <ShieldAlert size={48} className="empty-state-icon" />
                            <p className="empty-state-text">No active fraud patterns detected.</p>
                            <button className="btn btn-secondary" onClick={fetchPatterns} style={{ marginTop: '1rem' }}>
                                <Zap size={16} />
                                Refresh
                            </button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {patterns.map((pattern, index) => (
                                <div
                                    key={pattern.patternId}
                                    className="card animate-fade-in"
                                    style={{
                                        background: 'rgba(255, 255, 255, 0.02)',
                                        border: '1px solid var(--border-color)',
                                        animationDelay: `${index * 0.05}s`
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', alignItems: 'center' }}>
                                        <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{pattern.name}</h3>
                                        <span className="badge badge-warning">{pattern.trend}</span>
                                    </div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.6' }}>{pattern.description}</p>
                                    <div style={{
                                        display: 'flex',
                                        gap: '2rem',
                                        fontSize: '0.8125rem',
                                        borderTop: '1px solid var(--border-color)',
                                        paddingTop: '0.875rem'
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <span style={{ color: 'var(--text-muted)' }}>Affected:</span>
                                            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{pattern.affectedCustomers}</span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <span style={{ color: 'var(--text-muted)' }}>Confidence:</span>
                                            <span style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>{pattern.avgConfidence}%</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Fraud;
