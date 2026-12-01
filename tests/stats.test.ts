import { HERO_LINES } from '../src/data/heroLines';
import { describe, expect, it } from 'vitest';
import { HEROES, HERO_BY_ID } from '../src/data/heroes';
import { computeStats, maxLevelForRank, powerOf } from '../src/game/stats';
import { RARITIES } from '../src/data/rarities';
import { FACTIONS } from '../src/data/factions';

const ART = Object.keys(import.meta.glob('../src/assets/heroes/*/*.webp'));
const hasArt = (id: string, kind: string) => ART.includes(`../src/assets/heroes/${id}/${kind}.webp`);

describe('données des héros', () => {
  it('101 héros aux identifiants uniques et cohérents', () => {
    expect(HEROES).toHaveLength(101); // les 100 du plan (docs/HEROES_PLAN.md) + Nyxa, Mythique ajoutée à part
    expect(new Set(HEROES.map((h) => h.id)).size).toBe(HEROES.length);
    const skillIds = HEROES.flatMap((h) => h.skills.map((s) => s.id));
    expect(new Set(skillIds).size).toBe(skillIds.length);
    for (const h of HEROES) {
      expect(FACTIONS[h.faction]).toBeTruthy();
      expect(h.skills.some((s) => s.slot === 'basic')).toBe(true);
    }
  });
  it('chaque héros a son illustration (portrait et en pied) et ses répliques', () => {
    for (const h of HEROES) {
      expect(hasArt(h.id, 'portrait'), h.id).toBe(true);
      expect(hasArt(h.id, 'full'), h.id).toBe(true);
      expect((HERO_LINES[h.id] ?? []).length, h.id).toBeGreaterThanOrEqual(3);
    }
  });
  it('les raretés basses sont plus nombreuses que les hautes (invocations équilibrées)', () => {
    const pool = HEROES.filter((h) => !h.exclusive);
    const n = (r: string[]) => pool.filter((h) => r.includes(h.rarity)).length;
    expect(n(['common', 'uncommon'])).toBeGreaterThanOrEqual(n(['epic', 'legendary', 'mythic']));
    expect(n(['common'])).toBeGreaterThanOrEqual(10);
    expect(n(['uncommon'])).toBeGreaterThanOrEqual(10);
    expect(n(['rare'])).toBeGreaterThanOrEqual(10);
  });
  it('les six raretés et six factions sont représentées', () => {
    expect(new Set(HEROES.map((h) => h.rarity)).size).toBe(6);
    expect(new Set(HEROES.map((h) => h.faction)).size).toBe(6);
    expect(new Set(HEROES.map((h) => h.role)).size).toBe(6);
  });
});

describe('statistiques', () => {
  const p = (level: number, rank: number, ascension = 0, awaken = 0) => ({ level, rank, ascension, awaken });
  it('augmentent avec le niveau, le rang, l’ascension et l’éveil', () => {
    const d = HERO_BY_ID.aldric;
    const r = RARITIES[d.rarity].startRank;
    const base = computeStats(d, p(1, r));
    expect(computeStats(d, p(20, r)).hp).toBeGreaterThan(base.hp);
    expect(computeStats(d, p(1, r + 1)).atk).toBeGreaterThan(base.atk);
    expect(computeStats(d, p(1, r, 2)).def).toBeGreaterThan(base.def);
    expect(computeStats(d, p(1, r, 0, 1)).spd).toBeGreaterThan(base.spd);
  });
  it('critiques à 0 % de base (v1.76.2) : seuls l’équipement, les auras et les maîtrises les montent', () => {
    for (const id of ['aldric', 'kaedra', 'nerissa']) {
      const st = computeStats(HERO_BY_ID[id], p(60, 6, 6, 6));
      expect(st.critRate).toBe(0);
      expect(st.critDmg).toBe(0);
    }
  });
  it('la rareté pèse sur la puissance à progression égale', () => {
    const lv = (id: string) => powerOf(computeStats(HERO_BY_ID[id], p(30, 6)));
    expect(lv('azhar')).toBeGreaterThan(lv('kaedra'));
    expect(lv('kaedra')).toBeGreaterThan(lv('brann'));
  });
  it('niveau max par rang', () => {
    expect(maxLevelForRank(1)).toBe(10);
    expect(maxLevelForRank(6)).toBe(60);
  });
});

describe('Répartition finale des héros (vague D, v1.121.0)', () => {
  it('surtout des raretés basses : les doublons deviennent rares', () => {
    const n = (r: string) => HEROES.filter((h) => h.rarity === r).length;
    expect(n('common')).toBeGreaterThanOrEqual(28);
    expect(n('uncommon')).toBeGreaterThanOrEqual(26);
    expect(n('rare')).toBeGreaterThanOrEqual(22);
    expect(n('common') + n('uncommon')).toBeGreaterThanOrEqual(2 * (n('epic') + n('legendary') + n('mythic')));
  });
  it('les 12 héros de la vague D sont jouables, avec portrait et répliques', async () => {
    const { WAVE_D_HEROES } = await import('../src/data/heroesWaveD');
    const { HERO_LINES } = await import('../src/data/heroLines');
    for (const h of WAVE_D_HEROES) {
      expect(HERO_BY_ID[h.id], h.id).toBeTruthy();
      expect(HERO_LINES[h.id]?.length, h.id).toBe(3);
      expect(hasArt(h.id, 'portrait'), h.id).toBe(true);
      expect(hasArt(h.id, 'full'), h.id).toBe(true);
    }
  });
});
