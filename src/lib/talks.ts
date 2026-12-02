export function isTalkPublished(data: Record<string, unknown>) {
  return data.stato === 'pubblicato' && data.consensoOspite === true;
}

export function talkPath(slug: string) {
  return `/talks/${slug}`;
}

const dateFormatter = new Intl.DateTimeFormat('it-IT', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export function formatTalkDate(date: string) {
  return dateFormatter.format(new Date(date));
}
