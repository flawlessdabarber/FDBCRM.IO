import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CRMView } from './components/CRMView';
import { HomeView } from './components/HomeView';
import { DashboardView } from './components/DashboardView';
import { ClientDBView } from './components/ClientDBView';
import { LoginView } from './components/LoginView';
import { FDBISOView } from './components/FDBISOView';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black">
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/crm" element={
            <div className="p-8 max-w-[1600px] mx-auto">
              <CRMView />
            </div>
          } />
          <Route path="/fdbos" element={<DashboardView />} />
          <Route path="/clientdb" element={<ClientDBView />} />
          <Route path="/fdbiso" element={<FDBISOView />} />
          
          {/* Login Routes */}
          <Route path="/login/crm" element={<LoginView title="FDB Customer Relationship Mgt" redirectPath="/crm" />} />
          <Route path="/login/fdbos" element={<LoginView title="FDB Operating System" redirectPath="/fdbos" />} />
          <Route path="/login/clientdb" element={<LoginView title="Client Dashboard" redirectPath="/clientdb" />} />
          <Route path="/login/fdbiso" element={<LoginView title="FDB Independent Sales Operator" redirectPath="/fdbiso" />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
