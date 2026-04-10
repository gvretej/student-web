const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// =============================================
// AUTH - Login / Register
// =============================================
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || user.password !== password) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }
    res.json({ success: true, user: { id: user.id, name: user.name, email: user.email, role: user.role, department: user.department } });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Login failed' });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role, department } = req.body;
    const user = await prisma.user.create({ data: { name, email, password, role: role || 'STUDENT', department } });
    res.status(201).json({ success: true, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    if (error.code === 'P2002') return res.status(400).json({ success: false, error: 'Email already exists' });
    res.status(500).json({ success: false, error: 'Registration failed' });
  }
});

// =============================================
// INQUIRIES
// =============================================
app.post('/api/inquiries', async (req, res) => {
  try {
    const { name, email, phone, program, message } = req.body;
    const inquiry = await prisma.inquiry.create({ data: { name, email, phone, program, message } });
    res.status(201).json({ success: true, inquiry });
  } catch (error) { res.status(500).json({ success: false, error: 'Failed to save inquiry' }); }
});
app.get('/api/inquiries', async (req, res) => {
  try { res.json(await prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' } })); }
  catch (error) { res.status(500).json({ error: 'Failed to fetch' }); }
});

// =============================================
// ADMISSIONS
// =============================================
app.post('/api/admissions', async (req, res) => {
  try {
    const { fullName, email, phone, dob, gender, address, tenthMarks, twelfthMarks, cetRank, department, documentName } = req.body;
    const app_ = await prisma.application.create({ data: { fullName, email, phone, dob, gender, address, tenthMarks, twelfthMarks, cetRank, department, documentName } });
    res.status(201).json({ success: true, application: app_ });
  } catch (error) { res.status(500).json({ success: false, error: 'Failed to save application' }); }
});
app.get('/api/admissions', async (req, res) => {
  try { res.json(await prisma.application.findMany({ orderBy: { createdAt: 'desc' } })); }
  catch (error) { res.status(500).json({ error: 'Failed to fetch' }); }
});

// =============================================
// EVENTS
// =============================================
app.get('/api/events', async (req, res) => {
  try { res.json(await prisma.event.findMany({ orderBy: { createdAt: 'desc' } })); }
  catch (error) { res.status(500).json({ error: 'Failed' }); }
});
app.post('/api/events', async (req, res) => {
  try {
    const { title, description, date, category, department } = req.body;
    const event = await prisma.event.create({ data: { title, description, date, category, department } });
    res.status(201).json({ success: true, event });
  } catch (error) { res.status(500).json({ success: false, error: 'Failed' }); }
});

// =============================================
// NOTICES
// =============================================
app.get('/api/notices', async (req, res) => {
  try { res.json(await prisma.notice.findMany({ orderBy: { createdAt: 'desc' } })); }
  catch (error) { res.status(500).json({ error: 'Failed' }); }
});
app.post('/api/notices', async (req, res) => {
  try {
    const { title, content, priority } = req.body;
    const notice = await prisma.notice.create({ data: { title, content, priority } });
    res.status(201).json({ success: true, notice });
  } catch (error) { res.status(500).json({ success: false, error: 'Failed' }); }
});

// =============================================
// FACULTY
// =============================================
app.get('/api/faculty', async (req, res) => {
  try { res.json(await prisma.faculty.findMany()); }
  catch (error) { res.status(500).json({ error: 'Failed' }); }
});
app.post('/api/faculty', async (req, res) => {
  try {
    const { name, designation, department, email, specialization, imageUrl } = req.body;
    const member = await prisma.faculty.create({ data: { name, designation, department, email, specialization, imageUrl } });
    res.status(201).json({ success: true, member });
  } catch (error) { res.status(500).json({ success: false, error: 'Failed' }); }
});

// =============================================
// ATTENDANCE
// =============================================
app.get('/api/attendance/:studentId', async (req, res) => {
  try { res.json(await prisma.attendance.findMany({ where: { studentId: req.params.studentId } })); }
  catch (error) { res.status(500).json({ error: 'Failed' }); }
});

// =============================================
// RESEARCH & PUBLICATIONS
// =============================================
app.get('/api/research', async (req, res) => {
  try { res.json(await prisma.research.findMany()); }
  catch (error) { res.status(500).json({ error: 'Failed' }); }
});

// =============================================
// FEE PAYMENTS
// =============================================
app.post('/api/fees/pay', async (req, res) => {
  try {
    const { studentId, amount, semester, method } = req.body;
    const payment = await prisma.feePayment.create({ data: { studentId, amount: parseInt(amount), semester, method } });
    res.status(201).json({ success: true, payment, transactionId: 'TXN' + Date.now() });
  } catch (error) { res.status(500).json({ success: false, error: 'Payment failed' }); }
});
app.get('/api/fees/:studentId', async (req, res) => {
  try { res.json(await prisma.feePayment.findMany({ where: { studentId: req.params.studentId }, orderBy: { createdAt: 'desc' } })); }
  catch (error) { res.status(500).json({ error: 'Failed' }); }
});

// =============================================
// CHATBOT
// =============================================
const faqData = [
  { q: ['admission', 'apply', 'how to apply', 'admission process'], a: 'You can apply online through our Admissions Portal at /admissions. Fill in your personal details, academic marks, and select your department. Your application will be reviewed by the admissions committee.' },
  { q: ['fee', 'fees', 'tuition', 'cost', 'payment'], a: 'The annual tuition fee ranges from ₹60,000 to ₹1,20,000 depending on the department. You can pay online via our Fee Payment portal. Scholarships are available for merit students.' },
  { q: ['placement', 'job', 'company', 'recruit'], a: 'CBIT has a 92% placement rate with 150+ recruiting companies. Top recruiters include Infosys, TCS, Wipro, and Cognizant. The highest package offered was ₹12 LPA.' },
  { q: ['department', 'branch', 'course'], a: 'CBIT offers CSE, AIML, IT, ECE, Mechanical, and Civil Engineering. All programs are approved by AICTE and affiliated to VTU Belagavi.' },
  { q: ['hostel', 'accommodation', 'stay'], a: 'CBIT provides separate hostel facilities for boys and girls with 24/7 security, mess facility, Wi-Fi, and recreation areas.' },
  { q: ['location', 'where', 'address', 'kolar'], a: 'CBIT is located at Toradevandahalli, Kolar District, Karnataka. It is well connected by road and approximately 70 km from Bengaluru.' },
  { q: ['contact', 'phone', 'email'], a: 'You can reach us at admissions@cbitkolar.edu.in or call +91 800 555 0199. Visit our Contact page for more details.' },
  { q: ['scholarship', 'financial aid'], a: 'CBIT offers merit-based and need-based scholarships. SC/ST/OBC students can avail government scholarship schemes. Contact the office for details.' },
  { q: ['hi', 'hello', 'hey'], a: 'Hello! 👋 Welcome to CBIT Kolar. I can help you with admissions, fees, placements, departments, and more. What would you like to know?' },
];

app.post('/api/chatbot', (req, res) => {
  const { message } = req.body;
  const lower = (message || '').toLowerCase();
  const match = faqData.find(f => f.q.some(k => lower.includes(k)));
  const answer = match ? match.a : "I'm sorry, I didn't understand that. You can ask me about admissions, fees, placements, departments, hostel, location, or scholarships. Or contact us at admissions@cbitkolar.edu.in for more help!";
  res.json({ answer });
});

// =============================================
// DASHBOARD STATS
// =============================================
app.get('/api/stats', async (req, res) => {
  try {
    const [totalInquiries, totalApplications, totalEvents, totalNotices, totalFaculty] = await Promise.all([
      prisma.inquiry.count(), prisma.application.count(), prisma.event.count(), prisma.notice.count(), prisma.faculty.count(),
    ]);
    res.json({ totalInquiries, totalApplications, totalEvents, totalNotices, totalFaculty });
  } catch (error) { res.status(500).json({ error: 'Failed' }); }
});

// =============================================
// SEED DATA
// =============================================
app.post('/api/seed', async (req, res) => {
  try {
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
    // Seed demo users
    await prisma.user.createMany({ data: [
      { name: 'Admin User', email: 'admin@cbit.edu', password: 'admin123', role: 'ADMIN' },
      { name: 'Rahul Student', email: 'student@cbit.edu', password: 'student123', role: 'STUDENT', department: 'CSE' },
    ]}).catch(() => {});
    // Seed attendance
    await prisma.attendance.createMany({ data: [
      { studentId: 'demo-student', subject: 'Data Structures', total: 45, present: 40 },
      { studentId: 'demo-student', subject: 'Operating Systems', total: 42, present: 38 },
      { studentId: 'demo-student', subject: 'DBMS', total: 40, present: 35 },
      { studentId: 'demo-student', subject: 'Computer Networks', total: 44, present: 42 },
      { studentId: 'demo-student', subject: 'AI & ML', total: 38, present: 36 },
    ]});
    // Seed research
    await prisma.research.createMany({ data: [
      { title: 'Transformer-Based Models for Kannada NLP', authors: 'Dr. Venkatesh B., Dr. Rajeshwari M.', journal: 'IEEE International Conference on NLP', year: '2025', department: 'AIML', abstract: 'Exploring transformer architectures for low-resource Kannada language processing.' },
      { title: 'Cloud-Native Microservices Architecture Patterns', authors: 'Dr. Priya Sharma', journal: 'ACM Computing Surveys', year: '2024', department: 'CSE', abstract: 'A comprehensive survey of design patterns for cloud-native microservices.' },
      { title: 'IoT-Based Smart Irrigation System', authors: 'Dr. Mahesh Gowda, Prof. Kavitha N.', journal: 'Springer Journal of Smart Agriculture', year: '2025', department: 'ECE', abstract: 'Design of an IoT-based automated irrigation system for rural Karnataka farming.' },
      { title: 'Sustainable Concrete Using Recycled Aggregates', authors: 'Prof. Anjali Reddy', journal: 'Civil Engineering Journal', year: '2024', department: 'CIVIL', abstract: 'Investigating strength properties of concrete made with recycled construction waste.' },
      { title: 'Deep Reinforcement Learning for Robotic Arm Control', authors: 'Dr. Venkatesh B.', journal: 'IEEE Robotics Letters', year: '2025', department: 'AIML', abstract: 'Applying deep RL algorithms for precise robotic arm manipulation tasks.' },
    ]});
    res.json({ success: true, message: 'All demo data seeded!' });
  } catch (error) {
    console.error('Seed Error:', error);
    res.status(500).json({ success: false, error: 'Seeding failed: ' + error.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ CBIT Backend running on http://localhost:${PORT}`));
