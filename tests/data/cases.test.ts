import { describe, it, expect } from 'vitest';
import { getAllCases, getCaseBySlug, getAllCaseSlugs, getCasesByIndustry } from '@/data/cases';

describe('Seed cases data integrity', () => {
  it('has exactly 20 cases', () => {
    expect(getAllCases()).toHaveLength(20);
  });
  it('has correct industry distribution', () => {
    const cases = getAllCases();
    const manufacturing = cases.filter(c => c.industry === 'manufacturing');
    const medical = cases.filter(c => c.industry === 'medical');
    const ecommerce = cases.filter(c => c.industry === 'ecommerce');
    expect(manufacturing.length).toBeGreaterThanOrEqual(6);
    expect(medical.length).toBeGreaterThanOrEqual(6);
    expect(ecommerce.length).toBeGreaterThanOrEqual(6);
  });
  it('each case has all required fields', () => {
    const cases = getAllCases();
    cases.forEach(c => {
      expect(c.slug).toBeTruthy();
      expect(c.title).toBeTruthy();
      expect(c.company).toBeTruthy();
      expect(['manufacturing', 'medical', 'ecommerce']).toContain(c.industry);
      expect(c.industryName).toBeTruthy();
      expect(c.summary).toBeTruthy();
      expect(c.background).toBeTruthy();
      expect(c.painPoints.length).toBeGreaterThan(0);
      expect(c.solution).toBeTruthy();
      expect(c.effects.length).toBeGreaterThan(0);
      expect(c.timeline).toBeTruthy();
      expect(c.tags.length).toBeGreaterThan(0);
      expect(c.createdAt).toBeTruthy();
    });
  });
  it('getCaseBySlug returns correct case', () => {
    const cases = getAllCases();
    const first = cases[0];
    expect(getCaseBySlug(first.slug)).toEqual(first);
  });
  it('getCaseBySlug returns undefined for invalid slug', () => {
    expect(getCaseBySlug('nonexistent')).toBeUndefined();
  });
  it('getCasesByIndustry filters correctly', () => {
    const mfg = getCasesByIndustry('manufacturing');
    mfg.forEach(c => expect(c.industry).toBe('manufacturing'));
    const med = getCasesByIndustry('medical');
    med.forEach(c => expect(c.industry).toBe('medical'));
    const ecom = getCasesByIndustry('ecommerce');
    ecom.forEach(c => expect(c.industry).toBe('ecommerce'));
  });
  it('all slugs are unique', () => {
    const slugs = getAllCaseSlugs();
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
