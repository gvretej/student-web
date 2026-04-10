import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';

export async function POST() {
  try {
    // Clean up to avoid duplicates during testing
    await prisma.faculty.deleteMany();
    await prisma.event.deleteMany();
    await prisma.notice.deleteMany();
    await prisma.attendance.deleteMany();
    await prisma.research.deleteMany();
    await prisma.user.deleteMany();

    await prisma.faculty.createMany({ data: [
      { name: 'Dr. Ramesh Kumar', designation: 'Professor & HOD', department: 'CSE', email: 'ramesh@cbit.edu', specialization: 'Machine Learning & AI' },
      { name: 'Dr. Priya Sharma', designation: 'Associate Professor', department: 'CSE', email: 'priya@cbit.edu', specialization: 'Cloud Computing' },
      { name: 'Dr. Venkatesh B.', designation: 'Professor & HOD', department: 'AIML', email: 'venkatesh@cbit.edu', specialization: 'Deep Learning & NLP' },
      { name: 'Dr. Suresh Patil', designation: 'Professor & HOD', department: 'MECH', email: 'suresh@cbit.edu', specialization: 'Thermodynamics' },
      { name: 'Prof. Anjali Reddy', designation: 'Assistant Professor', department: 'CIVIL', email: 'anjali@cbit.edu', specialization: 'Structural Engineering' },
      { name: 'Dr. Mahesh Gowda', designation: 'Professor & HOD', department: 'ECE', email: 'mahesh@cbit.edu', specialization: 'VLSI Design' },
      { name: 'Prof. Kavitha N.', designation: 'Assistant Professor', department: 'IT', email: 'kavitha@cbit.edu', specialization: 'Cybersecurity' },
      { name: 'Dr. Rajeshwari M.', designation: 'Associate Professor', department: 'AIML', email: 'rajeshwari@cbit.edu', specialization: 'Computer Vision' },
    ]});
    
    await prisma.event.createMany({ data: [
      { title: 'Annual Tech Fest - INNOVATE 2026', description: 'A grand celebration featuring hackathons, robotics challenges, and keynote speakers.', date: '2026-05-15', category: 'Technical', department: 'All' },
      { title: 'Campus Placement Drive - Infosys', description: 'Infosys conducts exclusive placement drive for CSE, AIML, IT.', date: '2026-04-20', category: 'Placement', department: 'CSE' },
      { title: 'Guest Lecture: Future of AI', description: 'Virtual lecture on the future trajectory of AI in education.', date: '2026-04-25', category: 'Academic', department: 'AIML' },
      { title: 'Cultural Fest - SWARAAG 2026', description: 'Three days of music, art, dance, and drama.', date: '2026-06-01', category: 'Cultural', department: 'All' },
      { title: 'Workshop: Full-Stack Web Development', description: '3-day hands-on workshop covering React, Node.js, DB.', date: '2026-05-05', category: 'Workshop', department: 'CSE' },
    ]});
    
    await prisma.notice.createMany({ data: [
      { title: 'Semester Fee Payment Deadline', content: 'All students must complete fee payment before April 30, 2026.', priority: 'HIGH' },
      { title: 'Library Hours Extended', content: 'Main library open 24/7 during exams (May 1 - May 25).', priority: 'NORMAL' },
      { title: 'Anti-Ragging Committee Notice', content: 'CBIT maintains zero-tolerance policy against ragging.', priority: 'HIGH' },
    ]});
    
    await prisma.user.createMany({ data: [
      { name: 'Admin User', email: 'admin@cbit.edu', password: 'admin123', role: 'ADMIN' },
      { name: 'Rahul Student', email: 'student@cbit.edu', password: 'student123', role: 'STUDENT', department: 'CSE' },
    ]});
    
    await prisma.attendance.createMany({ data: [
      { studentId: 'demo-student', subject: 'Data Structures', total: 45, present: 40 },
      { studentId: 'demo-student', subject: 'Operating Systems', total: 42, present: 38 },
      { studentId: 'demo-student', subject: 'DBMS', total: 40, present: 35 },
      { studentId: 'demo-student', subject: 'Computer Networks', total: 44, present: 42 },
      { studentId: 'demo-student', subject: 'AI & ML', total: 38, present: 36 },
    ]});
    
    await prisma.research.createMany({ data: [
      { title: 'Transformer-Based Models for Kannada NLP', authors: 'Dr. Venkatesh B., Dr. Rajeshwari M.', journal: 'IEEE International Conference on NLP', year: '2025', department: 'AIML', abstract: 'Exploring transformer architectures for low-resource Kannada language processing.' },
      { title: 'Cloud-Native Microservices Architecture Patterns', authors: 'Dr. Priya Sharma', journal: 'ACM Computing Surveys', year: '2024', department: 'CSE', abstract: 'A comprehensive survey of design patterns for cloud-native microservices.' },
      { title: 'IoT-Based Smart Irrigation System', authors: 'Dr. Mahesh Gowda, Prof. Kavitha N.', journal: 'Springer Journal of Smart Agriculture', year: '2025', department: 'ECE', abstract: 'Design of an IoT-based automated irrigation system for rural Karnataka farming.' },
      { title: 'Sustainable Concrete Using Recycled Aggregates', authors: 'Prof. Anjali Reddy', journal: 'Civil Engineering Journal', year: '2024', department: 'CIVIL', abstract: 'Investigating strength properties of concrete made with recycled construction waste.' },
      { title: 'Deep Reinforcement Learning for Robotic Arm Control', authors: 'Dr. Venkatesh B.', journal: 'IEEE Robotics Letters', year: '2025', department: 'AIML', abstract: 'Applying deep RL algorithms for precise robotic arm manipulation tasks.' },
    ]});

    return NextResponse.json({ success: true, message: 'All demo data seeded in unified structure!' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: 'Seeding failed: ' + error.message }, { status: 500 });
  }
}
