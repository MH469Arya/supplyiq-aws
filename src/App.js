import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Suppliers from './components/Suppliers';
import SignalBreakdown from './components/SignalBreakdown';
import SendEvent from './components/SendEvent';

const PAGES = {
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Supplier performance at a glance',
    component: Dashboard,
  },
  suppliers: {
    title: 'Suppliers',
    subtitle: 'Manage and review all supplier records',
    component: Suppliers,
  },
  'signal-breakdown': {
    title: 'Signal Breakdown',
    subtitle: 'Detailed signal analysis per supplier',
    component: SignalBreakdown,
  },
  'send-event': {
    title: 'Send Event',
    subtitle: 'Dispatch supplier events to the pipeline',
    component: SendEvent,
  },
};

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const page = PAGES[activePage];
  const PageComponent = page.component;

  return (
    <div className="app-shell">
      <Sidebar active={activePage} onNav={setActivePage} />
      <div className="main-content">
        <div className="topbar">
          <div className="topbar-left">
            <h1>{page.title}</h1>
            <p>{page.subtitle}</p>
          </div>
          <div className="live-badge">
            <span className="pulse-dot" />
            LIVE
          </div>
        </div>
        <PageComponent />
      </div>
    </div>
  );
}
