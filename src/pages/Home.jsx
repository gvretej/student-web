import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Map, Zap } from 'lucide-react';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className="animate-fade-in stagger-1">
      {/* Hero Section */}
      <section className={styles.hero}>
        <h1 className={styles.title}>
          Welcome to the <br />
          <span className="gradient-text">Future of Education</span>
        </h1>
        <p className={styles.subtitle}>
          SmartCampus provides a seamless, interconnected experience for all students. 
          Manage your courses, discover events, and navigate facilities in one place.
        </p>
        <div className={styles.actions}>
          <Link to="/portal" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            Enter Portal <ArrowRight size={18} />
          </Link>
          <button className="btn-secondary">Take a Tour</button>
        </div>
      </section>

      {/* Quick Features */}
      <section className={styles.featuresGrid}>
        <div className={`glass-card ${styles.featureCard} animate-fade-in stagger-2`}>
          <div className={styles.iconWrapper}>
            <Zap size={24} />
          </div>
          <h3>Real-time Updates</h3>
          <p>Get instant notifications about your grades, schedule changes, and campus emergencies right on your dashboard.</p>
        </div>
        
        <div className={`glass-card ${styles.featureCard} animate-fade-in stagger-3`}>
          <div className={styles.iconWrapper}>
            <BookOpen size={24} />
          </div>
          <h3>Course Intelligence</h3>
          <p>Explore an AI-powered course catalog that recommends classes based on your major and past performance.</p>
        </div>
        
        <div className={`glass-card ${styles.featureCard} animate-fade-in stagger-4`}>
          <div className={styles.iconWrapper}>
            <Map size={24} />
          </div>
          <h3>Smart Facilities</h3>
          <p>Check real-time availability of study rooms, gym equipment, and library seats before you even leave your dorm.</p>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className={styles.statItem}>
          <div className={styles.statValue}>150+</div>
          <div className={styles.statLabel}>Programs</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statValue}>12k</div>
          <div className={styles.statLabel}>Students</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statValue}>24/7</div>
          <div className={styles.statLabel}>Smart Access</div>
        </div>
      </section>
    </div>
  );
};

export default Home;
