import * as crypto from 'crypto';

export function generateSid(): string {
  const hex = crypto.randomBytes(16).toString('hex'); // 32 hex chars
  return `SM${hex}`;
}

export function buildConfirmationText(name: string, eventType: string): string {
  return `Hi ${name}, thanks for reaching out about your ${eventType} session! I received your message and will be in touch within 24 hours. — 3rdDavids Photography`;
}

export function mockSendText(
  phone: string,
  message: string
): { sid: string } {
  const sid = generateSid();
  console.log(`[TWILIO MOCK] Sending to ${phone}: ${message} (sid: ${sid})`);
  return { sid };
}
