import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { Dashboard } from '../pages/Dashboard';
import { OPMS } from '../pages/OPMS';
import { IPMS } from '../pages/IPMS';
import { Compliance } from '../pages/Compliance';
import { Reports } from '../pages/Reports';
import { Performance } from '../pages/Performance';
import { Analytics } from '../pages/Analytics';
import { Notifications } from '../pages/Notifications';
import { Settings } from '../pages/Settings';
import { Login } from '../pages/Login';
import { KPIDetail } from '../pages/KPIDetail';
import { SDBIPDetail } from '../pages/SDBIPDetail';
import { SelfEvaluation } from '../pages/SelfEvaluation';
import { ManagerEvaluation } from '../pages/ManagerEvaluation';
import { ModerationPanel } from '../pages/ModerationPanel';
import { PDPManagement } from '../pages/PDPManagement';
import { UserManagement } from '../pages/UserManagement';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/*"
        element={
          <MainLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/opms" element={<OPMS />} />
              <Route path="/ipms" element={<IPMS />} />
              <Route path="/compliance" element={<Compliance />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/performance" element={<Performance />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/kpi-detail" element={<KPIDetail />} />
              <Route path="/sdbip-detail" element={<SDBIPDetail />} />
              <Route path="/self-evaluation" element={<SelfEvaluation />} />
              <Route path="/manager-evaluation" element={<ManagerEvaluation />} />
              <Route path="/moderation" element={<ModerationPanel />} />
              <Route path="/pdp" element={<PDPManagement />} />
              <Route path="/users" element={<UserManagement />} />
            </Routes>
          </MainLayout>
        }
      />
    </Routes>
  );
};
