// one path per category on Icon.svelte's 16px grid, and the rest make do with initials
const icons: Record<string, string> = {
  // a padlock with a code in it
  '2fa':
    'M2.5 7.25H13.5V14.5H2.5ZM5 7.25V5a3 3 0 0 1 6 0V7.25M5.25 10.875h0M8 10.875h0M10.75 10.875h0',
  // a page with its corner folded down, written on
  notes:
    'M3.25 1.5H9.75L12.75 4.5V14.5H3.25ZM9.75 1.5V4.5H12.75M5.75 7H10.25M5.75 9.5H10.25M5.75 12H8.5',
  // a key, at a jaunty angle
  'password-managers':
    'M5.5 7.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM7.625 8.375 13.5 2.5M11.5 4.5 13.5 6.5M9.5 6.5 11 8',
  // a cloud, the usual fluffy sort
  'cloud-storage': 'M4.5 12.25a2.75 2.75 0 0 1-.25-5.5a3.75 3.75 0 0 1 7.25-.5a3 3 0 0 1 .25 6Z',
  // a snap of some hills, sun out for once
  photos:
    'M1.75 2.75H14.25V13.25H1.75ZM1.75 12 5.75 8 9.75 12M8.5 10.75 10.75 8.5 14.25 12M9.5 5.5a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0-2.5 0',
  // two notes holding hands
  music:
    'M2.75 12.25a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0ZM10.25 10.75a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0ZM6.25 12.25V4L13.75 2.5V10.75',
  // a couple of sparkles, as the law now requires of anything AI
  'ai-chatbots':
    'M6.5 4.5Q7.25 8.75 11.5 9.5Q7.25 10.25 6.5 14.5Q5.75 10.25 1.5 9.5Q5.75 8.75 6.5 4.5ZM12 1.5Q12.4 3.6 14.5 4Q12.4 4.4 12 6.5Q11.6 4.4 9.5 4Q11.6 3.6 12 1.5Z',
  // a speech bubble, everyone talking at once
  'social-media':
    'M2.25 2.75H13.75V10.75H7.25L4.25 13.5V10.75H2.25ZM5.25 6.75h0M8 6.75h0M10.75 6.75h0',
  // a book with its ribbon in, so you don't lose your place
  books:
    'M3.25 2.75A1.25 1.25 0 0 1 4.5 1.5H12.75V12.5H4.5A1.25 1.25 0 0 0 3.25 13.75ZM3.25 13.75A1.25 1.25 0 0 0 4.5 15H12.75V12.5M9.25 1.5V6.5L10.5 5.25L11.75 6.5V1.5',
  // an envelope, sealed, hopefully not a bill
  email: 'M1.75 3.75H14.25V12.25H1.75ZM1.75 3.75 8 8.75 14.25 3.75',
  // two speech bubbles, one of them definitely left on read
  messaging:
    'M5.5 6.25H14.25V12.25H12.75V14.25L10.5 12.25H5.5ZM10.5 6.25V1.75H1.75V7.75H2.75V9.75L4.75 7.75H5.5',
  // a pulse, still a bit quick after the stairs
  fitness: 'M1.5 8.5H4.5L6.25 5.25L8.75 12.25L10.75 3.75L12.25 8.5H14.5',
  // a globe, as the web's a big old place
  browsers:
    'M8 1.75a6.25 6.25 0 1 0 0 12.5a6.25 6.25 0 1 0 0-12.5ZM1.75 8H14.25M8 1.75C6.25 3.5 5.25 5.6 5.25 8S6.25 12.5 8 14.25M8 1.75C9.75 3.5 10.75 5.6 10.75 8S9.75 12.5 8 14.25',
  // a telly with a play button on it, the international sign for one more episode
  video:
    'M3.25 3H12.75A1.5 1.5 0 0 1 14.25 4.5V11.5A1.5 1.5 0 0 1 12.75 13H3.25A1.5 1.5 0 0 1 1.75 11.5V4.5A1.5 1.5 0 0 1 3.25 3ZM6.75 5.75V10.25L10.5 8Z',
  // a hash sign, which is where every channel starts
  'team-chat': 'M6.75 2.25L5.25 13.75M11.25 2.25L9.75 13.75M2.75 5.75H13.5M2.25 10.25H13',
  // curly brackets round an arrow, which is all an API is if you squint
  'api-clients':
    'M5 2.5C3.75 2.5 3.75 3.25 3.75 4.25V6.5C3.75 7.4 3.25 8 2.25 8C3.25 8 3.75 8.6 3.75 9.5V11.75C3.75 12.75 3.75 13.5 5 13.5M11 2.5C12.25 2.5 12.25 3.25 12.25 4.25V6.5C12.25 7.4 12.75 8 13.75 8C12.75 8 12.25 8.6 12.25 9.5V11.75C12.25 12.75 12.25 13.5 11 13.5M6 8H10M8.5 6.5L10 8L8.5 9.5',
  // a clapperboard, since scribbling ratings on the back of cinema tickets never caught on
  'film-and-tv':
    'M2.25 7.25H13.75V12.25A1.25 1.25 0 0 1 12.5 13.5H3.5A1.25 1.25 0 0 1 2.25 12.25ZM2 5L13 2.5L13.45 4.5L2.45 7ZM5.5 4.2L6.5 6.08M9.5 3.3L10.5 5.17',
  // a folded map, which nobody has ever managed to fold back up
  maps: 'M1.75 3.75L5.5 2.25L10.5 3.75L14.25 2.25V12.25L10.5 13.75L5.5 12.25L1.75 13.75ZM5.5 2.25V12.25M10.5 3.75V13.75'
};

export const categoryIcon = (id: string): string | undefined => icons[id];
