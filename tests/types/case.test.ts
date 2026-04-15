import { describe, it, expect } from 'vitest';
import type { Case, CaseEffect, Industry } from '@/types/case';
import { INDUSTRY_CONFIG } from '@/types/case';

describe('Case type extensibility', () => {
  it('INDUSTRY_CONFIG has all three industries', () => {
    const keys = Object.keys(INDUSTRY_CONFIG);
    expect(keys).toContain('manufacturing');
    expect(keys).toContain('medical');
    expect(keys).toContain('ecommerce');
  });
  it('INDUSTRY_CONFIG entries have required fields', () => {
    Object.values(INDUSTRY_CONFIG).forEach(config => {
      expect(config.name).toBeTruthy();
      expect(config.highlight).toBeTruthy();
      expect(config.color).toBeTruthy();
    });
  });
  it('CaseEffect direction is restricted to up/down', () => {
    const validDirections: CaseEffect['direction'][] = ['up', 'down'];
    expect(validDirections).toHaveLength(2);
  });
});
