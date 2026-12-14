import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getWebinarStatus, getOnDemandLink } from './webinarSchedule.ts';

const octoberWebinar = {
  date: 'Wednesday, Oct 21, 2026',
  endsAt: '2026-10-21T17:45:00Z',
  status: 'upcoming',
  link: '/register-webinar',
};

test('the completed 21 October webinar is on-demand on 14 December', () => {
  assert.equal(getWebinarStatus(octoberWebinar, Date.parse('2026-12-14T12:44:00Z')), 'on-demand');
});

test('future webinars automatically move after the scheduled end', () => {
  const future = { ...octoberWebinar, endsAt: '2027-01-21T17:45:00Z' };
  assert.equal(getWebinarStatus(future, Date.parse('2027-01-21T17:44:59Z')), 'upcoming');
  assert.equal(getWebinarStatus(future, Date.parse('2027-01-21T17:45:01Z')), 'on-demand');
});

test('date-only entries move after their scheduled day', () => {
  const future = { ...octoberWebinar, endsAt: undefined, date: 'Thursday, January 21, 2027' };
  assert.equal(getWebinarStatus(future, Date.parse('2027-01-21T23:59:00Z')), 'upcoming');
  assert.equal(getWebinarStatus(future, Date.parse('2027-01-22T00:00:00Z')), 'on-demand');
});

test('completed webinars do not send visitors to registration without a recording', () => {
  assert.equal(getOnDemandLink(octoberWebinar), undefined);
  assert.equal(getOnDemandLink({ ...octoberWebinar, onDemandLink: 'https://youtu.be/recording' }), 'https://youtu.be/recording');
  assert.equal(getOnDemandLink({ ...octoberWebinar, status: 'on-demand', link: '/on-demand-google-vids' }), '/on-demand-google-vids');
});