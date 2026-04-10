const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();

(async () => {
  console.log('=== CBIT DATABASE OVERVIEW ===\n');

  const counts = {
    Users: await p.user.count(),
    Faculty: await p.faculty.count(),
    Events: await p.event.count(),
    Notices: await p.notice.count(),
    Inquiries: await p.inquiry.count(),
    Applications: await p.application.count(),
    Attendance: await p.attendance.count(),
    Research: await p.research.count(),
    FeePayments: await p.feePayment.count(),
  };
  console.table(counts);

  console.log('\n=== USERS ===');
  const users = await p.user.findMany();
  users.forEach(u => console.log('  ' + u.role + ' | ' + u.name + ' | ' + u.email + ' | pw: ' + u.password));

  console.log('\n=== FACULTY (8 members) ===');
  const fac = await p.faculty.findMany();
  fac.forEach(f => console.log('  ' + f.department + ' | ' + f.name + ' | ' + f.designation + ' | ' + f.specialization));

  console.log('\n=== EVENTS (5 entries) ===');
  const ev = await p.event.findMany();
  ev.forEach(e => console.log('  ' + e.date + ' | ' + e.title + ' | ' + e.category));

  console.log('\n=== NOTICES (3 entries) ===');
  const no = await p.notice.findMany();
  no.forEach(n => console.log('  [' + n.priority + '] ' + n.title));

  console.log('\n=== ATTENDANCE (5 subjects) ===');
  const att = await p.attendance.findMany();
  att.forEach(a => console.log('  ' + a.subject + ' | ' + a.present + '/' + a.total + ' (' + Math.round(a.present / a.total * 100) + '%)'));

  console.log('\n=== RESEARCH (5 papers) ===');
  const res = await p.research.findMany();
  res.forEach(r => console.log('  ' + r.year + ' | ' + r.department + ' | ' + r.title));

  await p.$disconnect();
})();
