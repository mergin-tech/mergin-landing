import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkDbHealth,
  createWaitlistDb,
  hashClientIp,
  saveWaitlistSignup,
  waitlistPayloadSchema,
} from './waitlistStore.ts';

test('waitlistPayloadSchema validates and normalizes valid input', () => {
  const parsed = waitlistPayloadSchema.safeParse({
    name: '  Maya Chen  ',
    email: '  Maya@Northstar.Example  ',
    businessName: '  Northstar Creative ',
  });
  assert.equal(parsed.success, true);
  if (parsed.success) {
    assert.equal(parsed.data.email, 'maya@northstar.example');
    assert.equal(parsed.data.name, 'Maya Chen');
    assert.equal(parsed.data.businessName, 'Northstar Creative');
  }
});

test('waitlistPayloadSchema rejects invalid email and filled honeypot', () => {
  const badEmail = waitlistPayloadSchema.safeParse({ email: 'not-an-email' });
  assert.equal(badEmail.success, false);

  const botAttempt = waitlistPayloadSchema.safeParse({
    email: 'bot@example.com',
    website: 'https://spam.example',
  });
  assert.equal(botAttempt.success, false);
});

test('saveWaitlistSignup persists and handles duplicate emails gracefully', () => {
  const db = createWaitlistDb(':memory:');
  assert.equal(checkDbHealth(db), true);

  const parsed = waitlistPayloadSchema.parse({
    name: 'Alex Rivera',
    email: 'Alex@Studio.Example',
    businessName: 'Studio Rivera',
  });

  const first = saveWaitlistSignup(db, parsed, hashClientIp('127.0.0.1'));
  assert.equal(first.status, 'created');

  const second = saveWaitlistSignup(db, parsed, hashClientIp('127.0.0.1'));
  assert.equal(second.status, 'already_registered');

  const countRow = db
    .prepare('SELECT COUNT(*) AS total FROM waitlist_signups')
    .get() as { total: number };
  assert.equal(countRow.total, 1);

  db.close();
});
