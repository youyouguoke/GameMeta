import { useEffect, useState } from 'react';
import {
  checkState,
  GATE_QUESTIONS,
  NEXT_CHECK_META,
  runGateChain,
  STATE_OPTIONS,
  type GateAnswer,
  type NmbNextCheck,
  type NmbResult,
  type NmbState,
} from '../../lib/progression/nmb-check';
import { ANALYTICS_EVENTS, track } from '../../lib/analytics';

type Step =
  | { kind: 'intro' }
  | { kind: 'state' }
  | { kind: 'gate'; index: number }
  | { kind: 'result'; result: NmbResult };

const GATE_IDS = ['interactionDone', 'dialogueDone', 'requestDone'] as const;

/**
 * What Should I Check Next?（V1.3 P0 旗舰 Tool）
 * Observation → Progression：报告当前状态 → 输出 NEXT CHECK（§8），不是"你的问题是X"。
 */
export default function WhatShouldICheckNext() {
  const [step, setStep] = useState<Step>({ kind: 'intro' });
  const [gateAnswers, setGateAnswers] = useState<Partial<Record<(typeof GATE_IDS)[number], GateAnswer>>>({});

  useEffect(() => {
    track(ANALYTICS_EVENTS.TOOL_VIEW, { game: 'narinig-mo-ba', tool: 'what-should-i-check-next' });
  }, []);

  const start = () => {
    setStep({ kind: 'state' });
    track(ANALYTICS_EVENTS.TOOL_START, { game: 'narinig-mo-ba', tool: 'what-should-i-check-next' });
  };

  const pickState = (state: NmbState) => {
    track(ANALYTICS_EVENTS.NMB_STUCK_REASON, { game: 'narinig-mo-ba', reason: state });
    if (state === 'nothing_happens') {
      setGateAnswers({});
      setStep({ kind: 'gate', index: 0 });
      return;
    }
    const result = checkState(state);
    finish(result);
  };

  const answerGate = (value: GateAnswer) => {
    const gate = (step as Extract<Step, { kind: 'gate' }>);
    const next = { ...gateAnswers, [GATE_IDS[gate.index]]: value };
    setGateAnswers(next);
    track(ANALYTICS_EVENTS.QUESTION_ANSWERED, {
      game: 'narinig-mo-ba', tool: 'what-should-i-check-next',
      question: GATE_IDS[gate.index], answer: value,
    });
    if (gate.index < GATE_QUESTIONS.length - 1) {
      setStep({ kind: 'gate', index: gate.index + 1 });
    } else {
      finish(runGateChain({
        interactionDone: next.interactionDone ?? 'not_sure',
        dialogueDone: next.dialogueDone ?? 'not_sure',
        requestDone: next.requestDone ?? 'not_sure',
      }));
    }
  };

  const finish = (result: NmbResult) => {
    setStep({ kind: 'result', result });
    track(ANALYTICS_EVENTS.TOOL_COMPLETE, { game: 'narinig-mo-ba', tool: 'what-should-i-check-next', result: result.nextCheck });
    track(ANALYTICS_EVENTS.NMB_NEXT_CHECK, { game: 'narinig-mo-ba', next_check: result.nextCheck, rule: result.ruleId });
    if (result.nextCheck === 'insufficient') {
      track(ANALYTICS_EVENTS.NMB_UNKNOWN_RESULT, { game: 'narinig-mo-ba' });
    }
  };

  const restart = () => {
    setStep({ kind: 'intro' });
    setGateAnswers({});
  };

  if (step.kind === 'intro') {
    return (
      <div className="rounded-xl bg-surface-container border border-outline-variant p-space-lg flex flex-col gap-space-md">
        <div className="space-y-space-sm">
          <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-semibold">What Should I Check Next?</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-[1.7]">
            Tell the tool what is happening right now — not which day you are on. It runs a deterministic
            Observation → Progression rule tree and returns a <strong className="text-on-surface">Next Check</strong>,
            never a guess about your story.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm bg-surface-container-lowest p-space-md rounded-lg border border-outline-variant">
          {[
            { icon: 'psychology', label: 'Model', value: 'Observation' },
            { icon: 'account_tree', label: 'Logic', value: 'Deterministic' },
            { icon: 'help', label: 'Unknowns', value: 'Preserved' },
          ].map((s) => (
            <div key={s.label} className="flex flex-col gap-space-xs">
              <span className="flex items-center gap-1.5 text-outline">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">{s.icon}</span>
                <span className="font-label-sm text-label-sm">{s.label}</span>
              </span>
              <span className="font-headline-sm text-headline-sm text-on-surface">{s.value}</span>
            </div>
          ))}
        </div>
        <button
          onClick={start}
          className="inline-flex items-center justify-center gap-2 px-space-lg py-3 rounded-xl bg-primary-container text-on-primary-container font-headline-sm text-headline-sm font-semibold hover:bg-surface-tint transition-colors min-h-[52px]"
        >
          Start
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
        </button>
      </div>
    );
  }

  if (step.kind === 'state') {
    return (
      <div className="rounded-xl bg-surface-container border border-outline-variant p-space-lg flex flex-col gap-space-lg">
        <div className="flex items-center justify-between gap-space-md">
          <span className="font-mono text-data-metric text-primary text-[14px]">What is happening right now?</span>
        </div>
        <p className="font-body-md text-body-md text-outline -mt-2">Pick the closest match. The tool routes deterministically — no free text, no guessing.</p>
        <div className="flex flex-col gap-space-sm">
          {STATE_OPTIONS.map((o) => (
            <button
              key={o.id}
              onClick={() => pickState(o.id)}
              className="w-full text-left rounded-xl border border-outline-variant bg-surface-container-lowest p-space-md min-h-[52px] hover:bg-surface-hover transition-colors"
            >
              <span className="block font-body-lg text-body-lg text-on-surface">{o.label}</span>
              <span className="block font-body-sm text-body-sm text-on-surface-variant mt-0.5">{o.detail}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (step.kind === 'gate') {
    const q = GATE_QUESTIONS[step.index];
    return (
      <div className="rounded-xl bg-surface-container border border-outline-variant p-space-lg flex flex-col gap-space-lg">
        <div className="flex items-center justify-between gap-space-md">
          <span className="font-mono text-data-metric text-primary text-[14px]">Progression gate {step.index + 1} / {GATE_QUESTIONS.length}</span>
          <div className="flex-1 h-1 rounded-full bg-surface-container-high overflow-hidden">
            <div className="h-full bg-primary-container transition-all" style={{ width: `${((step.index + 1) / GATE_QUESTIONS.length) * 100}%` }} />
          </div>
        </div>
        <h2 className="font-headline-md text-headline-md text-on-surface tracking-tight font-semibold">{q.question}</h2>
        <div className="flex flex-col gap-space-sm">
          {(['yes', 'no', 'not sure'] as const).map((opt) => (
            <button
              key={opt}
              onClick={() => answerGate(opt.replace(' ', '_') as GateAnswer)}
              className="w-full text-left rounded-xl border border-outline-variant bg-surface-container-lowest p-space-md min-h-[52px] font-body-lg text-body-lg text-on-surface hover:bg-surface-hover transition-colors"
            >
              {opt === 'not sure' ? 'Not sure' : opt === 'yes' ? 'Yes' : 'No'}
            </button>
          ))}
        </div>
        {step.index > 0 && (
          <button
            onClick={() => setStep({ kind: 'gate', index: step.index - 1 })}
            className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-outline hover:text-on-surface transition-colors self-start py-2"
          >
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">arrow_back</span>
            Back
          </button>
        )}
      </div>
    );
  }

  const { result } = step;
  const meta = NEXT_CHECK_META[result.nextCheck];
  const insufficient = result.nextCheck === 'insufficient';
  const showVersionNote = result.nextCheck === 'check_transition' || insufficient;

  return (
    <div className="flex flex-col gap-space-lg">
      <div className={`rounded-xl border p-space-lg flex flex-col gap-space-sm ${insufficient ? 'border-outline-variant bg-surface-container' : 'border-primary-container/40 bg-surface-container'}`}>
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <p className="font-label-sm text-label-sm text-outline">Next Check · <span className="font-mono text-[12px]">{result.ruleId}</span></p>
          <span className="font-label-sm text-label-sm text-outline">{meta.evidenceLevel === 'E5' ? 'E5 · Inference' : meta.evidenceLevel === 'unknown' ? 'Unknown' : meta.evidenceLevel}</span>
        </div>
        <p className={`font-headline-lg text-headline-lg tracking-tight font-semibold ${insufficient ? 'text-on-surface-variant' : 'text-primary'}`}>
          {meta.title}
        </p>
        {result.basedOn.length > 0 && (
          <p className="font-body-md text-body-md text-outline">Based on: {result.basedOn.join(' · ')}</p>
        )}
        <p className="font-body-lg text-body-lg text-on-surface-variant leading-[1.7]">{meta.statement}</p>
        <p className="font-body-md text-body-md text-on-surface-variant leading-[1.6]">{meta.why}</p>
        <p className={`font-body-sm text-body-sm leading-[1.6] border-l-2 pl-3 ${meta.evidenceLevel === 'E5' ? 'border-tertiary/60 text-on-surface-variant' : 'border-outline-variant text-outline'}`}>
          {meta.evidenceNote}
        </p>
        <p className="font-body-sm text-body-sm text-outline border-l-2 border-outline-variant/60 pl-3">
          What this does not tell you: {meta.doesNotTellYou}
        </p>
        {showVersionNote && (
          <p className="font-body-md text-body-md text-on-surface-variant leading-[1.6]">
            Version note: v1.1.1 (2026-09-17) fixed a softlock near the end of the story. If you are on an
            older build, update first before assuming your run is broken. (E1 · Official)
          </p>
        )}
        {insufficient && (
          <div className="mt-1 rounded-lg bg-surface-container-high border border-outline-variant p-space-md">
            <p className="font-label-sm text-label-sm text-outline mb-1">Still stuck?</p>
            <p className="font-body-md text-body-md text-on-surface-variant leading-[1.6]">
              Send structured feedback through the widget at the bottom-right of this page — describe the
              current scene and include your game version. This tool preserves Unknown instead of guessing,
              and your report helps verify what the evidence cannot yet cover.
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-space-md">
        {meta.guideHref && (
          <a
            href={meta.guideHref}
            onClick={() => track(ANALYTICS_EVENTS.NEXT_ACTION_CLICK, { game: 'narinig-mo-ba', from: 'what-should-i-check-next', to: meta.guideHref ?? '' })}
            className="inline-flex items-center justify-center gap-2 px-space-lg py-3 rounded-xl bg-primary-container text-on-primary-container font-headline-sm text-headline-sm font-semibold hover:bg-surface-tint transition-colors min-h-[52px]"
          >
            Read the full guide
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
          </a>
        )}
        <button
          onClick={restart}
          className="inline-flex items-center justify-center gap-2 px-space-lg py-3 rounded-xl border border-outline-variant text-on-surface font-headline-sm text-headline-sm font-semibold hover:bg-surface-hover transition-colors min-h-[52px]"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">restart_alt</span>
          Start over
        </button>
      </div>
    </div>
  );
}
