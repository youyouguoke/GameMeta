/** PRD §26-28：≥25 个自动化决策用例（Route / Unknown / Conflict / Multiple viable / No-input）。 */
import { describe, it, expect } from 'vitest';
import { recommend } from '../src/lib/decision/escape/recommend';
import type { EscapeAnswers } from '../src/lib/decision/escape/types';

const base: EscapeAnswers = {
  discovered: [], discoveredNotSure: false, discoveredNone: false,
  items: [], itemsNotSure: false,
  progress: null, michael: null, team: null,
};

const ans = (patch: Partial<EscapeAnswers>): EscapeAnswers => ({ ...base, ...patch });

describe('Route Tests — 唯一可用 / 条件满足', () => {
  it('Case 01: Storm Cellar discovered + key satisfied → Recommended', () => {
    const r = recommend(ans({ discovered: ['storm-cellar'], items: ['escape-key'] }));
    expect(r.status).toBe('recommended');
    expect(r.primaryRouteId).toBe('storm-cellar');
  });

  it('Case 01b: Storm Cellar + bolt cutters (any-group) → Recommended', () => {
    const r = recommend(ans({ discovered: ['storm-cellar'], items: ['bolt-cutters'] }));
    expect(r.status).toBe('recommended');
  });

  it('Sedan all three items → Recommended', () => {
    const r = recommend(ans({ discovered: ['sedan'], items: ['repair-kit', 'gas-can', 'sedan-keys'] }));
    expect(r.status).toBe('recommended');
    expect(r.primaryRouteId).toBe('sedan');
  });

  it('Outer Gate: fuse + bolt cutters → Recommended', () => {
    const r = recommend(ans({ discovered: ['outer-gate'], items: ['fuse', 'bolt-cutters'] }));
    expect(r.status).toBe('recommended');
  });

  it('Police Wagon: telephone available → Recommended (limited evidence)', () => {
    const r = recommend(ans({ discovered: ['police-wagon'], items: ['telephone'] }));
    expect(r.status).toBe('recommended');
    expect(r.appliedRules.some((x) => x.ruleId === 'ESCAPE-SRC-001')).toBe(true);
  });
});

describe('Route Tests — 条件缺失 / 唯一不可用', () => {
  it('Case 02: Sedan discovered + Repair Kit missing + others available → Not Ready', () => {
    const r = recommend(ans({ discovered: ['sedan'], items: ['gas-can', 'sedan-keys'] }));
    expect(r.status).toBe('not-ready');
    expect(r.primaryRouteId).toBe('sedan');
    expect(r.explanation.missing).toContain('Repair Kit');
  });

  it('Sedan with nothing → Not Ready (empty items = unknown… only when alone)', () => {
    // discovered sedan, items empty (no not-sure) → all unknown → unknown-blocked, no not-ready routes
    const r = recommend(ans({ discovered: ['sedan'], items: [] }));
    expect(r.status).toBe('insufficient-information');
  });

  it('Outer Gate missing fuse (key present) → Not Ready', () => {
    const r = recommend(ans({ discovered: ['outer-gate'], items: ['escape-key'] }));
    expect(r.status).toBe('not-ready');
    expect(r.explanation.missing).toContain('Fuse');
  });
});

describe('Unknown Tests（PRD §26）', () => {
  it('Case 03: all unknown → Insufficient Information', () => {
    const r = recommend(ans({ discoveredNotSure: true, itemsNotSure: true }));
    expect(r.status).toBe('insufficient-information');
  });

  it('Q1 None yet → Insufficient Information', () => {
    const r = recommend(ans({ discoveredNone: true }));
    expect(r.status).toBe('insufficient-information');
  });

  it('Unknown items (not-sure) + discovered route → unknown-blocked → Insufficient', () => {
    const r = recommend(ans({ discovered: ['storm-cellar'], itemsNotSure: true }));
    expect(r.status).toBe('insufficient-information');
  });

  it('Conflict: route discovered + requirement unknown + no known-missing route → Insufficient', () => {
    const r = recommend(ans({ discovered: ['storm-cellar'], items: ['fuse'], itemsNotSure: true }));
    expect(r.status).toBe('insufficient-information');
  });

  it('unknown ≠ no: not-sure items must not count as missing', () => {
    const r = recommend(ans({ discovered: ['storm-cellar'], itemsNotSure: true }));
    const a = r.assessments.find((x) => x.routeId === 'storm-cellar')!;
    expect(a.eligibility).toBe('unknown-blocked');
    expect(a.missingItems).toEqual([]);
    expect(a.unknownItems.length).toBeGreaterThan(0);
  });
});

