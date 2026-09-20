import { useEffect, useState } from 'react';
import { diagnose, NEXT_CHECK_META, QUESTIONS, type FailAnswer } from '../../lib/diagnosis/army-fail';
import { ANALYTICS_EVENTS, track } from '../../lib/analytics';

type Stage = number; // 0..4 = questions, 5 = result

/**
 * Why Did My Army Fail? Lite（Release §22-30）——结构化自检，不分析战斗数据。
 * 一屏一个问题（移动端优先）；输出 "Next Check" 而非"你的问题是X"。
 */
export default function ArmyFailDiagnosis() {
  const [stage, setStage] = useState<Stage>(0);
  const [answers, setAnswers] = useState<Partial<Record<string, FailAnswer>>>({});
  const [started, setStarted] = useState(false);

  useEffect(() => {
    track(ANALYTICS_EVENTS.TOOL_VIEW, { game: 'command-an-army', tool: 'why-did-my-army-fail' });
  }, []);

  const start = () => {
    setStarted(true);
    track(ANALYTICS_EVENTS.DIAGNOSIS_START, { game: 'command-an-army', tool: 'why-did-my-army-fail' });
  };

  const answer = (qid: string, value: FailAnswer) => {
    const next = { ...answers, [qid]: value };
    setAnswers(next);
    track(ANALYTICS_EVENTS.QUESTION_ANSWERED, { game: 'command-an-army', tool: 'why-did-my-army-fail', question: qid, answer: value });
    if (stage < QUESTIONS.length - 1) {
      setStage(stage + 1);
    } else {
      setStage(QUESTIONS.length);
      const r = diagnose({
        overLimit: next.overLimit ?? 'not_sure',
        frontlineCollapsed: next.frontlineCollapsed ?? 'not_sure',
        objectiveLost: next.objectiveLost ?? 'not_sure',
        engagementProblem: next.engagementProblem ?? 'not_sure',
        stillUnsure: next.stillUnsure ?? 'not_sure',
      });
      track(ANALYTICS_EVENTS.DIAGNOSIS_COMPLETE, { game: 'command-an-army', result: r.nextCheck });
    }
  };

  const back = () => setStage((s) => Math.max(0, s - 1));
  const restart = () => {
    setStage(0);
    setAnswers({});
    setStarted(false);
  };

  if (!started) {
    return (
      <div className="rounded-xl bg-surface-container border border-outline-variant p-space-lg flex flex-col gap-space-md">
        <div className="space-y-space-sm">
          <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-semibold">Why Did My Army Fail?</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-[1.7]">
            A quick checklist to identify what to check next. This tool cannot analyze your actual battle data — it
            structures what you already observed into a deterministic next check.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm bg-surface-container-lowest p-space-md rounded-lg border border-outline-variant">
          {[
            { icon: 'quiz', label: 'Questions', value: '5' },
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
          Start Diagnosis
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
        </button>
      </div>
    );
  }

  if (stage < QUESTIONS.length) {
    const q = QUESTIONS[stage];
    return (
      <div className="rounded-xl bg-surface-container border border-outline-variant p-space-lg flex flex-col gap-space-lg">
        <div className="flex items-center justify-between gap-space-md">
          <span className="font-mono text-data-metric text-primary text-[14px]">{stage + 1} / {QUESTIONS.length}</span>
          <div className="flex-1 h-1 rounded-full bg-surface-container-high overflow-hidden">
            <div className="h-full bg-primary-container transition-all" style={{ width: `${((stage + 1) / QUESTIONS.length) * 100}%` }} />
          </div>
        </div>
        <h2 className="font-headline-md text-headline-md text-on-surface tracking-tight font-semibold">{q.question}</h2>
        <div className="flex flex-col gap-space-sm">
          {(['yes', 'no', 'not sure'] as const).map((opt) => {
            const active = answers[q.id] === opt.replace(' ', '_');
            return (
              <button
                key={opt}
                onClick={() => answer(q.id, opt.replace(' ', '_') as FailAnswer)}
                className={`w-full text-left rounded-xl border p-space-md min-h-[52px] font-body-lg text-body-lg transition-colors ${
                  active ? 'border-primary-container bg-surface-tint text-on-surface' : 'border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-hover'
                }`}
              >
                {opt === 'not sure' ? 'Not sure' : opt === 'yes' ? 'Yes' : 'No'}
              </button>
            );
          })}
        </div>
        {stage > 0 && (
          <button onClick={back} className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-outline hover:text-on-surface transition-colors self-start py-2">
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">arrow_back</span>
            Back
          </button>
        )}
      </div>
    );
  }

  const r = diagnose({
    overLimit: answers.overLimit ?? 'not_sure',
    frontlineCollapsed: answers.frontlineCollapsed ?? 'not_sure',
    objectiveLost: answers.objectiveLost ?? 'not_sure',
    engagementProblem: answers.engagementProblem ?? 'not_sure',
    stillUnsure: answers.stillUnsure ?? 'not_sure',
  });
  const meta = NEXT_CHECK_META[r.nextCheck];
  const insufficient = r.nextCheck === 'insufficient';

  return (
    <div className="flex flex-col gap-space-lg">
      <div className={`rounded-xl border p-space-lg flex flex-col gap-space-sm ${insufficient ? 'border-outline-variant bg-surface-container' : 'border-primary-container/40 bg-surface-container'}`}>
        <p className="font-label-sm text-label-sm text-outline">Next Check</p>
        <p className={`font-headline-lg text-headline-lg tracking-tight font-semibold ${insufficient ? 'text-on-surface-variant' : 'text-primary'}`}>
          {meta.title}
        </p>
        {r.basedOn && (
          <p className="font-body-md text-body-md text-outline">Based on your answer: “{r.basedOn.question}” → Yes</p>
        )}
        <p className="font-body-lg text-body-lg text-on-surface-variant leading-[1.7]">{meta.whyPrefix}</p>
        <p className={`font-body-sm text-body-sm leading-[1.6] border-l-2 pl-3 ${meta.evidenceLevel === 'E5' ? 'border-tertiary/60 text-on-surface-variant' : 'border-outline-variant text-outline'}`}>
          {meta.evidenceNote}
        </p>
        {r.checks.length > 0 && (
          <ul className="flex flex-col gap-1.5 mt-1">
            {r.checks.map((c) => (
              <li key={c} className="flex items-start gap-2 font-body-md text-body-md text-on-surface">
                <span className="material-symbols-outlined text-[14px] mt-1 text-primary" aria-hidden="true">chevron_right</span>
                {c}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Next Action（§28/§40） */}
      <div className="flex flex-wrap gap-space-md">
        {meta.guideHref && (
          <a
            href={meta.guideHref}
            onClick={() => track(ANALYTICS_EVENTS.NEXT_ACTION_CLICK, { game: 'command-an-army', from: 'why-did-my-army-fail', to: meta.guideHref ?? '' })}
            className="inline-flex items-center justify-center gap-2 px-space-lg py-3 rounded-xl bg-primary-container text-on-primary-container font-headline-sm text-headline-sm font-semibold hover:bg-surface-tint transition-colors min-h-[52px]"
          >
            Open Star Limit Calculator
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
          </a>
        )}
        {insufficient && (
          <a
            href="./../star-limit/"
            onClick={() => track(ANALYTICS_EVENTS.NEXT_ACTION_CLICK, { game: 'command-an-army', from: 'why-did-my-army-fail', to: 'star-limit' })}
            className="inline-flex items-center justify-center gap-2 px-space-lg py-3 rounded-xl bg-primary-container text-on-primary-container font-headline-sm text-headline-sm font-semibold hover:bg-surface-tint transition-colors min-h-[52px]"
          >
            Review Star Limit
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
          </a>
        )}
        <button onClick={restart} className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-outline hover:text-on-surface transition-colors py-3">
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">refresh</span>
          Start Over
        </button>
      </div>
    </div>
  );
}
