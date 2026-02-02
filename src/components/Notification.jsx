import React, { useState } from 'react';
import { Bell, Send, MessageSquare, Mail, Smartphone, CheckCircle, AlertCircle, Loader2, Megaphone, Radio } from 'lucide-react';

const Notification = () => {
    const [formData, setFormData] = useState({
        customerId: 'C123456',
        eventType: 'FRAUD_ALERT_RAISED',
        priority: 'HIGH',
        subject: 'Suspicious Activity Detected',
        message: 'We detected a suspicious transaction on your account.',
        channels: {
            EMAIL: true,
            SMS: false,
            PUSH: true
        }
    });

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSend = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);

        const activeChannels = Object.keys(formData.channels).filter(k => formData.channels[k]);

        try {
            const res = await fetch('/api/notification/api/v1/notifications/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    customerId: formData.customerId,
                    eventType: formData.eventType,
                    priority: formData.priority,
                    channels: activeChannels,
                    content: {
                        subject: formData.subject,
                        message: formData.message,
                        actionUrl: 'https://app.com/verify'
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

    const toggleChannel = (channel) => {
        setFormData(prev => ({
            ...prev,
            channels: { ...prev.channels, [channel]: !prev.channels[channel] }
        }));
    };

    const getChannelIcon = (channel) => {
        switch (channel) {
            case 'EMAIL': return Mail;
            case 'SMS': return MessageSquare;
            case 'PUSH': return Smartphone;
            default: return Bell;
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Notifications</h1>
                <p className="page-subtitle">Send and track multi-channel notifications</p>
            </div>

            <div className="grid-cols-2" style={{ alignItems: 'start' }}>
                <div className="glass-panel card">
                    <div className="section-header">
                        <div className="section-icon" style={{ background: 'linear-gradient(135deg, rgba(64, 196, 255, 0.15), rgba(64, 196, 255, 0.05))' }}>
                            <Megaphone size={20} style={{ color: 'var(--info)' }} />
                        </div>
                        <h3 className="section-title">Send Notification</h3>
                    </div>

                    <form onSubmit={handleSend}>
                        <div className="grid-cols-2" style={{ gap: '1rem' }}>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Customer ID</label>
                                <input type="text" className="input" value={formData.customerId} onChange={e => setFormData({ ...formData, customerId: e.target.value })} />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="label">Priority</label>
                                <select className="select" value={formData.priority} onChange={e => setFormData({ ...formData, priority: e.target.value })}>
                                    <option value="CRITICAL">Critical</option>
                                    <option value="HIGH">High</option>
                                    <option value="MEDIUM">Medium</option>
                                    <option value="LOW">Low</option>
                                </select>
                            </div>
                        </div>

                        <div className="input-group" style={{ marginTop: '1.5rem' }}>
                            <label className="label">Event Type</label>
                            <select className="select" value={formData.eventType} onChange={e => setFormData({ ...formData, eventType: e.target.value })}>
                                <option value="FRAUD_ALERT_RAISED">Fraud Alert Raised</option>
                                <option value="TRANSACTION_APPROVED">Transaction Approved</option>
                                <option value="KYC_VERIFICATION_REQUIRED">KYC Required</option>
                            </select>
                        </div>

                        <div className="input-group">
                            <label className="label">Channels</label>
                            <div style={{ display: 'flex', gap: '0.75rem' }}>
                                {['EMAIL', 'SMS', 'PUSH'].map(channel => {
                                    const Icon = getChannelIcon(channel);
                                    const isActive = formData.channels[channel];
                                    return (
                                        <button
                                            key={channel}
                                            type="button"
                                            onClick={() => toggleChannel(channel)}
                                            style={{
                                                flex: 1,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '0.5rem',
                                                padding: '0.875rem',
                                                borderRadius: 'var(--radius-md)',
                                                fontWeight: 500,
                                                fontSize: '0.875rem',
                                                transition: 'all 0.3s ease',
                                                cursor: 'pointer',
                                                background: isActive ? 'var(--gradient-accent)' : 'rgba(255, 255, 255, 0.03)',
                                                border: isActive ? 'none' : '1px solid var(--border-color)',
                                                color: isActive ? 'var(--bg-primary)' : 'var(--text-secondary)',
                                                boxShadow: isActive ? '0 4px 16px var(--accent-glow)' : 'none'
                                            }}
                                        >
                                            <Icon size={18} />
                                            {channel === 'EMAIL' ? 'Email' : channel === 'SMS' ? 'SMS' : 'Push'}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="label">Subject</label>
                            <input type="text" className="input" value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })} />
                        </div>
                        <div className="input-group">
                            <label className="label">Message</label>
                            <textarea
                                className="input"
                                rows="3"
                                value={formData.message}
                                onChange={e => setFormData({ ...formData, message: e.target.value })}
                                style={{ resize: 'vertical' }}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                <>
                                    <Send size={18} />
                                    Send Notification
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className="glass-panel card">
                    <div className="section-header">
                        <div className="section-icon" style={{ background: 'linear-gradient(135deg, rgba(255, 171, 0, 0.15), rgba(255, 171, 0, 0.05))' }}>
                            <Radio size={20} style={{ color: 'var(--warning)' }} />
                        </div>
                        <h3 className="section-title">Delivery Status</h3>
                    </div>

                    {!result && (
                        <div className="empty-state">
                            <Bell size={64} className="empty-state-icon" />
                            <p className="empty-state-text">Send a notification to see status</p>
                        </div>
                    )}

                    {result && (
                        <div className="animate-fade-in">
                            <div className="result-card" style={{ marginBottom: '2rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Notification ID</span>
                                    <span style={{ fontFamily: 'monospace', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{result.notificationId}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Overall Status</span>
                                    <span className="badge badge-info" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>{result.status}</span>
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
                                <Radio size={14} />
                                Channel Status
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                                {result.channels && Object.entries(result.channels).map(([channel, details], index) => {
                                    const Icon = getChannelIcon(channel);
                                    const isSuccess = details.status === 'SENT' || details.status === 'DELIVERED';
                                    return (
                                        <div
                                            key={channel}
                                            className="data-row animate-fade-in"
                                            style={{ animationDelay: `${index * 0.05}s` }}
                                        >
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                                                <div style={{
                                                    width: '36px',
                                                    height: '36px',
                                                    borderRadius: 'var(--radius-sm)',
                                                    background: 'rgba(255, 255, 255, 0.04)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    border: '1px solid var(--border-color)'
                                                }}>
                                                    <Icon size={16} style={{ color: 'var(--text-secondary)' }} />
                                                </div>
                                                <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{channel}</span>
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                                                {isSuccess ? (
                                                    <CheckCircle size={16} style={{ color: 'var(--success)' }} />
                                                ) : (
                                                    <AlertCircle size={16} style={{ color: 'var(--warning)' }} />
                                                )}
                                                <span className={`badge ${isSuccess ? 'badge-success' : 'badge-secondary'}`}>
                                                    {details.status}
                                                </span>
                                            </div>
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

export default Notification;
