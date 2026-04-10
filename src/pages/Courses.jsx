import { Search, Book } from 'lucide-react';
import styles from './Courses.module.css';

const Courses = () => {
  const coursesData = [
    {
      code: 'CS 101',
      title: 'Introduction to Computer Science',
      dept: 'Computer Science',
      credits: 4,
      desc: 'An overview of the fundamentals of algorithmic thinking, data types, and programming structures.',
      status: 'open',
    },
    {
      code: 'ENG 220',
      title: 'Modern World Literature',
      dept: 'English',
      credits: 3,
      desc: 'A critical analysis of influential literary works from the 20th and 21st centuries.',
      status: 'waitlist',
    },
    {
      code: 'MAT 310',
      title: 'Differential Equations',
      dept: 'Mathematics',
      credits: 4,
      desc: 'Methods for solving ordinary differential equations with applications to physics and engineering.',
      status: 'open',
    },
    {
      code: 'BIO 150',
      title: 'General Biology I',
      dept: 'Biology',
      credits: 4,
      desc: 'Cellular and molecular biology, genetics, and principles of evolutionary theory.',
      status: 'closed',
    },
    {
      code: 'ECO 201',
      title: 'Microeconomics',
      dept: 'Economics',
      credits: 3,
      desc: 'Study of individual economic units and their interactions within a market-based economy.',
      status: 'open',
    }
  ];

  return (
    <div className="animate-fade-in stagger-1">
      <div className={styles.header}>
        <div className={styles.headerInfo}>
          <h1 className="gradient-text">Course Catalog</h1>
          <p>Explore academic programs and find the right classes for your major.</p>
        </div>
        
        <div className={styles.searchBar}>
          <Search size={20} color="var(--text-secondary)" />
          <input type="text" placeholder="Search by course code or title..." />
        </div>
      </div>

      <div className={styles.courseList}>
        {coursesData.map((course, idx) => (
          <div key={course.code} className={`glass-card ${styles.courseCard}`} style={{ animationDelay: `${0.1 * idx}s` }}>
            <div>
              <div className={styles.courseMeta}>
                <span className={styles.dept}>{course.dept}</span>
                <span className={styles.credits}><Book size={14} /> {course.credits} Credits</span>
              </div>
              <h3 className={styles.courseTitle}>{course.code}: {course.title}</h3>
              <p className={styles.courseDesc}>{course.desc}</p>
            </div>
            
            <div className={styles.courseAction}>
              <span className={`${styles.status} ${styles[course.status]}`}>
                {course.status === 'open' ? 'Open' : course.status === 'waitlist' ? 'Waitlist' : 'Closed'}
              </span>
              <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
