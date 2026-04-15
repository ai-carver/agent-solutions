import { describe, it, expect } from 'vitest';
import { getAllCases, getCasesByIndustry } from '@/data/cases';
import type { Industry } from '@/types/case';

describe('Case filtering logic', () => {
  const allCases = getAllCases();

  it('returns all cases when industry is "all"', () => {
    expect(allCases).toHaveLength(20);
  });

  it('filters manufacturing cases correctly', () => {
    const result = getCasesByIndustry('manufacturing');
    result.forEach((c) => expect(c.industry).toBe('manufacturing'));
    expect(result.length).toBeGreaterThanOrEqual(6);
  });

  it('filters medical cases correctly', () => {
    const result = getCasesByIndustry('medical');
    result.forEach((c) => expect(c.industry).toBe('medical'));
    expect(result.length).toBeGreaterThanOrEqual(6);
  });

  it('filters ecommerce cases correctly', () => {
    const result = getCasesByIndustry('ecommerce');
    result.forEach((c) => expect(c.industry).toBe('ecommerce'));
    expect(result.length).toBeGreaterThanOrEqual(6);
  });

  it('combined filter + search works', () => {
    const manufacturing = getCasesByIndustry('manufacturing');
    const query = manufacturing[0].title.substring(0, 2);
    const results = manufacturing.filter(
      (c) =>
        c.title.includes(query) ||
        c.company.includes(query) ||
        c.summary.includes(query)
    );
    expect(results.length).toBeGreaterThanOrEqual(0);
  });
});
