import { Bell, Clock, FileText } from 'lucide-react';
import styles from './StudentPortal.module.css';

const StudentPortal = () => {
  const courses = [
    { code: 'CS 301', name: 'Advanced Algorithms', prof: 'Dr. Alan Turing', grade: 'A' },
    { code: 'DS 205', name: 'Data Structures', prof: 'Dr. Grace Hopper', grade: 'A-' },
    { code: 'ENG 101', name: 'Technical Writing', prof: 'Prof. John Smith', grade: 'B+' },
    { code: 'MAT 210', name: 'Linear Algebra', prof: 'Dr. Riemann', grade: 'A' },
  ];

  const deadlines = [
    { day: '12', month: 'OCT', title: 'Algorithms Midterm', course: 'CS 301' },
    { day: '15', month: 'OCT', title: 'Research Paper Rough Draft', course: 'ENG 101' },
    { day: '18', month: 'OCT', title: 'Matrix Project Submission', course: 'MAT 210' },
  ];

  return (
    <div className="animate-fade-in stagger-1">
      <div className={styles.welcomeSection}>
        <h1 className="gradient-text">Welcome back, Alex!</h1>
        <p>Computer Science Major, Junior Year</p>
      </div>

      <div className={styles.dashboardLayout}>
        <div className={styles.mainContent}>
          {/* Overview Stats */}
          <div className={styles.overviewCards}>
            <div className={`glass-card ${styles.overviewCard}`}>
              <div className={styles.value}>3.85</div>
              <div className={styles.label}>Cumulative GPA</div>
            </div>
            <div className={`glass-card ${styles.overviewCard}`}>
              <div className={styles.value}>84</div>
              <div className={styles.label}>Credits Earned</div>
            </div>
            <div className={`glass-card ${styles.overviewCard}`}>
              <div className={styles.value}>16</div>
              <div className={styles.label}>Current Credits</div>
            </div>
          </div>

          <h2 className={styles.sectionTitle}>Enrolled Courses</h2>
          <div className={styles.courseList}>
            {courses.map((course, idx) => (
              <div key={idx} className={styles.courseItem}>
                <div>
                  <div className={styles.courseCode}>{course.code}</div>
                  <div className={styles.courseName}>{course.name}</div>
                  <div className={styles.courseProf}>{course.prof}</div>
                </div>
                <div className={styles.courseGrade}>{course.grade}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className={styles.sidebar}>
          <div className={`glass-card ${styles.widgetCard}`}>
            <h3 className={styles.widgetTitle}><Clock size={20} /> Upcoming Deadlines</h3>
            <div className={styles.deadlineList}>
              {deadlines.map((deadline, idx) => (
                <div key={idx} className={styles.deadlineItem}>
                  <div className={styles.deadlineDate}>
                    <div className={styles.day}>{deadline.day}</div>
                    <div className={styles.month}>{deadline.month}</div>
                  </div>
                  <div className={styles.deadlineInfo}>
                    <h4>{deadline.title}</h4>
                    <p>{deadline.course}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`glass-card ${styles.widgetCard}`}>
            <h3 className={styles.widgetTitle}><Bell size={20} /> Alerts</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <li style={{ paddingBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: '12px' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Registration Opens</strong><br/>
                Spring 2027 registration starts on Nov 1st.
              </li>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>Library Fine</strong><br/>
                You have a $2.00 fine for late equipment return.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentPortal;
