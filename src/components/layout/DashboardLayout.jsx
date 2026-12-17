import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity, Bell, ChevronDown, ChevronLeft, ChevronRight, Cloud, Cpu, Droplets,
  FileText, FlaskConical, Leaf, LayoutDashboard, LogOut, MapPin, Package,
  Search, Settings, ShoppingBag, ShoppingCart, Sprout, Truck, User, Users
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ROLE_NAV = {
  farmer: [
    ['home', LayoutDashboard, 'Dashboard'], ['profile', User, 'Profile'], ['my-crops', Leaf, 'My Crops'],
    ['add-crop', Sprout, 'Add Crop'], ['crop-health', Activity, 'Crop Health'], ['ai-disease', Cpu, 'AI Disease'],
    ['soil-testing', FlaskConical, 'Soil'], ['irrigation', Droplets, 'Irrigation'], ['weather', Cloud, 'Weather'],
    ['marketplace', ShoppingBag, 'Marketplace'], ['my-orders', Package, 'Orders'], ['schemes', FileText, 'Schemes'],
  ],
  business: [
    ['home', LayoutDashboard, 'Dashboard'], ['profile', User, 'Profile'], ['search-crops', Search, 'Search Crops'],
    ['view-farmers', Users, 'Farmers'], ['market-prices', Activity, 'Market'], ['requirements', FileText, 'Requirements'],
    ['orders', ShoppingCart, 'Orders'], ['track-orders', Truck, 'Tracking'], ['payments', Package, 'Payments'],
  ],
  restaurant: [
    ['home', LayoutDashboard, 'Dashboard'], ['profile', User, 'Profile'], ['add-requirements', ShoppingCart, 'Requirements'],
    ['search-produce', Search, 'Find Produce'], ['farmer-products', Leaf, 'Farmers'], ['orders', Package, 'Orders'],
    ['track-orders', Truck, 'Tracking'], ['history', FileText, 'History'], ['messages', Bell, 'Messages'],
  ],
  transport: [['home', LayoutDashboard, 'Dashboard'], ['deliveries', Truck, 'Deliveries'], ['routes', MapPin, 'Routes'], ['earnings', Activity, 'Earnings']],
  admin: [['home', LayoutDashboard, 'Dashboard'], ['users', Users, 'Users'], ['crops', Leaf, 'Crops'], ['marketplace', ShoppingBag, 'Marketplace'], ['orders', Package, 'Orders'], ['complaints', Bell, 'Complaints'], ['reports', FileText, 'Reports'], ['settings', Settings, 'Settings']],
  processing: [['home', LayoutDashboard, 'Dashboard'], ['orders', Package, 'Orders'], ['requirements', ShoppingBag, 'Requirements']],
  customer: [['home', LayoutDashboard, 'Dashboard'], ['products', ShoppingCart, 'Products'], ['orders', Package, 'Orders']],
  village: [['home', LayoutDashboard, 'Dashboard'], ['farmers', Users, 'Farmers'], ['requests', FileText, 'Requests'], ['reports', Activity, 'Reports']],
  district: [['home', LayoutDashboard, 'Dashboard'], ['farmers', Users, 'Farmers'], ['crop-stats', Leaf, 'Crop Stats'], ['reports', FileText, 'Reports']],
  state: [['home', LayoutDashboard, 'Dashboard'], ['districts', MapPin, 'Districts'], ['production', Activity, 'Production'], ['reports', FileText, 'Reports']],
};

const ROLE_META = {
  farmer: ['Farmer', '#0B6B3A'], business: ['Business', '#2563A9'], restaurant: ['Restaurant', '#BD5B3B'],
  transport: ['Transport', '#147A9C'], admin: ['Admin', '#4C4FB5'], processing: ['Processing', '#7A4AA6'],
  customer: ['Customer', '#B84E78'], village: ['Village Support', '#9A6817'], district: ['District Office', '#A34335'], state: ['State Office', '#67459A'],
};

