/** V1.1 测试：Star Limit 计算 + Army Fail Rule Tree + Redeem First（Release §50/§51 DoD）。 */
import { describe, it, expect } from 'vitest';
import { evaluateStarLimit } from '../src/lib/tools/star-limit';
import { diagnose } from '../src/lib/diagnosis/army-fail';
import { redeemFirstRecommendation } from '../src/data/games/command-an-army/codes';

const none = { overLimit: 'no', frontlineCollapsed: 'no', objectiveLost: 'no', engagementProblem: 'no', stillUnsure: 'no' } as const;

describe('Star Limit Calculator（§16-19）', () => {
  it('total ≤ limit → valid + remaining', () => {
    const r = evaluateStarLimit(10, [3, 2, 3, 2]);
    expect(r.state).toBe('valid');
    expect(r.total).toBe(10);
    expect(r.remaining).toBe(0);
  });
  it('total < limit → valid + remaining', () => {
    const r = evaluateStarLimit(10, [3, 2]);
    expect(r.state).toBe('valid');
    expect(r.remaining).toBe(5);
  });
  it('total > limit → over_limit + overBy（11/10 → by 1）', () => {
    const r = evaluateStarLimit(10, [3, 3, 3, 2]);
    expect(r.state).toBe('over_limit');
    expect(r.overBy).toBe(1);
  });
  it('空单位 → empty（不报错）', () => {
    expect(evaluateStarLimit(10, []).state).toBe('empty');
  });
  it('忽略非法输入（NaN / 负数 → 0）', () => {
    const r = evaluateStarLimit(10, [NaN, -3, 3]);
    expect(r.total).toBe(3);
  });
  it('limit 非整数取整', () => {
    expect(evaluateStarLimit(10.9, [11]).state).toBe('over_limit');
  });
});

describe('Why Did My Army Fail?（§24-30）', () => {
  it('over_limit = yes → Star Limit 优先', () => {
    const r = diagnose({ ...none, overLimit: 'yes', frontlineCollapsed: 'yes' });
    expect(r.nextCheck).toBe('star_limit');
  });
  it('frontline 优先于 objective', () => {
    expect(diagnose({ ...none, frontlineCollapsed: 'yes', objectiveLost: 'yes' }).nextCheck).toBe('frontline_coverage');
  });
  it('objective 优先于 engagement', () => {
    expect(diagnose({ ...none, objectiveLost: 'yes', engagementProblem: 'yes' }).nextCheck).toBe('objective_control');
  });
  it('engagement → formation_command', () => {
    expect(diagnose({ ...none, engagementProblem: 'yes' }).nextCheck).toBe('formation_command');
  });
  it('全 no → insufficient（不硬判原因）', () => {
    const r = diagnose({ ...none });
    expect(r.nextCheck).toBe('insufficient');
    expect(r.checks).toEqual([]);
  });
  it('not sure 不视为 no 但也不足以定位 → 混合输入仍 insufficient', () => {
    const r = diagnose({ overLimit: 'not_sure', frontlineCollapsed: 'not_sure', objectiveLost: 'no', engagementProblem: 'no', stillUnsure: 'yes' });
    expect(r.nextCheck).toBe('insufficient');
    expect(r.basedOn?.question).toMatch(/still unsure/i);
  });
  it('每个分支带 checks 清单（可解释）', () => {
    for (const patch of [
      { overLimit: 'yes' }, { frontlineCollapsed: 'yes' }, { objectiveLost: 'yes' }, { engagementProblem: 'yes' },
    ]) {
      const r = diagnose({ ...none, ...patch });
      expect(r.checks.length).toBeGreaterThan(0);
      expect(r.basedOn?.answer).toBe('yes');
    }
  });
});

describe('What Should I Redeem First?（§13，禁止猜测）', () => {
  it('返回最高 reported 奖励（1,000 Gems，可能并列）', () => {
    const r = redeemFirstRecommendation();
    expect(r.kind).toBe('reported_max');
    expect(r.reward).toBe('1,000 Gems');
    expect(r.codes.length).toBeGreaterThanOrEqual(1);
    expect(r.codes).toContain('1MVISITS');
  });
  it('带争议标注的奖励（credits / SORRY）不参与最大奖励判定', () => {
    const r = redeemFirstRecommendation();
    expect(r.codes).not.toContain('credits');
    expect(r.codes).not.toContain('SORRY');
  });
});
