import React from 'react';
import { Activity, ShieldCheck, Users, AlertTriangle, TrendingUp, ArrowUpRight, Zap, Clock } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, trend, trendValue }) => (
    <div className="card animate-fade-in">
        <div className="flex-between mb-4">
            <p className="label">{title}</p>
            <Icon size={16} className="text-muted" />
        </div>
        <div className="flex-between items-end">
            <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>{value}</h3>
            {trend && (
                <div className={`badge ${trend === 'up' ? 'badge-success' : 'badge-danger'}`} style={{ gap: '0.25rem' }}>
                    <TrendingUp size={12} />
                    <span>{trendValue}</span>
                </div>
            )}
        </div>
    </div>
);

const ActivityItem = ({ title, subtitle, status, index }) => (
    <div
        className="data-row animate-fade-in"
        style={{ animationDelay: `${index * 0.05}s` }}
    >
        <div>
            <p style={{ fontWeight: 500, color: 'var(--text-primary)', marginBottom: '0.125rem' }}>{title}</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{subtitle}</p>
        </div>
        <span className={`badge badge-${status.toLowerCase() === 'completed' ? 'success' : status.toLowerCase() === 'pending' ? 'warning' : 'info'}`}>
            {status}
        </span>
    </div>
);

const ServiceStatus = ({ name, status, index }) => {
    const statusColor = status === 'Operational' ? 'success' : status === 'Warning' ? 'warning' : 'danger';

    return (
        <div
            className="data-row animate-fade-in"
            style={{ animationDelay: `${index * 0.05}s` }}
        >
            <div className="items-center gap-2">
                <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: `var(--${statusColor})`
                }} />
                <span style={{ color: 'var(--text-primary)', fontSize: '0.875rem' }}>{name}</span>
            </div>
            <span className={`badge badge-${statusColor}`}>{status}</span>
        </div>
    );
};

const Dashboard = () => {
    const stats = [
        { title: 'Total Transactions', value: '1,234', icon: Activity, trend: 'up', trendValue: '+12.5%' },
        { title: 'Risk Assessments', value: '856', icon: ShieldCheck, trend: 'up', trendValue: '+5.2%' },
        { title: 'Active Users', value: '12.5k', icon: Users, trend: 'up', trendValue: '+2.1%' },
        { title: 'Fraud Alerts', value: '23', icon: AlertTriangle, trend: 'down', trendValue: '-2%' }
    ];

    const activities = [
        { title: 'Transaction Processed', subtitle: '2 minutes ago • ID: #TRX-8819', status: 'Completed' },
        { title: 'Risk Assessment Complete', subtitle: '5 minutes ago • ID: #RSK-4421', status: 'Completed' },
        { title: 'Fraud Check Initiated', subtitle: '8 minutes ago • ID: #FRD-7732', status: 'Pending' }
    ];

    const services = [
        { name: 'Ingestion Service', status: 'Operational' },
        { name: 'Risk Engine', status: 'Operational' },
        { name: 'Fraud Detection', status: 'Warning' },
        { name: 'Notification Service', status: 'Operational' }
    ];

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">System Overview</h1>
                <p className="page-subtitle">Real-time monitoring of your financial risk assessment platform</p>
            </div>

            <div className="grid-cols-4 mb-4">
                {stats.map((stat, index) => (
                    <StatCard key={index} {...stat} />
                ))}
            </div>

            <div className="grid-cols-2">
                <div className="card">
                    <div className="flex-between mb-4">
                        <div className="items-center gap-2">
                            <Zap size={18} className="text-muted" />
                            <h3 className="section-title">Recent Activity</h3>
                        </div>
                        <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>
                            View All
                        </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {activities.map((activity, index) => (
                            <ActivityItem
                                key={index}
                                {...activity}
                                index={index}
                            />
                        ))}
                    </div>
                </div>

                <div className="card">
                    <div className="flex-between mb-4">
                        <div className="items-center gap-2">
                            <Clock size={18} className="text-muted" />
                            <h3 className="section-title">System Status</h3>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {services.map((service, index) => (
                            <ServiceStatus key={index} {...service} index={index} />
                        ))}
                    </div>

                    <div className="mt-4 p-3 rounded bg-hover border border-subtle items-center gap-2 flex">
                        <div style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            background: 'var(--success)'
                        }} />
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            All core services running normally
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
