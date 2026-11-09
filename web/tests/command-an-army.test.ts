/** V1.1 测试：Star Limit 计算 + Army Fail Rule Tree + Redeem First（Release §50/§51 DoD）。 */
import { describe, it, expect } from 'vitest';
import { evaluateStarLimit } from '../src/lib/tools/star-limit';
import { diagnose } from '../src/lib/diagnosis/army-fail';
import { codes, redeemFirstRecommendation, redeemNextStep } from '../src/data/games/command-an-army/codes';
import { NEXT_CHECK_META } from '../src/lib/diagnosis/army-fail';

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
    const patches: Partial<import('../src/lib/diagnosis/army-fail').ArmyFailInput>[] = [
      { overLimit: 'yes' }, { frontlineCollapsed: 'yes' }, { objectiveLost: 'yes' }, { engagementProblem: 'yes' },
    ];
    for (const patch of patches) {
      const r = diagnose({ ...none, ...patch });
      expect(r.checks.length).toBeGreaterThan(0);
      expect(r.basedOn?.answer).toBe('yes');
    }
  });
});

describe('What Should I Redeem First?（§13，禁止猜测）', () => {
  it('返回最高 reported 奖励（ROME 3,000 Gems，2026-11-09 复核窗口）', () => {
    const r = redeemFirstRecommendation();
    expect(r.kind).toBe('reported_max');
    if (r.kind !== 'reported_max') throw new Error('expected reported_max');
    expect(r.reward).toBe('3,000 Gems');
    expect(r.codes.length).toBeGreaterThanOrEqual(1);
    expect(r.codes).toContain('ROME');
  });
  it('带争议标注的奖励（credits / SORRY）不参与最大奖励判定', () => {
    const r = redeemFirstRecommendation();
    if (r.kind !== 'reported_max') throw new Error('expected reported_max');
    expect(r.codes).not.toContain('credits');
    expect(r.codes).not.toContain('SORRY');
  });
  it('混合单位奖励（Gems + Skill Crystals）不可比，不参与数值排序（非伪精确）', () => {
    const r = redeemFirstRecommendation();
    if (r.kind !== 'reported_max') throw new Error('expected reported_max');
    expect(r.reward).toBe('3,000 Gems');
    expect(r.codes).not.toContain('MONGOLS');
    expect(r.codes).not.toContain('UPDATE3');
    expect(r.codes).not.toContain('LAESTRYGONIAN');
    expect(r.codes).not.toContain('HALLOWEEN'); // mixed-unit (Gems + Souls) stays excluded
  });
});

// ── V1.2 Experiment A：Codes → Decision Entry ──────────────────────────────
describe('redeemNextStep（方案 §10 确定性分流）', () => {
  it('资源奖励（Gems/Gold/Credits）→ Star Limit Calculator', () => {
    const c = codes.find((x) => x.code === 'RELEASE')!;
    const s = redeemNextStep(c);
    expect(s.kind).toBe('resource');
    if (s.kind === 'resource') expect(s.href).toBe('/games/command-an-army/tools/star-limit/');
  });

  it('奖励未知/缺失 → No recommendation + 方案原文兜底文案', () => {
    const c = codes.find((x) => x.reward === null)!;
    const s = redeemNextStep(c);
    expect(s.kind).toBe('unknown');
    expect(s.note).toBe('No reliable priority can be determined from the available evidence.');
  });

  it('当前码表全部落入 resource 或 unknown（无 unit 类奖励）', () => {
    for (const c of codes) {
      expect(['resource', 'unknown']).toContain(redeemNextStep(c).kind);
    }
  });
});

// ── V1.2 Evidence Chain：诊断 Next Check 全部挂证据等级 ─────────────────────
describe('NEXT_CHECK_META 证据链（方案 §4/§13）', () => {
  it('每个 Next Check 都有 evidenceLevel + evidenceNote', () => {
    for (const k of ['star_limit', 'frontline_coverage', 'objective_control', 'formation_command', 'insufficient'] as const) {
      expect(NEXT_CHECK_META[k].evidenceLevel).toBeTruthy();
      expect(NEXT_CHECK_META[k].evidenceNote.length).toBeGreaterThan(20);
    }
  });

  it('frontline/objective/formation 为 E5 Inference 并明示无可靠来源', () => {
    for (const k of ['frontline_coverage', 'objective_control', 'formation_command'] as const) {
      expect(NEXT_CHECK_META[k].evidenceLevel).toBe('E5');
      expect(NEXT_CHECK_META[k].evidenceNote).toMatch(/cannot currently be confirmed from reliable sources/);
    }
  });

  it('star_limit 为 E3 Corroborated', () => {
    expect(NEXT_CHECK_META.star_limit.evidenceLevel).toBe('E3');
  });
});
