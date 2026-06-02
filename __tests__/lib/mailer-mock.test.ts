import { buildInquiryEmail } from '@/lib/mailer-mock';

describe('mailer-mock', () => {
  const data = {
    name: 'John Smith',
    phone: '+1 (555) 111-2222',
    email: 'john@example.com',
    event_type: 'Engagement',
    event_date: '2026-07-04',
    how_they_heard: 'Referral',
  };

  test('buildInquiryEmail subject contains event type and name', () => {
    const result = buildInquiryEmail(data);
    expect(result.subject).toContain('Engagement');
    expect(result.subject).toContain('John Smith');
  });

  test('buildInquiryEmail body contains all fields (phone, email, date)', () => {
    const result = buildInquiryEmail(data);
    expect(result.body).toContain('+1 (555) 111-2222');
    expect(result.body).toContain('john@example.com');
    expect(result.body).toContain('2026-07-04');
  });
});
