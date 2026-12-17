import React from 'react';
import { Leaf, Mail, Phone } from 'lucide-react';
import { IconBadge } from '../ui';

export default function Footer() {
  return (
    <footer className="km-footer">
      <div className="km-container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <IconBadge icon={Leaf} tone="white" size="lg" />
              <h3 style={{ margin: 0, fontSize: '24px' }}>KRISHAMITRA</h3>
            </div>
            <p>A digital partner helping rural India compare markets, find buyers and reduce crop waste.</p>
          </div>
          <div>
            <h3>Platform</h3>
            <div className="footer-links">
              <a href="#features">Features</a>
              <a href="#how-it-works">How it works</a>
              <a href="#testimonials">Farmer stories</a>
              <a href="#roles">Roles</a>
            </div>
          </div>
          <div>
            <h3>Contact</h3>
            <div className="footer-links">
              <span><Mail size={16} /> support@krishamitra.in</span>
              <span><Phone size={16} /> 1800-KRISHA</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 KRISHAMITRA</span>
          <span>తెలుగు · हिंदी · English</span>
        </div>
      </div>
    </footer>
  );
}
