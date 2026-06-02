interface InquiryEmailData {
  name: string;
  phone: string;
  email: string;
  event_type: string;
  event_date: string;
  how_they_heard: string;
}

interface InquiryEmail {
  to: string;
  subject: string;
  body: string;
}

export function buildInquiryEmail(data: InquiryEmailData): InquiryEmail {
  const { name, phone, email, event_type, event_date, how_they_heard } = data;

  return {
    to: 'hello@3rddavidsphotography.com',
    subject: `New Inquiry — ${event_type} — ${name}`,
    body: [
      `New inquiry received from ${name}`,
      '',
      `Name:         ${name}`,
      `Phone:        ${phone}`,
      `Email:        ${email}`,
      `Event Type:   ${event_type}`,
      `Event Date:   ${event_date}`,
      `How They Heard: ${how_they_heard}`,
    ].join('\n'),
  };
}

export function mockSendEmail(email: InquiryEmail): { messageId: string } {
  const messageId = `mock-${Date.now()}`;
  console.log(
    `[MAILER MOCK] Sending email to ${email.to} — subject: "${email.subject}" (messageId: ${messageId})`
  );
  return { messageId };
}
