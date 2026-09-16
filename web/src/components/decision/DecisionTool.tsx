import { useEffect, useMemo, useState } from 'react';
import { recommend } from '../../lib/decision/escape/recommend';
import type { DecisionResult, EscapeAnswers } from '../../lib/decision/escape/types';
import { routes, items, getRoute, getEvidence } from '../../data/games/halloween/escapes';
import { ANALYTICS_EVENTS, track } from '../../lib/analytics';

/**
 * Escape Decision Tool（PRD §7, UIUX §13-34）
 * State Machine: INTRO → Q1..Q5 → RESULT。Back 保留选择；Restart 重置。
 * 30–60 秒完成；44px+ touch target；Unknown 是有效输入。
 */

type Phase = 'intro' | 0 | 1 | 2 | 3 | 4 | 'result';

interface MultiState { selected: string[]; notSure: boolean; none?: boolean }

const QUESTION_META = [
  { id: 'q1', eyebrow: 'Q1 · DISCOVERY', title: 'Which escapes have you discovered?', hint: 'Select all that apply.', multi: true },
  { id: 'q2', eyebrow: 'Q2 · INVENTORY', title: 'What useful items do you have?', hint: 'Select all that apply.', multi: true },
  { id: 'q3', eyebrow: 'Q3 · PROGRESS', title: 'What is your current progress?', hint: 'Pick the closest match — or Not sure.', multi: false },
  { id: 'q4', eyebrow: 'Q4 · THREAT', title: "What is Michael's current situation?", hint: 'Based on your observation, not live game data.', multi: false },
  { id: 'q5', eyebrow: 'Q5 · TEAM', title: 'What is your team situation?', hint: 'Unknown ≠ No — Not sure is a valid answer.', multi: false },
] as const;

const Q3_OPTIONS = [
  { id: 'ready', label: 'Ready', desc: 'Main conditions are in place' },
  { id: 'almost', label: 'Almost Ready', desc: 'Only one key condition missing' },
  { id: 'missing-multiple', label: 'Missing Multiple Requirements', desc: 'Several conditions unmet' },
  { id: 'not-started', label: 'Not Started', desc: 'Preparation not begun' },
];
const Q4_OPTIONS = [
  { id: 'unseen', label: "Haven't seen him" },
  { id: 'far', label: 'Far away' },
  { id: 'nearby', label: 'Nearby' },
  { id: 'chasing', label: 'Actively chasing me' },
];
const Q5_OPTIONS = [
  { id: 'alone', label: "I'm alone" },
  { id: 'nearby', label: 'Teammates nearby' },
  { id: 'most-nearby', label: 'Most teammates nearby' },
  { id: 'helping-residents', label: 'Trying to help Residents' },
];

const STATUS_STYLE: Record<DecisionResult['status'], { label: string; badge: string; dot: string }> = {
  recommended: { label: 'RECOMMENDED', badge: 'border-success/50 text-success', dot: 'bg-success' },
  'both-viable': { label: 'BOTH VIABLE', badge: 'border-info/50 text-info', dot: 'bg-info' },
  'not-ready': { label: 'NOT READY', badge: 'border-warning/50 text-warning', dot: 'bg-warning' },
  'insufficient-information': { label: 'INSUFFICIENT INFORMATION', badge: 'border-outline text-on-surface-variant', dot: 'bg-outline' },
};

const OPTION_CLS =
  'w-full text-left rounded-xl border border-outline-variant bg-surface-container p-space-md min-h-[52px] transition-colors hover:bg-surface-hover hover:border-border-strong focus-visible:outline-2 focus-visible:outline-primary-container';
const OPTION_SELECTED = 'border-primary-container bg-surface-container-low';

