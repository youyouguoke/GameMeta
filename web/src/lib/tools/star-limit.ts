/**
 * Star Limit Calculator — 纯确定性算术（Release §16-19）。
 * 不依赖任何单位数据库；用户自己输入 Star 值。
 */

export interface StarLimitResult {
  total: number;
  limit: number;
  state: 'valid' | 'over_limit' | 'empty';
  /** state === 'valid' 时剩余星数 */
  remaining: number;
  /** state === 'over_limit' 时超出星数 */
  overBy: number;
}

export function evaluateStarLimit(limit: number, stars: number[]): StarLimitResult {
  const cleanLimit = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : 0;
  const total = stars.reduce((sum, s) => sum + (Number.isFinite(s) ? Math.max(0, Math.floor(s)) : 0), 0);
  if (stars.length === 0) return { total: 0, limit: cleanLimit, state: 'empty', remaining: cleanLimit, overBy: 0 };
  if (total > cleanLimit) return { total, limit: cleanLimit, state: 'over_limit', remaining: 0, overBy: total - cleanLimit };
  return { total, limit: cleanLimit, state: 'valid', remaining: cleanLimit - total, overBy: 0 };
}
