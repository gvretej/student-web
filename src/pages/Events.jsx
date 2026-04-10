import { Calendar, MapPin, Clock } from 'lucide-react';
import styles from './Events.module.css';

const Events = () => {
  const eventsList = [
    {
      id: 1,
      title: 'Spring Tech Career Fair 2026',
      tag: 'career',
      date: { day: '24', month: 'Feb' },
      time: '10:00 AM - 4:00 PM',
      location: 'Main Honors Center',
    },
    {
      id: 2,
      title: 'Guest Lecture: AI & The Future',
      tag: 'academic',
      date: { day: '02', month: 'Mar' },
      time: '5:00 PM - 6:30 PM',
      location: 'Science Building, Room 402',
    },
    {
      id: 3,
      title: 'Campus Spring Festival',
      tag: 'social',
      date: { day: '15', month: 'Mar' },
      time: '12:00 PM - 8:00 PM',
      location: 'University Quad',
    },
    {
      id: 4,
      title: 'Intercollegiate Basketball Finals',
      tag: 'sports',
      date: { day: '20', month: 'Mar' },
      time: '7:00 PM',
      location: 'University Arena',
    },
    {
      id: 5,
      title: 'Hackathon: Code for Campus',
      tag: 'academic',
      date: { day: '05', month: 'Apr' },
      time: 'All Weekend',
      location: 'CS Innovation Lab',
    },
    {
      id: 6,
      title: 'Alumni Networking Mixer',
      tag: 'career',
      date: { day: '12', month: 'Apr' },
      time: '6:30 PM',
      location: 'Student Union Lounge',
    }
  ];

  return (
    <div className="animate-fade-in stagger-1">
      <div className={styles.header}>
        <h1 className="gradient-text">Events & Announcements</h1>
        <p>Discover what's happening around campus and get involved.</p>
      </div>

      <div className={styles.filters}>
        <button className={`${styles.filterBtn} ${styles.active}`}>All Events</button>
        <button className={styles.filterBtn}>Academic</button>
        <button className={styles.filterBtn}>Career</button>
        <button className={styles.filterBtn}>Social</button>
        <button className={styles.filterBtn}>Sports</button>
      </div>

      <div className={styles.eventsGrid}>
        {eventsList.map((event, idx) => (
          <div key={event.id} className={`glass-card ${styles.eventCard}`} style={{ animationDelay: `${0.1 * idx}s` }}>
            <div className={styles.eventImagePlaceholder}>
              <Calendar size={48} opacity={0.2} />
            </div>
            
            <div className={styles.dateBadge}>
              <div className={styles.day}>{event.date.day}</div>
              <div className={styles.month}>{event.date.month}</div>
            </div>

            <div className={styles.eventContent}>
              <span className={`${styles.tag} ${styles[event.tag]}`}>{event.tag}</span>
              <h3 className={styles.eventTitle}>{event.title}</h3>
              
              <div className={styles.eventDetails}>
                <div className={styles.detailRow}>
                  <Clock size={14} /> {event.time}
                </div>
                <div className={styles.detailRow}>
                  <MapPin size={14} /> {event.location}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
