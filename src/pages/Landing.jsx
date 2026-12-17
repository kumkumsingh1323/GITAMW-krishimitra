import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight, BarChart3, ChevronLeft, ChevronRight, CloudSun, Handshake,
  Leaf, Mic, Pause, Play, Sprout, Star, TrendingUp, Users, ShieldCheck,
  MapPin, Recycle, Store, UtensilsCrossed, Truck, Languages, Quote,
  Wheat, Droplets, Coins, Shield
} from 'lucide-react';
import Footer from '../components/layout/Footer';
import { Button, FloatingCard, IconBadge } from '../components/ui';
import { publicAssetUrl } from '../utils/publicAssets';

const slides = [
  { no: '01', title: 'Grow', body: 'Manage crops, water and field health with local, practical guidance.', icon: Sprout, bg: '#0B6B3A', ink: '#FFF7E8', accent: '#F4A300' },
  { no: '02', title: 'Analyse', body: 'Turn mandi prices, demand and weather into clear daily decisions.', icon: BarChart3, bg: '#F4A300', ink: '#14231A', accent: '#FFF7E8' },
  { no: '03', title: 'Connect', body: 'Find verified buyers and trusted partners within practical distance.', icon: Handshake, bg: '#FFF7E8', ink: '#14231A', accent: '#0B6B3A' },
  { no: '04', title: 'Earn', body: 'Sell at the right time, reduce waste and track stronger returns.', icon: TrendingUp, bg: '#BD5B3B', ink: '#FFF7E8', accent: '#F4A300' },
];

const features = [
  { icon: Sprout, title: 'AI crop guidance', desc: 'Disease checks, irrigation timing and crop advice in your language.' },
  { icon: MapPin, title: 'Live smart map', desc: 'Locate buyers, markets, storage and transport around your farm.' },
  { icon: BarChart3, title: 'Market intelligence', desc: 'Compare demand, prices and district-level supply before selling.' },
  { icon: Recycle, title: 'Surplus to value', desc: 'Connect extra produce with processing and storage opportunities.' },
  { icon: Mic, title: 'Voice-first support', desc: 'Speak naturally in Telugu, Hindi or English.' },
  { icon: ShieldCheck, title: 'Verified trust', desc: 'Trade with KRISHAMITRA-verified farmers and businesses.' },
];

const testimonials = [
  { name: 'Lakshmi Devi', role: 'Tomato farmer, Suryapet', village: 'Suryapet, Telangana', quote: 'A verified buyer offered ₹5 more per kg, only 38 km away. The decision was clear.', image: 'images/testimonials/tomato.jpg', avatar: 'images/testimonials/avatar-1.jpg', initials: 'LD', metric: '+₹5/kg', metricIcon: TrendingUp, fallback: 'linear-gradient(135deg, #fff0e8, #b63a2c)', crop: '🍅' },
  { name: 'Suresh Goud', role: 'Chilli farmer, Adilabad', village: 'Adilabad, Telangana', quote: 'The crop and selling guidance helped me earn more without guessing.', image: 'images/testimonials/chilli.jpg', avatar: 'images/testimonials/avatar-2.jpg', initials: 'SG', metric: 'Better yield', metricIcon: Sprout, fallback: 'linear-gradient(135deg, #fde6df, #8f1d18)', crop: '🌶️' },
  { name: 'Rama Rao', role: 'Onion farmer, Nalgonda', village: 'Nalgonda, Telangana', quote: 'I use KRISHAMITRA in Telugu. It is simple enough for my family to use.', image: 'images/testimonials/onion.jpg', avatar: 'images/testimonials/avatar-3.jpg', initials: 'RR', metric: 'Telugu support', metricIcon: Mic, fallback: 'linear-gradient(135deg, #eee6ef, #7a4d78)', crop: '🧅' },
];

const roles = [
  { icon: Sprout, title: 'Farmer', desc: 'Sell smarter', route: '/login' },
  { icon: Store, title: 'Business', desc: 'Source directly', route: '/login' },
  { icon: UtensilsCrossed, title: 'Restaurant', desc: 'Buy fresh daily', route: '/login' },
  { icon: ShieldCheck, title: 'Admin', desc: 'Manage the platform', route: '/login' },
];

