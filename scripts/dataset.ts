import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { parse } from 'yaml';
import {
  deployments,
  methods,
  platforms,
  statuses,
  type ExportOption,
  type ImportOption,
  type Service
} from '#lib/data/types.ts';
import { categories, category, formats, services } from '#lib/server/directory.ts';
import { absolute, dataset, doiUrl, href, site } from '#lib/site.ts';

type Cell = string | boolean | string[] | undefined;
type Option = { service: Service; option: ExportOption | ImportOption };

const out = 'dataset';

const cell = (value: Cell) => {
  const text = Array.isArray(value) ? value.join('; ') : String(value ?? '');
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};

function table<T>(
  file: string,
  row: string,
  rows: T[],
  columns: Record<string, (item: T) => Cell>
) {
  const lines = [
    Object.keys(columns),
    ...rows.map((item) => Object.values(columns).map((get) => get(item)))
  ];
  writeFileSync(
    `${out}/${file}.csv`,
    lines.map((line) => line.map(cell).join(',')).join('\n') + '\n'
  );
  return { file, row, rows: rows.length, columns: Object.keys(columns) };
}

// an option's data ids, in the words its service's category uses for them
const kinds = ({ service, option }: Option, list: keyof ExportOption['data']) =>
  (option.data?.[list] ?? []).map((id) => category(service.category)!.data[id]);

const ways = (pick: (service: Service) => (ExportOption | ImportOption)[]) =>
  services().flatMap((service) => pick(service).map((option) => ({ service, option })));

const way = {
  service: ({ service }: Option) => service.id,
  id: ({ option }: Option) => option.id,
  name: ({ option }: Option) => option.name,
  method: ({ option }: Option) => methods[option.method],
  formats: ({ option }: Option) => option.formats
};

const scope = {
  included: (item: Option) => kinds(item, 'included'),
  excluded: (item: Option) => kinds(item, 'excluded'),
  unknown: (item: Option) => kinds(item, 'unknown'),
  docs: ({ option }: Option) => option.docs
};

rmSync(out, { recursive: true, force: true });
mkdirSync(out);

const tables = [
  table(
    'exports',
    'A way to get your data out of a service',
    ways((service) => service.export),
    {
      ...way,
      ...scope
    }
  ),
  table(
    'imports',
    'A way to bring data into a service',
    ways((service) => service.import),
    {
      ...way,
      from: ({ option }) => ('from' in option ? option.from : []),
      ...scope
    }
  ),
  table('services', 'An app or online service', services(), {
    id: (service) => service.id,
    name: (service) => service.name,
    category: (service) => service.category,
    description: (service) => service.description,
    website: (service) => service.website,
    deployment: (service) => deployments[service.deployment],
    platforms: (service) => service.platforms.map((id) => platforms[id]),
    source: (service) => service.source,
    verification: (service) => statuses[service.verification.status],
    checked: (service) => service.verification.checked_at,
    url: (service) => absolute(href.service(service.category, service.id))
  }),
  table('formats', 'A file format that something exports or imports', formats(), {
    id: (format) => format.id,
    name: (format) => format.name,
    extensions: (format) => format.extensions,
    standard: (format) => format.standard,
    owner: (format) => format.owner,
    based_on: (format) => format.based_on,
    description: (format) => format.description,
    spec: (format) => format.spec,
    url: (format) => absolute(href.format(format.id))
  }),
  table('categories', 'A kind of app, and the data its apps hold', categories(), {
    id: (found) => found.id,
    name: (found) => found.name,
    description: (found) => found.description,
    data: (found) => Object.values(found.data),
    url: (found) => absolute(href.category(found.id))
  })
];

const { keywords } = parse(readFileSync('CITATION.cff', 'utf8'));
const total = tables.reduce((sum, { rows }) => sum + rows, 0);
const size = total < 1000 ? 'n<1K' : total < 10000 ? '1K<n<10K' : '10K<n<100K';
const configs = tables.flatMap(({ file }, index) => [
  `  - config_name: ${file}`,
  `    data_files: ${file}.csv`,
  ...(index ? [] : ['    default: true'])
]);
const files = tables.map(
  ({ file, row, columns }) =>
    `| \`${file}.csv\` | ${row} | ${columns.map((name) => `\`${name}\``).join(', ')} |`
);

const card = `---
license: cc-by-4.0
pretty_name: ${site.name}
language: [en]
tags: ${JSON.stringify(keywords)}
size_categories: [${size}]
configs:
${configs.join('\n')}
---

# ${site.name}

How to get your data out of ${services().length} apps and online services, what formats you get, what comes with it and what gets left behind, plus what each app can import. It's the data behind [exitformat.peng.ly](${site.url}).

- Site: ${site.url}
- Source: ${site.repo}
- DOI: [${dataset.doi}](${doiUrl})

## Files

| File | One row is | Columns |
| --- | --- | --- |
${files.join('\n')}

Lists in a cell are split with \`; \`. \`service\`, \`category\`, \`formats\` and \`from\` are the \`id\`s in \`services.csv\`, \`categories.csv\` and \`formats.csv\`. A format with \`standard\` set is an open one, rather than one app's own. The steps for each export aren't in here, they're on its service's page (the \`url\` in \`services.csv\`).

## Updates

Hugging Face gets a new copy with every release of the site, and Zenodo once a month.

## Licence and citing

The data's [${dataset.licence.name}](${dataset.licence.url}), so use it for anything, as long as you credit Exit Format (${site.url}), link to the licence and say if you changed anything. The code that builds the site is MIT. To cite it, use the DOI, [${dataset.doi}](${doiUrl}), which always points at the latest version.
`;

writeFileSync(`${out}/README.md`, card);
console.log(`${total} rows in ${tables.length} files, written to ${out}/`);
