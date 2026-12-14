export type ScheduledWebinar = {
  date: string;
  status: string;
  endsAt?: string;
  link: string;
  onDemandLink?: string;
};

export function getWebinarStatus(webinar: ScheduledWebinar, now = Date.now()) {
  if (webinar.status === 'on-demand') return 'on-demand';
  // Older entries use a display date: keep them upcoming through that UTC day.
  const end = webinar.endsAt
    ? Date.parse(webinar.endsAt)
    : Date.parse(`${webinar.date} 23:59:59 GMT`);
  return Number.isFinite(end) && now > end ? 'on-demand' : 'upcoming';
}

export function getOnDemandLink(webinar: ScheduledWebinar) {
  return webinar.onDemandLink || (webinar.status === 'on-demand' ? webinar.link : undefined);
}