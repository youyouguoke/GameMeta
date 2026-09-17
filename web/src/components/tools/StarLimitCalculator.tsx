import { useEffect, useMemo, useState } from 'react';
import { evaluateStarLimit } from '../../lib/tools/star-limit';
import { ANALYTICS_EVENTS, track } from '../../lib/analytics';

interface UnitRow {
  name: string;
  stars: number;
}

/**
 * Star Limit Calculator（Release §15-21）——纯确定性算术，不依赖单位数据库。
 * UX：Input → Result → Why → Next Action。
 */
export default function StarLimitCalculator() {
  const [limit, setLimit] = useState<string>('10');
  const [units, setUnits] = useState<UnitRow[]>([
    { name: 'Unit 1', stars: 3 },
    { name: 'Unit 2', stars: 2 },
  ]);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    track(ANALYTICS_EVENTS.TOOL_VIEW, { game: 'command-an-army', tool: 'star-limit' });
  }, []);

  const result = useMemo(
    () => evaluateStarLimit(parseInt(limit || '0', 10) || 0, units.map((u) => u.stars)),
    [limit, units],
  );

  const markStart = () => {
    if (!started) {
      setStarted(true);
      track(ANALYTICS_EVENTS.TOOL_START, { game: 'command-an-army', tool: 'star-limit' });
    }
  };

  const update = (fn: () => void) => {
    markStart();
    fn();
  };

  const setUnit = (i: number, patch: Partial<UnitRow>) =>
    update(() => setUnits((us) => us.map((u, idx) => (idx === i ? { ...u, ...patch } : u))));

  const addUnit = () =>
    update(() => setUnits((us) => [...us, { name: `Unit ${us.length + 1}`, stars: 1 }]));

  const removeUnit = (i: number) => update(() => setUnits((us) => us.filter((_, idx) => idx !== i)));

  const reset = () => {
    setLimit('10');
    setUnits([{ name: 'Unit 1', stars: 3 }, { name: 'Unit 2', stars: 2 }]);
    setStarted(false);
  };

  const stateStyle =
    result.state === 'over_limit'
      ? 'border-warning/50 bg-warning/10'
      : result.state === 'valid'
        ? 'border-secondary/50 bg-secondary/10'
        : 'border-outline-variant bg-surface-container';

  return (
    <div className="w-full flex flex-col gap-space-lg">
      {/* INPUT */}
      <div className="rounded-xl bg-surface-container border border-outline-variant p-space-lg flex flex-col gap-space-md">
        <p className="font-label-sm text-label-sm text-outline">Input</p>
        <label className="flex flex-col gap-1.5">
          <span className="font-body-md text-body-md text-on-surface-variant">Star Limit</span>
          <input
            type="number"
            min={0}
            inputMode="numeric"
            value={limit}
            onChange={(e) => update(() => setLimit(e.target.value))}
            className="w-full sm:w-40 bg-surface-container-lowest border border-outline-variant rounded-lg px-3 py-2.5 font-mono text-data-metric text-on-surface focus:border-primary-container focus:outline-none min-h-[44px]"
          />
        </label>
        <div className="flex flex-col gap-space-sm">
          <span className="font-body-md text-body-md text-on-surface-variant">Units</span>
          {units.map((u, i) => (
            <div key={i} className="flex flex-wrap items-center gap-space-sm">
              <input
                type="text"
                value={u.name}
                aria-label={`Unit ${i + 1} name`}
                onChange={(e) => setUnit(i, { name: e.target.value })}
                className="flex-1 min-w-[120px] bg-surface-container-lowest border border-outline-variant rounded-lg px-3 py-2.5 font-body-md text-body-md text-on-surface focus:border-primary-container focus:outline-none min-h-[44px]"
              />
              <div className="flex items-center gap-2">
                <span className="font-label-sm text-label-sm text-outline">Stars</span>
                <input
                  type="number"
                  min={0}
                  inputMode="numeric"
                  value={u.stars}
                  aria-label={`Unit ${i + 1} stars`}
                  onChange={(e) => setUnit(i, { stars: parseInt(e.target.value || '0', 10) || 0 })}
                  className="w-20 bg-surface-container-lowest border border-outline-variant rounded-lg px-3 py-2.5 font-mono text-data-metric text-on-surface focus:border-primary-container focus:outline-none min-h-[44px]"
                />
              </div>
              <button
                onClick={() => removeUnit(i)}
                aria-label={`Remove ${u.name}`}
                className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-outline-variant text-outline hover:text-error hover:border-error transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">delete</span>
              </button>
            </div>
          ))}
          <button
            onClick={addUnit}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg border border-dashed border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-border-strong transition-colors font-body-md text-body-md w-full sm:w-auto"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">add</span>
            Add Unit
          </button>
        </div>
      </div>

      {/* RESULT */}
      <div className={`rounded-xl border p-space-lg flex flex-col gap-space-sm ${stateStyle}`}>
        <p className="font-label-sm text-label-sm text-outline">Result</p>
        <p className="font-mono text-data-metric text-on-surface text-[28px]">
          {result.total} / {result.limit}
        </p>
        {result.state === 'valid' && (
          <div>
            <p className="font-headline-md text-headline-md text-secondary font-semibold">Valid</p>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Your selected units fit within the entered Star Limit.
              {result.remaining > 0 ? ` You still have ${result.remaining} Star${result.remaining === 1 ? '' : 's'} of room.` : ''}
            </p>
          </div>
        )}
        {result.state === 'over_limit' && (
          <div>
            <p className="font-headline-md text-headline-md text-warning font-semibold">Over Limit</p>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Your army exceeds the limit by {result.overBy} Star{result.overBy === 1 ? '' : 's'}. Remove at least {result.overBy} Star{result.overBy === 1 ? '' : 's'}.
            </p>
          </div>
        )}
        {result.state === 'empty' && (
          <p className="font-body-md text-body-md text-on-surface-variant">Add at least one unit to evaluate your army.</p>
        )}
      </div>

      {/* WHY + NEXT（静态说明 + 动作） */}
      <div className="rounded-xl bg-surface-container border border-outline-variant p-space-lg flex flex-col gap-space-md">
        <div>
          <p className="font-label-sm text-label-sm text-outline mb-1.5">Why</p>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            The calculator adds the Star value of each unit and compares the total with your entered limit. It does not
            judge which unit is strongest, which formation is best, or who would win — it only checks whether your
            current selection exceeds the limit.
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-2 font-mono text-[13px]">
            Total Stars ≤ Star Limit → Valid<br />Total Stars &gt; Star Limit → Over Limit
          </p>
        </div>
        {result.state === 'over_limit' && (
          <a
            href="./why-did-my-army-fail/"
            onClick={() => track(ANALYTICS_EVENTS.NEXT_ACTION_CLICK, { game: 'command-an-army', from: 'star-limit', to: 'why-did-my-army-fail' })}
            className="inline-flex items-center justify-center gap-2 px-space-lg py-3 rounded-xl bg-primary-container text-on-primary-container font-headline-sm text-headline-sm font-semibold hover:bg-surface-tint transition-colors min-h-[52px] w-full sm:w-auto"
          >
            Check Why Your Army Might Fail
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
          </a>
        )}
        <button
          onClick={reset}
          className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-outline hover:text-on-surface transition-colors self-start py-2"
        >
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">refresh</span>
          Reset
        </button>
      </div>
    </div>
  );
}
