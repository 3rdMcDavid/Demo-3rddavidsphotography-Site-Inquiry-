import { createDb } from '@/lib/db';

describe('db', () => {
  let db: ReturnType<typeof createDb>;

  beforeEach(() => {
    db = createDb(':memory:');
  });

  test('getAllInquiries returns empty array on fresh db', () => {
    expect(db.getAllInquiries()).toEqual([]);
  });

  test('insertInquiry saves and returns the inquiry with id=1, status="new"', () => {
    const inquiry = db.insertInquiry({
      name: 'Test User',
      phone: '+1 (555) 000-0001',
      email: 'test@example.com',
      event_type: 'Portrait',
      event_date: '2026-09-01',
      how_they_heard: 'Google',
    });
    expect(inquiry.id).toBe(1);
    expect(inquiry.status).toBe('new');
    expect(inquiry.name).toBe('Test User');
    expect(inquiry.email).toBe('test@example.com');
    expect(typeof inquiry.created_at).toBe('string');
  });

  test('markContacted updates status to "contacted"', () => {
    const inquiry = db.insertInquiry({
      name: 'Test User',
      phone: '+1 (555) 000-0001',
      email: 'test@example.com',
      event_type: 'Portrait',
      event_date: '2026-09-01',
      how_they_heard: 'Google',
    });
    db.markContacted(inquiry.id);
    const all = db.getAllInquiries();
    expect(all[0].status).toBe('contacted');
  });

  test('seed populates one demo inquiry (Sarah Mitchell)', () => {
    db.seed();
    const all = db.getAllInquiries();
    expect(all).toHaveLength(1);
    expect(all[0].name).toBe('Sarah Mitchell');
  });

  test('getAllInquiries returns newest first', () => {
    db.insertInquiry({
      name: 'First User',
      phone: '+1 (555) 000-0001',
      email: 'first@example.com',
      event_type: 'Portrait',
      event_date: '2026-09-01',
      how_they_heard: 'Google',
    });
    db.insertInquiry({
      name: 'Second User',
      phone: '+1 (555) 000-0002',
      email: 'second@example.com',
      event_type: 'Wedding',
      event_date: '2026-10-01',
      how_they_heard: 'Instagram',
    });
    const all = db.getAllInquiries();
    expect(all[0].name).toBe('Second User');
    expect(all[1].name).toBe('First User');
  });
});
