import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { getLearnedFrom, validateHearAboutUs } from './hearAboutUs.ts';

describe('required referral source', () => {
  test('blocks submission without a selected source', () => {
    assert.notEqual(validateHearAboutUs(''), '');
    assert.equal(validateHearAboutUs('Google Search'), '');
  });
  test('accepts the Contact form AI assistant option', () => {
    assert.equal(validateHearAboutUs('Gemini / ChatGPT / Claude'), '');
    assert.deepEqual(getLearnedFrom('Gemini / ChatGPT / Claude', ''), ['Gemini / ChatGPT / Claude']);
  });
  test('sends a single source even after selection changes', () => {
    assert.deepEqual(getLearnedFrom('LinkedIn', 'Old other response'), ['LinkedIn']);
  });
  test('uses a specified Other response like Contact', () => {
    assert.deepEqual(getLearnedFrom('Other', '  A colleague  '), ['A colleague']);
  });
});