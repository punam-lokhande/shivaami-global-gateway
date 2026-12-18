import { test } from 'node:test';
import assert from 'node:assert/strict';
import { submitWebinarRegistration } from './webinarRegistration.ts';

const payload = {
  webinarname: 'DPDP Act: From Awareness to Compliance Readiness',
  webinardate: 'Tuesday, 15 December 2026',
  name: 'Integration Test', emailid: 'webinar-test@example.com',
  website: 'https://example.com', phonenumber: '1234567890',
  country: 'India', learned_from: ['Google Search'],
};

test('posts the webinar and contact fields to the exact supplied URL', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    assert.equal(url, 'https://portal-api.shiviom.com/store_webinar_registration/');
    assert.equal(options.method, 'POST');
    assert.equal(options.headers['Content-Type'], 'application/json');
    assert.deepEqual(JSON.parse(options.body), payload);
    return new Response('', { status: 201 });
  };
  try { await submitWebinarRegistration(payload); } finally { globalThis.fetch = original; }
});

test('rejects failed HTTP submissions instead of granting access', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => new Response('{}', { status: 400 });
  try { await assert.rejects(submitWebinarRegistration(payload)); } finally { globalThis.fetch = original; }
});

test('rejects an explicit unsuccessful API result', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => new Response('{"success":false}');
  try { await assert.rejects(submitWebinarRegistration(payload)); } finally { globalThis.fetch = original; }
});

test('network failures remain failures so the visitor can retry', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => { throw new TypeError('Failed to fetch'); };
  try { await assert.rejects(submitWebinarRegistration(payload)); } finally { globalThis.fetch = original; }
});
