import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Apple, ClipboardList, CalendarDays, Leaf, CreditCard, Lock } from 'lucide-react';

const links = [
  { to: '/subscription', label: 'Plans & pricing', icon: CreditCard, public: true },
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/diary', label: 'Food diary', icon: ClipboardList },
  { to: '/foods', label: 'Food library', icon: Apple },
  { to: '/plans', label: 'Meal plans', icon: CalendarDays }
];

export default function Sidebar({ isSubscribed }) {
  return <aside className="sidebar">
    <div className="brand"><span className="brand-mark"><Leaf size={21} /></span><span>NutriTrack<small>DIET MANAGEMENT</small></span></div>
    <p className="nav-caption">WORKSPACE</p>
    <nav>{links.map(({ to, label, icon: Icon, public: isPublic }) => (
      <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
        <Icon size={18} />{label}{!isPublic && !isSubscribed && <Lock className="nav-lock" size={13}/>}
      </NavLink>
    ))}</nav>
    <div className="sidebar-note"><span>🌱</span><strong>{isSubscribed ? 'Membership active' : 'Workspace locked'}</strong><p>{isSubscribed ? 'Your diet-management tools are unlocked.' : 'Choose a paid plan to unlock all diet tools.'}</p></div>
    <div className="sidebar-footer">NutriTrack · Subscription demo</div>
  </aside>;
}