export default function DashboardLayout({ children, role }) {
  const { user, profile, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [toast, setToast] = useState('');
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);
  useEffect(() => {
    const handleButtonClick = (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      const text = button.textContent?.replace(/\s+/g, ' ').trim();
      if (!text || text === 'Logout' || text === 'Profile') return;
      setToast(`${text} — demo action completed`);
    };
    document.addEventListener('click', handleButtonClick);
    return () => document.removeEventListener('click', handleButtonClick);
  }, []);
  const navItems = ROLE_NAV[role] || ROLE_NAV.farmer;
  const [metaLabel, metaColor] = ROLE_META[role] || ROLE_META.farmer;
  const displayName = profile?.name || user?.displayName || 'User';
  const currentItem = navItems.find(([section]) => section === activeSection) || navItems[0];

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-shell">
      <div className="dashboard-layout">
        <aside className={`dashboard-sidebar ${collapsed ? 'collapsed' : ''}`} aria-label="Dashboard navigation">
          <div className="dashboard-sidebar-head">
            <div className="sidebar-brand">
              <span className="topbar-avatar" style={{ background: metaColor }}><Leaf size={20} /></span>
              <span className="sidebar-label">KRISHAMITRA</span>
            </div>
            <button className="topbar-icon" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setCollapsed((value) => !value)}>
              {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </button>
          </div>
          <div className="sidebar-profile">
            <span className="topbar-avatar" style={{ background: metaColor }}>{displayName[0]?.toUpperCase()}</span>
            <div className="sidebar-profile-copy"><strong>{displayName}</strong><span>{metaLabel}</span></div>
          </div>
          <nav className="sidebar-nav">
            <div>
              <div className="sidebar-section-label">Navigation</div>
              {navItems.map(([section, Icon, label]) => (
                <button key={section} className={`sidebar-link ${activeSection === section ? 'active' : ''}`} onClick={() => setActiveSection(section)} aria-current={activeSection === section ? 'page' : undefined}>
                  <Icon /><span className="sidebar-label">{label}</span>
                </button>
              ))}
            </div>
          </nav>
          <div className="sidebar-footer">
            <button className="sidebar-link" onClick={handleLogout} style={{ color: '#b33b32' }}><LogOut /><span className="sidebar-label">Logout</span></button>
          </div>
        </aside>

        <div className="dashboard-main">
          <header className="dashboard-topbar">
            <div className="dashboard-breadcrumb"><span>{metaLabel}</span><span>/</span><strong>{currentItem[2]}</strong></div>
            <div className="topbar-spacer" />
            <button className="topbar-icon" aria-label="Notifications" onClick={() => setActiveSection('notifications')}>
              <Bell size={20} /><span className="topbar-badge" />
            </button>
            <div style={{ position: 'relative' }}>
              <button className="topbar-profile" aria-label="Open profile menu" aria-expanded={profileOpen} onClick={() => setProfileOpen((value) => !value)}>
                <span className="topbar-avatar" style={{ background: metaColor }}>{displayName[0]?.toUpperCase()}</span>
                <span className="topbar-profile-copy"><strong>{displayName}</strong><span>{metaLabel}</span></span>
                <ChevronDown size={16} />
              </button>
              {profileOpen && (
                <div style={{ position: 'absolute', right: 0, top: '52px', width: '180px', padding: '8px', borderRadius: '16px', border: '1px solid var(--border)', background: '#fff', boxShadow: 'var(--shadow-md)' }}>
                  <button className="sidebar-link" onClick={() => setActiveSection('profile')}><User /><span>Profile</span></button>
                  <button className="sidebar-link" onClick={handleLogout} style={{ color: '#b33b32' }}><LogOut /><span>Logout</span></button>
                </div>
              )}
            </div>
          </header>
          <main className="dashboard-content">{React.cloneElement(children, { activeSection, setActiveSection })}</main>
          {toast && (
            <div className="dashboard-action-toast" role="status" aria-live="polite">
              <span className="dashboard-action-toast-dot" />
              {toast}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
