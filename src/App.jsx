import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './layouts/AppLayout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import FieldVisits from './pages/FieldVisits.jsx';
import OpportunityMap from './pages/OpportunityMap.jsx';
import Analytics from './pages/Analytics.jsx';
import BranchComparison from './pages/BranchComparison.jsx';
import Reports from './pages/Reports.jsx';
import Admin from './pages/Admin.jsx';
import Settings from './pages/Settings.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/field-visits" element={<FieldVisits />} />
        <Route path="/opportunity-map" element={<OpportunityMap />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/branch-comparison" element={<BranchComparison />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
