export function buildMapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildRouteUrl(origin: string, destination: string): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=driving`;
}

export function buildCalendarUrl(params: {
  title: string;
  startIso: string;
  endIso: string;
  location: string;
  details: string;
}): string {
  const url = new URL('https://calendar.google.com/calendar/render');
  url.searchParams.set('action', 'TEMPLATE');
  url.searchParams.set('text', params.title);
  url.searchParams.set('dates', `${params.startIso}/${params.endIso}`);
  url.searchParams.set('location', params.location);
  url.searchParams.set('details', params.details);
  url.searchParams.set('ctz', 'Asia/Kolkata');
  return url.toString();
}
