import { describe, expect, it } from 'vitest';
import {
  checkState,
  GATE_QUESTIONS,
  NEXT_CHECK_META,
  runGateChain,
  STATE_OPTIONS,
} from '../src/lib/progression/nmb-check';
import { NMB_FACTS } from '../src/data/games/narinig-mo-ba/facts';
import { NMB_SOURCES } from '../src/data/games/narinig-mo-ba/sources';

const STATES = STATE_OPTIONS.map((o) => o.id);

describe('NMB What Should I Check Next — 状态分流（方案 §7 Step 1）', () => {
  it('6 种当前状态全部有确定性路由（nothing_happens 除外，走 gate chain）', () => {
    for (const s of STATES) {
      const r = checkState(s);
      expect(r.nextCheck).toBeTruthy();
      expect(r.ruleId).toMatch(/^NMB-PROG-\d{3}$/);
    }
  });

  it.each([
    ['interaction_active', 'complete_interaction'],
    ['dialogue_unfinished', 'finish_dialogue'],
    ['dont_know_request', 'recheck_request'],
    ['task_done_no_change', 'check_transition'],
    ['think_missed', 'review_clues'],
  ] as const)('%s → %s', (state, expected) => {
    expect(checkState(state).nextCheck).toBe(expected);
  });

  it('直达路由的 basedOn 记录用户状态', () => {
    expect(checkState('interaction_active').basedOn[0]).toContain('customer interaction');
  });
});

describe('NMB gate chain（§7 Step 2：Nothing seems to happen）', () => {
  const yes = { interactionDone: 'yes' as const, dialogueDone: 'yes' as const, requestDone: 'yes' as const };

  it('三道 gate 全 yes → check_transition', () => {
    expect(runGateChain(yes).nextCheck).toBe('check_transition');
  });

  it.each([
    [{ ...yes, interactionDone: 'no' as const }, 'complete_interaction'],
    [{ ...yes, dialogueDone: 'no' as const }, 'finish_dialogue'],
    [{ ...yes, requestDone: 'no' as const }, 'recheck_request'],
  ])('gate 回答 no → 对应 Next Check', (input, expected) => {
    expect(runGateChain(input).nextCheck).toBe(expected);
  });

  it('任一 not_sure 且无 no → insufficient（三态语义：不排除也不定位）', () => {
    expect(runGateChain({ ...yes, dialogueDone: 'not_sure' }).nextCheck).toBe('insufficient');
    expect(runGateChain({ interactionDone: 'yes', dialogueDone: 'not_sure', requestDone: 'not_sure' }).nextCheck).toBe('insufficient');
  });

  it('规则优先级：第一道 no 决定结果（interaction > dialogue > request）', () => {
    const r = runGateChain({ interactionDone: 'no', dialogueDone: 'no', requestDone: 'yes' });
    expect(r.nextCheck).toBe('complete_interaction');
  });
});

describe('NMB Evidence Chain（§8/§21）', () => {
  it('每个 Next Check 都有完整元数据', () => {
    for (const k of Object.keys(NEXT_CHECK_META) as (keyof typeof NEXT_CHECK_META)[]) {
      const m = NEXT_CHECK_META[k];
      expect(m.title.length).toBeGreaterThan(3);
      expect(m.statement.length).toBeGreaterThan(20);
      expect(m.evidenceNote.length).toBeGreaterThan(20);
      expect(m.doesNotTellYou.length).toBeGreaterThan(10);
      expect(m.factIds.length).toBeGreaterThan(0);
    }
  });

  it('review_clues 为 E5 Inference 并明示推理属性', () => {
    expect(NEXT_CHECK_META.review_clues.evidenceLevel).toBe('E5');
    expect(NEXT_CHECK_META.review_clues.evidenceNote).toMatch(/Inference/);
  });

  it('规则引用的事实 ID 全部存在于 facts.ts，且来源存在于 sources.ts', () => {
    const factIds = new Set(NMB_FACTS.map((f) => f.id));
    const sourceIds = new Set(NMB_SOURCES.map((s) => s.id));
    for (const k of Object.keys(NEXT_CHECK_META) as (keyof typeof NEXT_CHECK_META)[]) {
      for (const fid of NEXT_CHECK_META[k].factIds) {
        expect(factIds.has(fid), `${k} → ${fid}`).toBe(true);
      }
    }
    for (const f of NMB_FACTS) {
      expect(sourceIds.has(f.sourceId), `${f.id} → ${f.sourceId}`).toBe(true);
      expect(['E1', 'E2', 'E3', 'E4', 'E5', 'unknown']).toContain(f.evidenceLevel);
    }
  });

  it('E1 事实只挂 Official/Developer 来源；Guide/Community 事实最高 E3（§25）', () => {
    const srcType = Object.fromEntries(NMB_SOURCES.map((s) => [s.id, s.sourceType]));
    for (const f of NMB_FACTS) {
      const st = srcType[f.sourceId];
      if (f.evidenceLevel === 'E1') {
        expect(['Official', 'Developer'], `${f.id} E1 来源类型`).toContain(st);
      }
      if (st === 'Guide' || st === 'Community') {
        expect(['E3', 'E4', 'E5'].includes(f.evidenceLevel), `${f.id} 第三方来源等级`).toBe(true);
      }
    }
  });

  it('关键版本事实存在：v1.1.1 softlock 修复为 E1', () => {
    const f = NMB_FACTS.find((x) => x.id === 'F04')!;
    expect(f.evidenceLevel).toBe('E1');
    expect(f.claim).toMatch(/softlock/i);
  });
});

describe('NMB 数据结构（§22-26）', () => {
  it('每个来源有完整字段', () => {
    for (const s of NMB_SOURCES) {
      expect(s.url).toMatch(/^https:\/\//);
      expect(s.lastChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(['Official', 'Developer', 'Guide', 'Community']).toContain(s.sourceType);
    }
  });

  it('gate 问题为 3 道（interaction/dialogue/request）', () => {
    expect(GATE_QUESTIONS.map((g) => g.id)).toEqual(['interactionDone', 'dialogueDone', 'requestDone']);
  });
});
