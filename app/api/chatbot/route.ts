import { NextResponse } from 'next/server';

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

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    const lower = (message || '').toLowerCase();
    const match = faqData.find(f => f.q.some(k => lower.includes(k)));
    const answer = match ? match.a : "I'm sorry, I didn't understand that. You can ask me about admissions, fees, placements, departments, hostel, location, or scholarships. Or contact us at admissions@cbitkolar.edu.in for more help!";
    return NextResponse.json({ answer });
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
