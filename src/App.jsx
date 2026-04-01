import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Jobs from './pages/Jobs';
import Candidates from './pages/Candidates';
import Approvals from './pages/Approvals';
import Interviews from './pages/Interviews';
import Requisitions from './pages/Requisitions';
import Settings from './pages/Settings';

export default function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');

  const renderContent = () => {
    switch(activeTab) {
      case 'Dashboard': return <Dashboard setActiveTab={setActiveTab} />;
      case 'Jobs': return <Jobs />;
      case 'Candidates': return <Candidates />;
      case 'Approvals': return <Approvals />;
      case 'Interviews': return <Interviews />;
      case 'Requisitions': return <Requisitions />;
      case 'Settings': return <Settings />;
      default: return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#f8fafc] font-sans overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar activeTab={activeTab} />
        <main className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