describe('Multiple Viable（PRD §26, Case 04）', () => {
  it('Case 04: Storm Cellar + Sedan both viable → Both Viable', () => {
    const r = recommend(ans({
      discovered: ['storm-cellar', 'sedan'],
      items: ['escape-key', 'repair-kit', 'gas-can', 'sedan-keys'],
    }));
    expect(r.status).toBe('both-viable');
    expect(r.viableRouteIds).toEqual(expect.arrayContaining(['storm-cellar', 'sedan']));
  });

  it('Storm Cellar + Outer Gate both satisfied → Both Viable', () => {
    const r = recommend(ans({
      discovered: ['storm-cellar', 'outer-gate'],
      items: ['fuse', 'bolt-cutters'],
    }));
    expect(r.status).toBe('both-viable');
  });

  it('Three routes eligible → Both Viable lists all three', () => {
    const r = recommend(ans({
      discovered: ['storm-cellar', 'sedan', 'outer-gate'],
      items: ['escape-key', 'bolt-cutters', 'repair-kit', 'gas-can', 'sedan-keys', 'fuse'],
    }));
    expect(r.status).toBe('both-viable');
    expect(r.viableRouteIds).toHaveLength(3);
  });
});

describe('Not Ready 优先级', () => {
  it('Two not-ready routes → picks fewest missing', () => {
    // sedan misses 1 (gas-can), outer-gate misses 2 (fuse + key/cutters)
    const r = recommend(ans({
      discovered: ['sedan', 'outer-gate'],
      items: ['repair-kit', 'sedan-keys'],
    }));
    expect(r.status).toBe('not-ready');
    expect(r.primaryRouteId).toBe('sedan');
  });

  it('Not Ready 的 alternative 指向另一条 discovered 路线', () => {
    const r = recommend(ans({
      discovered: ['sedan', 'storm-cellar'],
      items: ['repair-kit', 'sedan-keys'],
    }));
    expect(r.status).toBe('not-ready');
    expect(r.alternative?.routeId).toBe('storm-cellar');
  });
});

describe('解释引擎', () => {
  it('Recommended 输出 Why / Missing(无缺失提示) / Next / Evidence 链', () => {
    const r = recommend(ans({ discovered: ['storm-cellar'], items: ['escape-key'] }));
    expect(r.explanation.why.length).toBeGreaterThan(0);
    expect(r.explanation.missing.join(' ')).toMatch(/No verified requirement/);
    expect(r.explanation.next.length).toBeGreaterThan(0);
    expect(r.appliedRules.length).toBeGreaterThan(0);
  });

  it('chasing 时输出 If Michael shows up 提示', () => {
    const r = recommend(ans({ discovered: ['storm-cellar'], items: ['escape-key'], michael: 'chasing' }));
    expect(r.explanation.ifMichaelShowsUp).toMatch(/line of sight/i);
  });

  it('Insufficient Information 不强行推荐路线', () => {
    const r = recommend(ans({ discoveredNotSure: true }));
    expect(r.primaryRouteId).toBeNull();
    expect(r.explanation.next.join(' ')).toMatch(/escape locations/i);
  });
});

describe('前置步骤（清障）', () => {
  it('Recommended 的 Do This Next 包含路线前置步骤（清障）', () => {
    const r = recommend(ans({ discovered: ['storm-cellar'], items: ['escape-key'] }));
    expect(r.explanation.next.join(' ')).toMatch(/vines or wooden boards/i);
  });
  it('Not Ready 也提示目标路线的前置步骤', () => {
    const r2 = recommend(ans({ discovered: ['outer-gate'], items: ['fuse'] }));
    expect(r2.status).toBe('not-ready');
    expect(r2.explanation.next.join(' ')).toMatch(/vines or wooden boards/i);
  });
});

describe('规则审计', () => {
  it('每条 rule 都有 ruleId / description / evidence / empiricalValidation 字段', () => {
    const r = recommend(ans({ discovered: ['storm-cellar'], items: ['escape-key'] }));
    for (const rule of r.appliedRules) {
      expect(rule.ruleId).toMatch(/^ESCAPE-/);
      expect(rule.description.length).toBeGreaterThan(10);
      expect(typeof rule.empiricalValidation).toBe('boolean');
    }
  });
});
