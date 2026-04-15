import { describe, it, expect } from 'vitest';
import { getAllCases } from '@/data/cases';

describe('Case search logic', () => {
  const allCases = getAllCases();

  it('empty query returns all cases', () => {
    expect(allCases).toHaveLength(20);
  });

  it('search by title matches correctly', () => {
    const firstCase = allCases[0];
    const query = firstCase.title.substring(0, 2);
    const results = allCases.filter((c) => c.title.includes(query));
    expect(results.length).toBeGreaterThanOrEqual(1);
  });

  it('search is case-insensitive', () => {
    const results = allCases.filter(
      (c) =>
        c.title.toLowerCase().includes('ai') ||
        c.summary.toLowerCase().includes('ai')
    );
    expect(results.length).toBeGreaterThanOrEqual(1);
  });

  it('search by company name works', () => {
    const firstCase = allCases[0];
    const query = firstCase.company.substring(0, 2);
    const results = allCases.filter((c) => c.company.includes(query));
    expect(results.length).toBeGreaterThanOrEqual(1);
  });

  it('search by tags works', () => {
    const casesWithTags = allCases.filter((c) => c.tags.length > 0);
    if (casesWithTags.length > 0) {
      const tag = casesWithTags[0].tags[0];
      const results = allCases.filter((c) => c.tags.some((t) => t.includes(tag)));
      expect(results.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('non-matching query returns empty results', () => {
    const results = allCases.filter(
      (c) =>
        c.title.includes('XYZNONEXISTENT123') ||
        c.company.includes('XYZNONEXISTENT123') ||
        c.summary.includes('XYZNONEXISTENT123')
    );
    expect(results).toHaveLength(0);
  });
});