export default function DecisionTool() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [q1, setQ1] = useState<MultiState>({ selected: [], notSure: false, none: false });
  const [q2, setQ2] = useState<MultiState>({ selected: [], notSure: false });
  const [q3, setQ3] = useState<string | null>(null);
  const [q3NotSure, setQ3NotSure] = useState(false);
  const [q4, setQ4] = useState<string | null>(null);
  const [q4NotSure, setQ4NotSure] = useState(false);
  const [q5, setQ5] = useState<string | null>(null);
  const [q5NotSure, setQ5NotSure] = useState(false);
  const [showEvidence, setShowEvidence] = useState(false);
  const [showHowItWorks, setShowHowItWorks] = useState(false);

  useEffect(() => {
    track(ANALYTICS_EVENTS.TOOL_VIEW);
  }, []);

  const result: DecisionResult | null = useMemo(() => {
    if (phase !== 'result') return null;
    const answers: EscapeAnswers = {
      discovered: q1.selected,
      discoveredNotSure: q1.notSure,
      discoveredNone: q1.none ?? false,
      items: q2.selected,
      itemsNotSure: q2.notSure,
      progress: q3NotSure ? null : (q3 as EscapeAnswers['progress']),
      michael: q4NotSure ? null : (q4 as EscapeAnswers['michael']),
      team: q5NotSure ? null : (q5 as EscapeAnswers['team']),
    };
    return recommend(answers);
  }, [phase, q1, q2, q3, q3NotSure, q4, q4NotSure, q5, q5NotSure]);

  useEffect(() => {
    if (!result) return;
    track(ANALYTICS_EVENTS.RESULT_VIEW, { status: result.status });
    if (result.status === 'insufficient-information') track(ANALYTICS_EVENTS.INSUFFICIENT_INFORMATION);
    if (result.status === 'both-viable') track(ANALYTICS_EVENTS.BOTH_VIABLE);
    if (result.assessments.some((a) => a.eligibility === 'unknown-blocked')) {
      track(ANALYTICS_EVENTS.INPUT_CONFLICT);
    }
  }, [result]);

  const start = () => {
    track(ANALYTICS_EVENTS.TOOL_START);
    setPhase(0);
  };

  const answerCurrent = () => {
    track(ANALYTICS_EVENTS.QUESTION_ANSWERED, {
      question: QUESTION_META[phase as number].id,
      selections: phase === 0 ? q1.selected.length : phase === 1 ? q2.selected.length : 1,
      not_sure: phase === 0 ? q1.notSure : phase === 1 ? q2.notSure : phase === 2 ? q3NotSure : phase === 3 ? q4NotSure : q5NotSure,
    });
    setPhase(phase === 4 ? 'result' : ((phase as number) + 1) as Phase);
  };

  const back = () => setPhase(phase === 'result' ? 4 : Math.max(0, (phase as number) - 1) as Phase);

  const restart = () => {
    track(ANALYTICS_EVENTS.RESTART);
    setQ1({ selected: [], notSure: false, none: false });
    setQ2({ selected: [], notSure: false });
    setQ3(null); setQ3NotSure(false);
    setQ4(null); setQ4NotSure(false);
    setQ5(null); setQ5NotSure(false);
    setShowEvidence(false);
    setPhase('intro');
  };

  /* ---------- INTRO ---------- */
  if (phase === 'intro') {
    return (
      <section className="w-full max-w-[760px] mx-auto flex flex-col gap-space-lg bg-surface-container-lowest p-space-md sm:p-space-lg">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container border border-outline-variant font-label-sm text-label-sm text-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-container" aria-hidden="true" />
            ESCAPE DECISION · PROTOCOL 01
          </span>
          <span className="font-label-sm text-label-sm text-outline">v1.0.2 VERIFIED</span>
        </div>
        <div className="flex flex-col gap-space-xs">
          <p className="font-label-sm text-label-sm text-outline uppercase tracking-widest">Halloween: The Game</p>
          <h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight font-semibold">
            Which Escape Should You Use?
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
            Answer a few questions about your current situation to get an explainable next move — not a wall of wiki text.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm bg-surface-container p-space-md rounded-xl border border-outline-variant">
          {[
            { icon: 'timer', label: 'Telemetry Speed', value: '~35s avg' },
            { icon: 'account_tree', label: 'Analytical Model', value: 'Deterministic' },
            { icon: 'verified_user', label: 'Data Policy', value: 'Zero PII' },
          ].map((s) => (
            <div key={s.label} className="flex flex-col gap-space-xs">
              <span className="flex items-center gap-1.5 text-outline">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">{s.icon}</span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider">{s.label}</span>
              </span>
              <span className="font-headline-sm text-headline-sm text-on-surface">{s.value}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-space-sm">
          <button
            onClick={start}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-space-lg py-3 rounded-xl bg-primary-container text-on-primary-container font-headline-sm text-headline-sm font-semibold hover:bg-surface-tint transition-colors min-h-[52px]"
          >
            Start Decision
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
          </button>
          <button
            onClick={() => setShowHowItWorks(!showHowItWorks)}
            className="text-left font-label-sm text-label-sm text-outline hover:text-on-surface transition-colors py-2"
          >
            {showHowItWorks ? 'Hide' : 'How this works'} →
          </button>
          {showHowItWorks && (
            <p className="font-body-md text-body-md text-on-surface-variant max-w-xl leading-relaxed">
              The tool checks your answers against verified escape requirements using deterministic rules.
              Unknown information stays unknown — it is never treated as “no”. Recommendations explain which rules fired;
              no hidden scores, no AI, no live game data.
            </p>
          )}
        </div>
      </section>
    );
  }

  /* ---------- RESULT ---------- */
  if (phase === 'result' && result) {
    const st = STATUS_STYLE[result.status];
    const primary = result.primaryRouteId ? getRoute(result.primaryRouteId) : null;
    const primaryEvidence = primary?.evidence.map(getEvidence).filter(Boolean) ?? [];
    const routeStatuses = result.assessments.filter((a) => a.discovered === 'yes');

    return (
      <section className="w-full max-w-[760px] mx-auto flex flex-col gap-space-lg pb-space-xl">
        {/* Recommendation Card — 视觉焦点（UIUX §23-24） */}
        <div className={`rounded-xl border ${st.badge.split(' ')[0]} bg-surface-container p-space-lg flex flex-col gap-space-md`}>
          <div className="flex items-center justify-between">
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Your Decision</p>
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-label-sm text-label-sm font-medium ${st.badge}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} aria-hidden="true" />
              {st.label}
            </span>
          </div>

          {result.status === 'insufficient-information' ? (
            <div className="flex flex-col gap-space-sm">
              <p className="font-headline-lg text-headline-lg text-on-surface">We don't have enough information to recommend an escape yet.</p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">{result.explanation.next[0]}</p>
              <button onClick={restart} className="mt-2 inline-flex items-center justify-center gap-2 px-space-lg py-3 rounded-xl bg-primary-container text-on-primary-container font-headline-sm text-headline-sm font-semibold hover:bg-surface-tint transition-colors min-h-[52px]">
                Try Again
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">refresh</span>
              </button>
            </div>
          ) : result.status === 'both-viable' ? (
            <div className="flex flex-col gap-space-sm">
              <p className="font-headline-lg text-headline-lg text-on-surface">
                You have enough information for more than one route.
              </p>
              <div className="flex flex-wrap gap-2">
                {result.viableRouteIds.map((id) => (
                  <span key={id} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high border border-outline-variant font-headline-sm text-headline-sm text-on-surface">
                    <span className="w-1.5 h-1.5 rounded-full bg-info" aria-hidden="true" />
                    {getRoute(id)?.name}
                  </span>
                ))}
              </div>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                The available evidence does not support a reliable winner between them.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-space-xs">
              <h2 className="font-headline-xl text-headline-xl text-on-surface tracking-tight font-bold">{primary?.name}</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">Based on the information you provided.</p>
              {routeStatuses.length > 1 && (
                <p className="font-label-sm text-label-sm text-outline mt-1">
                  {routeStatuses.length} routes discovered · {result.assessments.filter((a) => a.eligibility === 'eligible').length} currently viable
                </p>
              )}
            </div>
          )}
        </div>

        {/* WHY */}
        {result.explanation.why.length > 0 && (
          <div className="rounded-xl border border-outline-variant bg-surface-container p-space-lg flex flex-col gap-space-sm">
            <p className="font-label-sm text-label-sm text-outline uppercase tracking-widest">Why</p>
            {result.explanation.why.map((t, i) => (
              <p key={i} className="font-body-lg text-body-lg text-on-surface leading-relaxed">{t}</p>
            ))}
          </div>
        )}

        {/* MISSING */}
        <div className="rounded-xl border border-outline-variant bg-surface-container p-space-lg flex flex-col gap-space-sm">
          <p className="font-label-sm text-label-sm text-outline uppercase tracking-widest">What You're Missing</p>
          <ul className="flex flex-col gap-1.5">
            {result.explanation.missing.map((m, i) => (
              <li key={i} className="flex items-start gap-2 font-body-lg text-body-lg text-on-surface">
                <span className="material-symbols-outlined text-[16px] mt-1 text-warning" aria-hidden="true">inventory_2</span>
                {m}
              </li>
            ))}
          </ul>
        </div>

        {/* DO THIS NEXT — 第二视觉焦点（UIUX §29） */}
        <div className="rounded-xl border border-primary-container/40 bg-surface-container-low p-space-lg flex flex-col gap-space-sm">
          <p className="font-label-sm text-label-sm text-primary uppercase tracking-widest">Do This Next</p>
          <ol className="flex flex-col gap-2">
            {result.explanation.next.map((t, i) => (
              <li key={i} className="flex items-start gap-3 font-body-lg text-body-lg text-on-surface">
                <span className="font-mono text-data-metric text-primary-container text-[13px] leading-6">{String(i + 1).padStart(2, '0')}</span>
                {t}
              </li>
            ))}
          </ol>
          {result.explanation.ifMichaelShowsUp && (
            <p className="mt-1 pt-3 border-t border-outline-variant font-body-md text-body-md text-on-surface-variant flex items-start gap-2">
              <span className="material-symbols-outlined text-[16px] mt-0.5 text-warning" aria-hidden="true">warning</span>
              <span><strong className="text-on-surface">If Michael shows up:</strong> {result.explanation.ifMichaelShowsUp}</span>
            </p>
          )}
        </div>

        {/* ALTERNATIVE */}
        {result.alternative && (
          <div className="rounded-xl border border-outline-variant bg-surface-container p-space-lg flex flex-col gap-space-sm">
            <p className="font-label-sm text-label-sm text-outline uppercase tracking-widest">Another Option</p>
            <button
              onClick={() => {
                track(ANALYTICS_EVENTS.ALTERNATIVE_CLICKED, { route: result.alternative!.routeId });
                window.location.href = '/games/halloween-the-game/escapes/';
              }}
              className="text-left group"
            >
              <p className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors inline-flex items-center gap-2">
                {getRoute(result.alternative.routeId)?.name}
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
              </p>
            </button>
            <p className="font-body-md text-body-md text-on-surface-variant">{result.alternative.condition}</p>
          </div>
        )}

        {/* EVIDENCE — 支持判断而非替代判断（UIUX §33, §38） */}
        <div className="rounded-xl border border-outline-variant bg-surface-container p-space-lg flex flex-col gap-space-sm">
          <div className="flex items-center justify-between">
            <p className="font-label-sm text-label-sm text-outline uppercase tracking-widest">Evidence</p>
            <button
              onClick={() => {
                if (!showEvidence) track(ANALYTICS_EVENTS.SOURCE_CLICKED);
                setShowEvidence(!showEvidence);
              }}
              className="font-label-sm text-label-sm text-primary hover:text-surface-tight transition-colors min-h-[44px] px-2"
            >
              {showEvidence ? 'Hide sources' : 'View sources'}
            </button>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant">
            How we know this — verified against Patch {primary?.sourceVersion ?? '1.0.2'} · Last verified: Sep 2026
          </p>
          {showEvidence && (
            <div className="flex flex-col gap-2 mt-1">
              {primaryEvidence.map((e) => (
                <div key={e!.id} className="rounded-lg bg-surface-container-low border border-outline-variant p-3 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-on-surface font-medium">{e!.source}</span>
                    <span className="font-label-sm text-label-sm text-outline">{e!.level} · Patch {e!.patch}</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Verifies: {e!.verifies}</p>
                </div>
              ))}
              {result.appliedRules.map((r) => (
                <div key={r.ruleId} className="rounded-lg bg-surface-container-low border border-outline-variant p-3">
                  <p className="font-label-sm text-label-sm text-primary font-medium">{r.ruleId}</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">{r.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* TRUST DISCLOSURE（PRD §25） */}
        <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-space-md">
          <p className="font-label-sm text-label-sm text-outline uppercase tracking-widest">About This Recommendation</p>
          <p className="font-body-sm text-body-sm text-outline mt-2 leading-relaxed">
            This recommendation is based on documented escape requirements and the information you provided.
            The decision logic is deterministic and has not yet been validated against a large dataset of real matches.
            Game mechanics may change with future patches.
          </p>
        </div>

        {/* 结果页操作 */}
        <div className="flex flex-wrap items-center gap-3">
          <button onClick={restart} className="inline-flex items-center gap-2 px-space-lg py-3 rounded-xl bg-primary-container text-on-primary-container font-headline-sm text-headline-sm font-semibold hover:bg-surface-tint transition-colors min-h-[52px]">
            Start Over
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">refresh</span>
          </button>
          <a href="/games/halloween-the-game/escapes/" className="inline-flex items-center gap-2 px-space-lg py-3 rounded-xl border border-outline-variant bg-surface-container text-on-surface font-headline-sm text-headline-sm font-medium hover:bg-surface-hover hover:border-border-strong transition-colors min-h-[52px]">
            View Escape Details
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
          </a>
        </div>
      </section>
    );
  }

  /* ---------- QUESTIONS ---------- */
  const qi = phase as number;
  const meta = QUESTION_META[qi];
  const isQ1 = qi === 0;
  const isQ2 = qi === 1;

  const toggleMulti = (state: MultiState, set: (s: MultiState) => void, id: string) => {
    set({
      ...state,
      none: false,
      notSure: false,
      selected: state.selected.includes(id) ? state.selected.filter((x) => x !== id) : [...state.selected, id],
    });
  };

  return (
    <section className="w-full max-w-[760px] mx-auto flex flex-col gap-space-lg pb-space-xl" aria-live="polite">
      {/* Progress（UIUX §18） */}
      <div className="flex flex-col gap-space-sm">
        <div className="flex items-center justify-between">
          {qi > 0 ? (
            <button onClick={back} className="inline-flex items-center gap-1 font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors min-h-[44px] px-2 -ml-2">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_back</span>
              Back
            </button>
          ) : <span />}
          <span className="font-mono font-label-sm text-label-sm text-outline" aria-label={`Question ${qi + 1} of 5`}>
            {qi + 1} / 5
          </span>
        </div>
        <div className="h-1 rounded-full bg-surface-container" role="progressbar" aria-valuenow={qi + 1} aria-valuemin={1} aria-valuemax={5}>
          <div className="h-1 rounded-full bg-primary-container transition-all duration-200" style={{ width: `${((qi + 1) / 5) * 100}%` }} />
        </div>
      </div>

      <div className="flex flex-col gap-space-xs">
        <p className="font-label-sm text-label-sm text-primary uppercase tracking-widest">{meta.eyebrow}</p>
        <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-semibold">{meta.title}</h2>
        <p className="font-body-md text-body-md text-outline">{meta.hint}</p>
      </div>

      {/* Q1 逃生点多选 */}
      {isQ1 && (
        <div className="flex flex-col gap-space-sm" role="group" aria-label={meta.title}>
          {routes.map((r) => {
            const on = q1.selected.includes(r.id);
            return (
              <button key={r.id} onClick={() => toggleMulti(q1, setQ1, r.id)} aria-pressed={on}
                className={`${OPTION_CLS} ${on ? OPTION_SELECTED : ''}`}>
                <span className="flex items-center justify-between gap-3">
                  <span className="font-body-lg text-body-lg text-on-surface font-medium">{r.name}</span>
                  <span className={`w-5 h-5 rounded flex items-center justify-center border ${on ? 'bg-primary-container border-primary-container' : 'border-outline-variant'}`} aria-hidden="true">
                    {on && <span className="material-symbols-outlined text-[14px] text-on-primary-container">check</span>}
                  </span>
                </span>
              </button>
            );
          })}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              onClick={() => setQ1({ selected: [], notSure: !q1.notSure && !(q1.none ?? false), none: false })}
              aria-pressed={q1.notSure}
              className={`px-3 py-2 min-h-[44px] rounded-lg border font-label-sm text-label-sm transition-colors ${q1.notSure ? 'border-primary-container text-primary bg-surface-container-low' : 'border-outline-variant text-on-surface-variant hover:text-on-surface'}`}
            >
              Not sure
            </button>
            <button
              onClick={() => setQ1({ selected: [], notSure: false, none: !(q1.none ?? false) })}
              aria-pressed={q1.none ?? false}
              className={`px-3 py-2 min-h-[44px] rounded-lg border font-label-sm text-label-sm transition-colors ${q1.none ? 'border-primary-container text-primary bg-surface-container-low' : 'border-outline-variant text-on-surface-variant hover:text-on-surface'}`}
            >
              None yet
            </button>
          </div>
        </div>
      )}

      {/* Q2 物品多选 */}
      {isQ2 && (
        <div className="flex flex-col gap-space-sm" role="group" aria-label={meta.title}>
          {items.map((it) => {
            const on = q2.selected.includes(it.id);
            return (
              <button key={it.id} onClick={() => toggleMulti(q2, setQ2, it.id)} aria-pressed={on}
                className={`${OPTION_CLS} ${on ? OPTION_SELECTED : ''}`}>
                <span className="flex items-center justify-between gap-3">
                  <span>
                    <span className="font-body-lg text-body-lg text-on-surface font-medium block">{it.name}</span>
                    {it.note && <span className="font-body-sm text-body-sm text-outline block mt-0.5">{it.note}</span>}
                  </span>
                  <span className={`w-5 h-5 rounded flex items-center justify-center border ${on ? 'bg-primary-container border-primary-container' : 'border-outline-variant'}`} aria-hidden="true">
                    {on && <span className="material-symbols-outlined text-[14px] text-on-primary-container">check</span>}
                  </span>
                </span>
              </button>
            );
          })}
          <button
            onClick={() => setQ2({ selected: [], notSure: !q2.notSure })}
            aria-pressed={q2.notSure}
            className={`self-start px-3 py-2 min-h-[44px] rounded-lg border font-label-sm text-label-sm transition-colors ${q2.notSure ? 'border-primary-container text-primary bg-surface-container-low' : 'border-outline-variant text-on-surface-variant hover:text-on-surface'}`}
          >
            Not sure
          </button>
          {(q2.notSure || q2.selected.length === 0) && (
            <p className="font-body-sm text-body-sm text-outline">
              Not sure is okay. The tool will treat unknown information as unknown rather than assuming “no”.
            </p>
          )}
        </div>
      )}

      {/* Q3/Q4/Q5 单选 */}
      {!isQ1 && !isQ2 && (
        <div className="flex flex-col gap-space-sm" role="radiogroup" aria-label={meta.title}>
          {(qi === 2 ? Q3_OPTIONS : qi === 3 ? Q4_OPTIONS : Q5_OPTIONS).map((opt) => {
            const val = qi === 2 ? q3 : qi === 3 ? q4 : q5;
            const setVal = qi === 2 ? setQ3 : qi === 3 ? setQ4 : setQ5;
            const notSure = qi === 2 ? q3NotSure : qi === 3 ? q4NotSure : q5NotSure;
            const setNotSure = qi === 2 ? setQ3NotSure : qi === 3 ? setQ4NotSure : setQ5NotSure;
            const on = !notSure && val === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => { setVal(opt.id); setNotSure(false); }}
                aria-checked={on}
                role="radio"
                className={`${OPTION_CLS} ${on ? OPTION_SELECTED : ''}`}
              >
                <span className="flex items-center justify-between gap-3">
                  <span>
                    <span className="font-body-lg text-body-lg text-on-surface font-medium block">{opt.label}</span>
                    {(() => {
                      const desc = (opt as { desc?: string }).desc;
                      return desc ? (
                        <span className="font-body-sm text-body-sm text-outline block mt-0.5">{desc}</span>
                      ) : null;
                    })()}
                  </span>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center border ${on ? 'border-primary-container' : 'border-outline-variant'}`} aria-hidden="true">
                    {on && <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />}
                  </span>
                </span>
              </button>
            );
          })}
          {(() => {
            const notSure = qi === 2 ? q3NotSure : qi === 3 ? q4NotSure : q5NotSure;
            const setNotSure = qi === 2 ? setQ3NotSure : qi === 3 ? setQ4NotSure : setQ5NotSure;
            return (
              <button
                onClick={() => setNotSure(!notSure)}
                aria-checked={notSure}
                role="radio"
                className={`self-start px-3 py-2 min-h-[44px] rounded-lg border font-label-sm text-label-sm transition-colors ${notSure ? 'border-primary-container text-primary bg-surface-container-low' : 'border-outline-variant text-on-surface-variant hover:text-on-surface'}`}
              >
                Not sure
              </button>
            );
          })()}
          {qi === 3 && (
            <p className="font-body-sm text-body-sm text-outline">
              This is based on your current observation, not live game data.
            </p>
          )}
        </div>
      )}

      <button
        onClick={answerCurrent}
        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-space-lg py-3 rounded-xl bg-primary-container text-on-primary-container font-headline-sm text-headline-sm font-semibold hover:bg-surface-tint transition-colors min-h-[52px]"
      >
        Continue
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
      </button>
    </section>
  );
}
