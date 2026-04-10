import { BookOpen, Dumbbell, Coffee, Monitor } from 'lucide-react';
import styles from './Facilities.module.css';

const Facilities = () => {
  const facilitiesData = [
    {
      id: 1,
      name: 'Central Library',
      location: 'Academic Quad',
      icon: BookOpen,
      status: 'open',
      capacity: 45,
      capacityLabel: 'Moderate',
      hours: '24/7 Hours',
      features: ['Study Rooms Available', 'Coffee Shop Inside']
    },
    {
      id: 2,
      name: 'Recreation Center',
      location: 'South Campus',
      icon: Dumbbell,
      status: 'busy',
      capacity: 85,
      capacityLabel: 'Very Busy',
      hours: '6:00 AM - 11:00 PM',
      features: ['Pool Open', 'Classes in Session']
    },
    {
      id: 3,
      name: 'Main Dining Hall',
      location: 'Student Union',
      icon: Coffee,
      status: 'open',
      capacity: 20,
      capacityLabel: 'Quiet',
      hours: '7:00 AM - 9:00 PM',
      features: ['Late Night Menu Active']
    },
    {
      id: 4,
      name: 'CS Innovation Lab',
      location: 'Tech Building, Floor 2',
      icon: Monitor,
      status: 'closed',
      capacity: 0,
      capacityLabel: 'Closed',
      hours: '8:00 AM - 8:00 PM',
      features: ['3D Printers Offline']
    }
  ];

  const getCapacityColor = (cap) => {
    if (cap > 80) return 'var(--danger)';
    if (cap > 50) return 'var(--warning)';
    return 'var(--success)';
  };

  return (
    <div className="animate-fade-in stagger-1">
      <div className={styles.header}>
        <h1 className="gradient-text">Campus Facilities</h1>
        <p>Check live capacity and availability of campus resources.</p>
      </div>

      <div className={styles.facilitiesGrid}>
        {facilitiesData.map((facility, idx) => {
          const Icon = facility.icon;
          return (
            <div key={facility.id} className={`glass-card ${styles.facilityCard}`} style={{ animationDelay: `${0.1 * idx}s` }}>
              <div className={styles.cardHeader}>
                <div className={styles.titleGroup}>
                  <div className={styles.iconWrapper}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <div className={styles.facilityName}>{facility.name}</div>
                    <div className={styles.location}>{facility.location}</div>
                  </div>
                </div>
                <div className={`${styles.statusIndicator} ${styles[facility.status]}`}>
                  <div className={styles.dot}></div>
                  {facility.status}
                </div>
              </div>

              <div className={styles.capacitySection}>
                <div className={styles.capacityHeader}>
                  <span>Live Capacity</span>
                  <span style={{ color: getCapacityColor(facility.capacity), fontWeight: 600 }}>{facility.capacity}% - {facility.capacityLabel}</span>
                </div>
                <div className={styles.capacityBarBg}>
                  <div 
                    className={styles.capacityBarFill} 
                    style={{ 
                      width: `${facility.capacity}%`,
                      background: getCapacityColor(facility.capacity)
                    }}
                  />
                </div>
              </div>

              <div className={styles.detailsList}>
                <div className={styles.detailRow}>
                  <span>Today's Hours</span>
                  <span style={{ color: 'var(--text-primary)' }}>{facility.hours}</span>
                </div>
                <div className={styles.detailRow}>
                  <span>Status</span>
                  <span style={{ color: 'var(--text-primary)' }}>{facility.features[0]}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Facilities;
