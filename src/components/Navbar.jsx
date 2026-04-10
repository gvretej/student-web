import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, LayoutDashboard, Calendar, BookOpen, Building2 } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: GraduationCap },
    { name: 'Portal', path: '/portal', icon: LayoutDashboard },
    { name: 'Events', path: '/events', icon: Calendar },
    { name: 'Courses', path: '/courses', icon: BookOpen },
    { name: 'Facilities', path: '/facilities', icon: Building2 },
  ];

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link to="/" className={styles.logo}>
          <div className={styles.logoIcon}>SC</div>
          <span className="gradient-text">SmartCampus</span>
        </Link>
        
        <div className={styles.links}>
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`${styles.navLink} ${isActive ? styles.active : ''}`}
              >
                <Icon size={18} />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </div>
        
        <div className={styles.actions}>
          <button className="btn-secondary">Contact UI</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
