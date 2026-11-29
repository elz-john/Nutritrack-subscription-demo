import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Bell, CircleHelp } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Diary from './pages/Diary';
import Foods from './pages/Foods';
import Plans from './pages/Plans';
import Subscription from './pages/Subscription';

function readSubscription() {
  try {
    const sub = JSON.parse(localStorage.getItem('nutritrack_demo_subscription') || 'null');
    if (!sub || !sub.expiresAt || new Date(sub.expiresAt).getTime() <= Date.now()) {
      localStorage.removeItem('nutritrack_demo_subscription');
      return null;
    }
    return sub;
  } catch { return null; }
}

function LockedWorkspace({ children }) {
  const [subscription, setSubscription] = useState(readSubscription);
  const location = useLocation();
  useEffect(() => { setSubscription(readSubscription()); }, [location.pathname]);
  return subscription ? children : <Navigate to="/subscription" replace />;
}

export default function App() {
  const [subscription, setSubscription] = useState(readSubscription);
  const location = useLocation();
  useEffect(() => { setSubscription(readSubscription()); }, [location.pathname]);
  return <div className="app-shell"><Sidebar isSubscribed={!!subscription} /><main className="main-area"><header className="topbar"><div><span className="topbar-label">PERSONAL NUTRITION SPACE</span><strong>Welcome to NutriTrack</strong></div><div className="topbar-actions"><span className="topbar-date">{new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span><button className="icon-button" title="Help"><CircleHelp size={19} /></button><button className="avatar" title="Demo profile">N</button></div></header><div className="page-content"><Routes>
    <Route path="/subscription" element={<Subscription />} />
    <Route path="/" element={<LockedWorkspace><Dashboard /></LockedWorkspace>} />
    <Route path="/diary" element={<LockedWorkspace><Diary /></LockedWorkspace>} />
    <Route path="/foods" element={<LockedWorkspace><Foods /></LockedWorkspace>} />
    <Route path="/plans" element={<LockedWorkspace><Plans /></LockedWorkspace>} />
    <Route path="*" element={<Navigate to={subscription ? '/' : '/subscription'} replace />} />
  </Routes></div><footer className="app-footer">NutriTrack · Subscription demo</footer></main></div>;
}
