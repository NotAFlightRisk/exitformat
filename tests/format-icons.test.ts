import { describe, expect, it } from 'vitest';
import { loadSources, toDirectory } from '#lib/data/load.ts';
import { formatMark, markFor, viewBox } from '#lib/format-icons.ts';

describe('markFor', () => {
  const mark = (...extensions: string[]) => markFor({ id: 'whatever', extensions });

  it('gives files of the same kind the same mark', () => {
    expect(mark('.csv')).toBe('table');
    expect(mark('.xlsx')).toBe('table');
    expect(mark('.json')).toBe('json');
  });

  it('goes by the first extension it knows', () => {
    expect(mark('.md', '.markdown')).toBe('markdown');
    expect(mark('.backup', '.html')).toBe('html');
  });

  it('has nothing for an extension it has never heard of, or none at all', () => {
    expect(mark('.bear2bk')).toBeNull();
    expect(mark()).toBeNull();
  });

  it('draws a format with no extension by its id', () => {
    expect(markFor({ id: 'files', extensions: [] })).toBe('folder');
    expect(markFor({ id: 'photos-and-videos', extensions: [] })).toBe('media');
    expect(markFor({ id: 'music-files', extensions: [] })).toBe('audio');
  });

  // the plain square still covers one without, but it's easy to miss adding a format here
  it('has a mark for every open format in the directory', () => {
    const { formats } = toDirectory(loadSources('data'), new Date());
    const bare = formats
      .filter((format) => format.standard && !markFor(format))
      .map(({ id }) => id);
    expect(bare).toEqual([]);
  });
});

describe('viewBox', () => {
  it('leaves a drawing its own box and gives a logo room round it', () => {
    expect(viewBox(formatMark('table'))).toBe('0 0 16 16');
    expect(viewBox(formatMark('markdown'))).toBe('-2 -2 28 28');
  });
});
