import { test } from 'node:test';
import assert from 'node:assert/strict';
import { submitTransferSubscription } from './transferSubscription.ts';

const payload = {
  name: 'test', contact: '12345678', emailid: 'test@shivaami.com',
  country: 'india', message: 'testing', learned_from: ['testing'],
};

test('posts all six transfer fields to the exact supplied endpoint', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    assert.equal(url, 'https://portal-api.shiviom.com/store_transfersubscription_registration/');
    assert.equal(options.method, 'POST');
    assert.equal(options.headers['Content-Type'], 'application/json');
    assert.deepEqual(JSON.parse(options.body), payload);
    return new Response('', { status: 201 });
  };
  try { await submitTransferSubscription(payload); } finally { globalThis.fetch = original; }
});

test('rejects HTTP, API and network failures so the form can retry', async () => {
  const original = globalThis.fetch;
  try {
    for (const response of [new Response('{}', { status: 400 }), new Response('{"success":false}'), new Response('{"status":"error"}')]) {
      globalThis.fetch = async () => response;
      await assert.rejects(submitTransferSubscription(payload));
    }
    globalThis.fetch = async () => { throw new TypeError('Failed to fetch'); };
    await assert.rejects(submitTransferSubscription(payload));
  } finally { globalThis.fetch = original; }
});