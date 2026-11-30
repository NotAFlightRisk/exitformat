import {
  categories,
  changelog,
  formats,
  migration,
  migrations,
  services
} from '#lib/server/directory.ts';
import { categoryCards, changeView, migrationCard, serviceCard } from '#lib/server/views.ts';
import { site } from '#lib/site.ts';

const few = 6;

// big names people tend to leave, each paired with an open or cheaper app that reads it well
const popular = [
  ['1password', 'bitwarden'],
  ['lastpass', 'proton-pass'],
  ['google-authenticator', 'ente-auth'],
  ['evernote', 'obsidian'],
  ['google-photos', 'ente-photos'],
  ['google-drive', 'proton-drive']
];

function picked([source, destination]: string[]) {
  const found = migration(source, destination);
  if (!found) throw new Error(`No move guide from ${source} to ${destination} for the home page`);
  return migrationCard(found);
}

export const load = () => ({
  meta: { title: `${site.name} - ${site.tagline.slice(0, -1)}`, description: site.description },
  counts: {
    categories: categories().length,
    services: services().length,
    formats: formats().length,
    migrations: migrations().length
  },
  categories: categoryCards(),
  popular: popular.map(picked),
  recent: services()
    .toSorted((a, b) => b.verification.checked_at.localeCompare(a.verification.checked_at))
    .slice(0, few)
    .map(serviceCard),
  changes: changelog().slice(0, few).map(changeView)
});