function FloatingSectionIcon({ item, index, targetRef, reducedMotion }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  });
  const distance = [42, -36, 58, -48, 32, -54, 48, -30, 38][index] || 40;
  const y = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [distance, -distance]);
  const rotate = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [index % 2 ? -12 : 12, index % 2 ? 12 : -12]);
  const Icon = item.Icon;

  return (
    <motion.span
      className={`floating-section-icon floating-icon-${index + 1}`}
      style={{ y, rotate, willChange: 'transform' }}
      aria-hidden="true"
    >
      <span className="floating-icon-glass">
        {Icon ? <Icon size={28} strokeWidth={2} /> : <span className="floating-crop-emoji">{item.emoji}</span>}
      </span>
    </motion.span>
  );
}

function FloatingSectionIcons({ targetRef, reducedMotion, compact = false }) {
  const items = compact
    ? [
        { emoji: '🍅' }, { emoji: '🌶️' }, { Icon: Leaf }, { emoji: '🧅' },
      ]
    : [
        { emoji: '🍅' }, { emoji: '🌶️' }, { emoji: '🧅' }, { Icon: Leaf },
        { Icon: Wheat }, { Icon: Coins }, { Icon: Droplets }, { Icon: Mic },
        { Icon: ShieldCheck },
      ];
  return (
    <div className="floating-section-icons" aria-hidden="true">
      {items.map((item, index) => (
        <FloatingSectionIcon key={index} item={item} index={index} targetRef={targetRef} reducedMotion={reducedMotion} />
      ))}
    </div>
  );
}

