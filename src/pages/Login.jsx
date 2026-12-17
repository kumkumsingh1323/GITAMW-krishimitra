import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { ROLE_DASHBOARD } from '../router/ProtectedRoute';
import { useAuth } from '../context/AuthContext';
import {
  AlertCircle, ArrowRight, Eye, EyeOff, Lock, Mail,
  Sprout, Store, UtensilsCrossed, ShieldCheck, TrendingUp, Handshake, BrainCircuit,
  Languages
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Button, IconBadge } from '../components/ui';
import { publicAssetUrl } from '../utils/publicAssets';

export default function Login() {
  const navigate = useNavigate();
  const [showPwd, setShowPwd] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [language, setLanguage] = useState('EN');
  const reducedMotion = useReducedMotion();
  const { loginAsDemo } = useAuth();

  const headlines = {
    farmer: 'Grow with confidence.',
    business: 'Source with trust.',
    restaurant: 'Fresh from the farm.',
    admin: 'Keep the market fair.',
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, form.email, form.password);
      const snap = await getDoc(doc(db, 'users', cred.user.uid));
      const role = snap.exists() ? snap.data().role : 'farmer';
      navigate(ROLE_DASHBOARD[role] || '/farmer/dashboard');
    } catch {
      setError('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const demoLogin = (role) => {
    setSelectedRole(role);
    window.setTimeout(() => {
      loginAsDemo(role);
      navigate(ROLE_DASHBOARD[role] || '/farmer/dashboard');
    }, reducedMotion ? 0 : 180);
  };

  const roleOptions = [
    { role: 'farmer', label: 'Farmer', desc: 'Sell crops', icon: Sprout },
    { role: 'business', label: 'Business', desc: 'Source produce', icon: Store },
    { role: 'restaurant', label: 'Restaurant', desc: 'Buy fresh', icon: UtensilsCrossed },
    { role: 'admin', label: 'Admin', desc: 'Manage site', icon: ShieldCheck },
  ];

  return (
    <main className="login-page">
      <section
        className="login-photo"
        aria-label="Golden hour farm scene"
      >
        <img className="login-photo-image" src={publicAssetUrl('farmer-hero.jpg')} alt="Farmer harvesting crops in a golden-hour field" />
        <div className="login-photo-overlay" />
        <div className="login-grain" />
        <div className="login-photo-content">
          <div className="login-photo-top">
            <Link to="/" className="login-brand">
              <span>KRISHAMITRA</span>
            </Link>
            <button className="login-language" type="button" onClick={() => setLanguage(language === 'EN' ? 'తెలుగు' : language === 'తెలుగు' ? 'हिंदी' : 'EN')} aria-label="Change language">
              <Languages size={18} />
              <span>{language}</span>
            </button>
          </div>

          <motion.div
            className="login-welcome"
            key={selectedRole || 'farmer'}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <h1>{headlines[selectedRole] || 'Grow with confidence.'}</h1>
            <p>Access mandi prices, trusted buyers and practical AI guidance in one place.</p>
          </motion.div>

          <div className="login-floating-area">
            <motion.div className="login-glass-card login-glass-price">
              <IconBadge icon={TrendingUp} tone="saffron" size="lg" />
              <span><small>Live mandi price</small><strong>Tomato ₹27/kg</strong><em>+₹5</em></span>
            </motion.div>
            <motion.div className="login-glass-card login-glass-buyer">
              <IconBadge icon={Handshake} tone="green" size="lg" />
              <span><small>Verified buyer</small><strong>Sri Lakshmi Traders</strong><em>38 km <ShieldCheck size={14} /></em></span>
            </motion.div>
            <motion.div className="login-glass-card login-glass-ai">
              <IconBadge icon={BrainCircuit} tone="blue" size="lg" />
              <span><small>AI advice</small><strong>Sell now</strong><em>Telugu · हिंदी · English</em></span>
            </motion.div>
          </div>

          <div className="mandi-ticker" aria-label="Live mandi prices">
            <span className="mandi-live">Live</span>
            <div className="mandi-track">
              <span>Tomato ₹27/kg</span><span>Onion ₹18/kg</span><span>Chilli ₹92/kg</span><span>Wheat ₹24/kg</span>
            </div>
          </div>
        </div>
      </section>

      <section className="login-form-side">
        <motion.div
          className="login-card"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="login-heading">
            <h2>Welcome back</h2>
            <p>Enter your credentials to open your dashboard.</p>
          </div>
          {error && <div className="login-error" role="alert"><AlertCircle size={18} /> {error}</div>}
          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <div className="login-input-wrap">
              <Mail size={19} />
              <input id="email" type="email" placeholder="you@example.com" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
            </div>
            <label htmlFor="password">Password</label>
            <div className="login-input-wrap">
              <Lock size={19} />
              <input id="password" type={showPwd ? 'text' : 'password'} placeholder="Enter password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
              <button type="button" aria-label={showPwd ? 'Hide password' : 'Show password'} onClick={() => setShowPwd((value) => !value)}>
                {showPwd ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
            <Button type="submit" size="lg" className="login-submit" disabled={loading}>
              {loading ? 'Signing in...' : <>Sign in <ArrowRight size={20} /></>}
            </Button>
          </form>

          <div className="demo-divider"><span>Quick demo access</span></div>
          <div className="demo-role-grid">
            {roleOptions.map(({ role, label, desc, icon: Icon }) => (
              <button
                key={role}
                type="button"
                onClick={() => demoLogin(role)}
                className={`demo-role-card demo-role-${role} ${selectedRole === role ? 'selected' : ''}`}
                aria-pressed={selectedRole === role}
              >
                <span className="demo-role-icon"><Icon size={22} strokeWidth={2} /></span>
                <span><strong>{label}</strong><small>{desc}</small></span>
              </button>
            ))}
          </div>
          <p className="login-register">New to KRISHAMITRA? <Link to="/register">Create account</Link></p>
        </motion.div>
      </section>
    </main>
  );
}
