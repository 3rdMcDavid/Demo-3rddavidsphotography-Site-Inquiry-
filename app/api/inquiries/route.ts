import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { buildConfirmationText, mockSendText } from '@/lib/twilio-mock';
import { buildInquiryEmail, mockSendEmail } from '@/lib/mailer-mock';

export async function GET() {
  return NextResponse.json(db.getAllInquiries());
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, phone, email, event_type, event_date, how_they_heard } = body;
  if (!name?.trim() || !phone?.trim() || !email?.trim() || !event_type || !event_date || !how_they_heard) {
    return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
  }
  const inquiry = db.insertInquiry({ name: name.trim(), phone: phone.trim(), email: email.trim(), event_type, event_date, how_they_heard });
  mockSendText(phone.trim(), buildConfirmationText(name.trim(), event_type));
  mockSendEmail(buildInquiryEmail({ name: name.trim(), phone: phone.trim(), email: email.trim(), event_type, event_date, how_they_heard }));
  return NextResponse.json({ success: true, inquiry }, { status: 201 });
}
