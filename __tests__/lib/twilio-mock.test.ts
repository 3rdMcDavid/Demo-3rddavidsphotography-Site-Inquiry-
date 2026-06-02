import { generateSid, buildConfirmationText } from '@/lib/twilio-mock';

describe('twilio-mock', () => {
  test('generateSid returns SM + 32 hex chars', () => {
    const sid = generateSid();
    expect(sid).toMatch(/^SM[0-9a-f]{32}$/);
  });

  test('generateSid is unique across 50 calls', () => {
    const sids = new Set(Array.from({ length: 50 }, () => generateSid()));
    expect(sids.size).toBe(50);
  });

  test('buildConfirmationText includes name, event type, and "3rdDavids Photography"', () => {
    const text = buildConfirmationText('Jane Doe', 'Wedding');
    expect(text).toContain('Jane Doe');
    expect(text).toContain('Wedding');
    expect(text).toContain('3rdDavids Photography');
  });
});
