import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import './App.css';
import {
  Sparkles,
  Menu
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import Ingestion from './components/Ingestion';
import Risk from './components/Risk';
import Fraud from './components/Fraud';
import Compliance from './components/Compliance';
import Orchestration from './components/Orchestration';
import Notification from './components/Notification';

const navItems = [
  { path: '/', label: 'Dashboard' },
  { path: '/ingestion', label: 'Ingestion' },
  { path: '/risk', label: 'Risk Scoring' },
  { path: '/fraud', label: 'Fraud Detection' },
  { path: '/compliance', label: 'Compliance' },
  { path: '/orchestration', label: 'Orchestration' },
  { path: '/notification', label: 'Notifications' }
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Router>
      <div className={`app-layout ${isMenuOpen ? 'menu-open' : ''}`}>
        <nav className="sidebar">
          <div className="logo">
            <div className="logo-icon-wrapper">
              <Sparkles size={24} color="var(--accent-primary)" strokeWidth={2.5} />
            </div>
            <span className="logo-text">FinGuard</span>
          </div>

          <button
            className="btn-icon menu-toggle"
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <Menu size={20} />
          </button>

          <div className="nav-links">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                end={item.path === '/'}
                onClick={() => setIsMenuOpen(false)}
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>


        </nav>

        <main className="main-content">
          <div className="content-surface">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/ingestion" element={<Ingestion />} />
              <Route path="/risk" element={<Risk />} />
              <Route path="/fraud" element={<Fraud />} />
              <Route path="/compliance" element={<Compliance />} />
              <Route path="/orchestration" element={<Orchestration />} />
              <Route path="/notification" element={<Notification />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
