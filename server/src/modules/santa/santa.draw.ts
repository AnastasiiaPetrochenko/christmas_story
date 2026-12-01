import { shuffle } from '../../utils/random.js';

export type Assignment = Map<string, string>; // giver memberId → recipient memberId

const pairKey = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`);

/**
 * Draws Secret Santa pairs as one random cycle (A→B→C→…→A): nobody draws
 * themselves and the group never splits into closed sub-loops. Excluded pairs
 * (e.g. partners) never give to each other in either direction.
 * Returns null when no valid cycle was found (e.g. too many exclusions).
 */
export function drawCycle(memberIds: string[], exclusions: [string, string][] = [], maxAttempts = 2000): Assignment | null {
  if (memberIds.length < 3) return null;
  const banned = new Set(exclusions.map(([a, b]) => pairKey(a, b)));

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const order = shuffle(memberIds);
    let valid = true;
    for (let i = 0; i < order.length; i++) {
      if (banned.has(pairKey(order[i], order[(i + 1) % order.length]))) {
        valid = false;
        break;
      }
    }
    if (!valid) continue;
    const result: Assignment = new Map();
    order.forEach((giver, i) => result.set(giver, order[(i + 1) % order.length]));
    return result;
  }
  return null;
}