export default function Landing() {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState('EN');
  const heroRef = useRef(null);
  const testimonialSectionRef = useRef(null);
  const rolesSectionRef = useRef(null);
  const testimonialCarouselRef = useRef(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [testimonialPaused, setTestimonialPaused] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!playing || reducedMotion) return undefined;
    const timer = window.setInterval(() => setSlide((value) => (value + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [playing, reducedMotion]);

  useEffect(() => {
    if (testimonialPaused || reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setTestimonialIndex((value) => (value + 1) % testimonials.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [testimonialPaused, reducedMotion]);

  useEffect(() => {
    const carousel = testimonialCarouselRef.current;
    if (!carousel) return;
    const card = carousel.querySelector(`[data-testimonial="${testimonialIndex}"]`);
    if (card) card.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
  }, [testimonialIndex, reducedMotion]);

  const moveHero = (event) => {
    if (!heroRef.current || reducedMotion) return;
    const rect = heroRef.current.getBoundingClientRect();
    setPointer({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 12,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 12,
    });
  };

  const current = slides[slide];
  const SlideIcon = current.icon;

  return (
    <div className="landing-page">
      <header className="landing-nav">
        <div className="km-container landing-nav-inner">
          <Link to="/" className="brand" aria-label="KRISHAMITRA home">
            <IconBadge icon={Leaf} tone="green" />
            <span>KRISHAMITRA</span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {[
              ['Features', 'features'],
              ['How It Works', 'how-it-works'],
              ['Testimonials', 'testimonials'],
              ['Roles', 'roles'],
            ].map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <button className="mobile-menu-button" aria-label="Open navigation menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>
            <span /><span /><span />
          </button>
          {menuOpen && (
            <nav className="mobile-menu" aria-label="Mobile navigation">
              {[
                ['Features', 'features'], ['How It Works', 'how-it-works'],
                ['Testimonials', 'testimonials'], ['Roles', 'roles'],
              ].map(([label, id]) => (
                <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
              ))}
            </nav>
          )}
          <div className="nav-actions">
            <button className="km-button km-button-secondary nav-login" onClick={() => navigate('/login')}>Login</button>
            <button className="km-button km-button-primary nav-start" onClick={() => navigate('/register')}>Get Started</button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section" ref={heroRef} onMouseMove={moveHero}>
          <div className="hero-saffron-block" />
          <div className="km-container hero-grid">
            <div className="hero-copy">
              <div className="hero-kicker"><Sprout size={18} /> AI-powered agriculture platform</div>
              <h1>KRISHAMITRA</h1>
              <p className="hero-tagline">Your Digital Mitra for Smarter Farming.</p>
              <p className="hero-description">Compare markets, meet verified buyers and make confident selling decisions from one platform.</p>
              <div className="hero-actions">
                <Button size="lg" onClick={() => navigate('/register')}>Get Started <ArrowRight size={20} /></Button>
                <Button variant="secondary" size="lg" onClick={() => navigate('/dashboard')}><Play size={18} fill="currentColor" /> Explore Demo</Button>
              </div>
              <button className="language-pill" onClick={() => setLanguage(language === 'EN' ? 'हिंदी' : language === 'हिंदी' ? 'తెలుగు' : 'EN')}>
                <Languages size={18} />
                <span>{language}</span>
                <span>తెలుగు · हिंदी · English</span>
              </button>
            </div>

            <div className="hero-visual">
              <motion.div
                className="farmer-visual"
                animate={reducedMotion ? undefined : { y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transform: `translate(${pointer.x}px, ${pointer.y}px)` }}
              >
                <img src={publicAssetUrl('farmer-hero.jpg')} alt="Indian farmer in a crop field" />
              </motion.div>
              <FloatingCard icon={TrendingUp} title="Best Price Today" value="₹27/kg" detail="+₹5 vs local mandi" tone="saffron" className="hero-card-one" delay={0.2} />
              <FloatingCard icon={Handshake} title="Verified Buyer" value="38 km away" detail="Sri Lakshmi Traders" tone="green" className="hero-card-two" delay={0.35} />
              <FloatingCard icon={CloudSun} title="AI Advice" value="Sell now" detail="Price at this week’s peak" tone="blue" className="hero-card-three" delay={0.5} />
              <span className="crop-drift crop-tomato" aria-label="Tomato">🍅</span>
              <span className="crop-drift crop-chilli" aria-label="Chilli">🌶️</span>
            </div>
          </div>

          <div className="hero-player">
            <button aria-label={playing ? 'Pause slide show' : 'Play slide show'} onClick={() => setPlaying((value) => !value)}>
              {playing ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <div className="hero-progress" aria-label={`Slide ${slide + 1} of ${slides.length}`}>
              <span style={{ width: `${((slide + 1) / slides.length) * 100}%` }} />
            </div>
            <span>{String(slide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
          </div>
        </section>

        <motion.section
          id="how-it-works"
          className="journey-slide"
          animate={{ backgroundColor: current.bg, color: current.ink }}
          transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.65, 0, 0.35, 1] }}
        >
          <div className="km-container journey-grid">
            <div className="journey-copy">
              <span className="journey-eyebrow">How it works</span>
              <h2>From field to fair return</h2>
              <div className="journey-steps">
                {slides.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <button key={item.no} className={slide === index ? 'journey-step active' : 'journey-step'} onClick={() => setSlide(index)}>
                      <span className="journey-step-number">{item.no}</span>
                      <IconBadge icon={Icon} tone={index === 1 ? 'saffron' : 'green'} size="lg" />
                      <strong>{item.title}</strong>
                      <span>{item.body}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="journey-controls">
            <button aria-label="Previous section slide" onClick={() => setSlide((slide - 1 + slides.length) % slides.length)}><ChevronLeft size={22} /></button>
            <button aria-label="Next section slide" onClick={() => setSlide((slide + 1) % slides.length)}><ChevronRight size={22} /></button>
          </div>
        </motion.section>

        <section id="features" className="landing-section">
          <div className="km-container">
            <div className="section-heading">
              <span>Platform features</span>
              <h2>Everything a farmer needs</h2>
              <p>Designed for practical field decisions, local markets and everyday trading.</p>
            </div>
            <div className="feature-grid">
              {features.map(({ icon: Icon, title, desc }) => (
                <motion.article key={title} className="feature-card" whileHover={{ y: -5 }}>
                  <IconBadge icon={Icon} size="lg" tone="green" />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" ref={testimonialSectionRef} className="landing-section testimonial-section">
          <FloatingSectionIcons targetRef={testimonialSectionRef} reducedMotion={reducedMotion} />
          <div className="km-container">
            <div className="section-heading">
              <span>Farmer stories</span>
              <h2>Voices from the field</h2>
              <p>Real decisions, stronger harvest returns and support in the languages farmers trust.</p>
            </div>
            <div
              className="testimonial-grid"
              ref={testimonialCarouselRef}
              onMouseEnter={() => setTestimonialPaused(true)}
              onMouseLeave={() => setTestimonialPaused(false)}
              onScroll={(event) => {
                if (window.innerWidth >= 768) return;
                const cards = [...event.currentTarget.querySelectorAll('.testimonial-card')];
                const center = event.currentTarget.scrollLeft + event.currentTarget.clientWidth / 2;
                let nearest = 0;
                let distance = Infinity;
                cards.forEach((card, index) => {
                  const cardCenter = card.offsetLeft + card.offsetWidth / 2;
                  const nextDistance = Math.abs(cardCenter - center);
                  if (nextDistance < distance) {
                    distance = nextDistance;
                    nearest = index;
                  }
                });
                setTestimonialIndex(nearest);
              }}
            >
              {testimonials.map((item, index) => {
                const MetricIcon = item.metricIcon;
                return (
                <article className="testimonial-card" data-testimonial={index} key={item.name}>
                  <div className="testimonial-image" style={{ background: item.fallback }}>
                    <span className="testimonial-crop-fallback" aria-hidden="true">{item.crop}</span>
                    <img
                      src={publicAssetUrl(item.image)}
                      alt={`${item.name} working in ${item.village}`}
                      loading="lazy"
                      onError={(event) => { event.currentTarget.style.display = 'none'; }}
                    />
                    <div className="testimonial-image-shade" />
                    <div className="testimonial-metric">
                      <MetricIcon size={16} strokeWidth={2} />
                      <span>{item.metric}</span>
                    </div>
                  </div>
                  <div className="testimonial-avatar-wrap">
                    <span className="testimonial-avatar-fallback">{item.initials}</span>
                    <img
                      className="testimonial-avatar"
                      src={publicAssetUrl(item.avatar)}
                      alt={`${item.name}, farmer avatar`}
                      loading="lazy"
                      onError={(event) => { event.currentTarget.style.display = 'none'; }}
                    />
                  </div>
                  <div className="testimonial-body">
                    <Quote className="testimonial-quote-mark" size={64} fill="currentColor" strokeWidth={1} aria-hidden="true" />
                    <div className="testimonial-stars">{[1,2,3,4,5].map((star) => <Star key={star} size={20} fill="currentColor" />)}</div>
                    <blockquote>“{item.quote}”</blockquote>
                    <div className="testimonial-divider" />
                    <div className="testimonial-person">
                      <strong>{item.name}</strong>
                      <span>Crop farmer, {item.village}</span>
                      <span className="verified-farmer"><Shield size={14} fill="currentColor" /> Verified farmer</span>
                    </div>
                  </div>
                </article>
                );
              })}
            </div>
            <div className="testimonial-carousel-footer">
              <div className="testimonial-dots" aria-label="Testimonial carousel position">
                {testimonials.map((item, index) => (
                  <button
                    key={item.name}
                    className={testimonialIndex === index ? 'active' : ''}
                    aria-label={`Show testimonial ${index + 1}`}
                    onClick={() => setTestimonialIndex(index)}
                  />
                ))}
              </div>
              <button className="testimonial-pause" aria-label={testimonialPaused ? 'Play testimonial carousel' : 'Pause testimonial carousel'} onClick={() => setTestimonialPaused((value) => !value)}>
                {testimonialPaused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            </div>
          </div>
        </section>

        <section id="roles" ref={rolesSectionRef} className="landing-section roles-section">
          <FloatingSectionIcons targetRef={rolesSectionRef} reducedMotion={reducedMotion} compact />
          <div className="km-container">
            <div className="section-heading">
              <span>Role-based experience</span>
              <h2>Built for every part of agriculture</h2>
            </div>
            <div className="role-grid">
              {roles.map(({ icon: Icon, title, desc, route }) => (
                <button key={title} onClick={() => navigate(route)} className="landing-role-card">
                  <IconBadge icon={Icon} size="lg" tone="saffron" />
                  <strong>{title}</strong><span>{desc}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <button className="voice-assistant-button" aria-label="Open voice assistant" onClick={() => navigate('/login')}>
        <Mic size={26} />
        <span>Ask in తెలుగు</span>
      </button>
    </div>
  );
}
