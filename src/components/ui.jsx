import React from 'react';
import { motion } from 'framer-motion';

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }) {
  return (
    <button className={`km-button km-button-${variant} km-button-${size} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function IconBadge({ icon: Icon, size = 'md', tone = 'green', className = '' }) {
  return (
    <span className={`km-icon-badge km-icon-badge-${tone} km-icon-badge-${size} ${className}`} aria-hidden="true">
      {Icon ? <Icon strokeWidth={2} /> : null}
    </span>
  );
}

export function FloatingCard({ icon: Icon, title, value, detail, tone = 'green', className = '', delay = 0 }) {
  return (
    <motion.div
      className={`km-floating-card ${className}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
    >
      {Icon ? <IconBadge icon={Icon} tone={tone} /> : null}
      <div className="km-floating-card-copy">
        {title && <div className="km-floating-card-title">{title}</div>}
        {value && <div className="km-floating-card-value">{value}</div>}
        {detail && <div className="km-floating-card-detail">{detail}</div>}
      </div>
    </motion.div>
  );
}

export function StatCard({ icon: Icon, value, label, trend, tone = 'green', className = '' }) {
  return (
    <motion.article className={`km-stat-card ${className}`} whileHover={{ y: -4 }}>
      <div className="km-stat-card-top">
        {Icon ? <IconBadge icon={Icon} tone={tone} /> : null}
        {trend && <span className={`km-trend km-trend-${trend.tone || 'green'}`}>{trend.label}</span>}
      </div>
      <div className="km-stat-value">{value}</div>
      <div className="km-stat-label">{label}</div>
    </motion.article>
  );
}

export function SectionSlide({ number, title, description, icon: Icon, tone = 'green', children }) {
  return (
    <section className={`km-section-slide km-section-slide-${tone}`}>
      <div className="km-section-slide-number" aria-hidden="true">{number}</div>
      <div className="km-section-slide-copy">
        {Icon ? <IconBadge icon={Icon} size="lg" tone="white" /> : null}
        <h2>{title}</h2>
        <p>{description}</p>
        {children}
      </div>
    </section>
  );
}
