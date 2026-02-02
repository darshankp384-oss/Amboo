
import { Rank, Quest, Skill, GameState, PushupVariation, PlayerClass } from './types';

export const BOSS_LIST = [
  { name: 'Igris the Red', icon: '⚔️' },
  { name: 'Tank the Bear', icon: '🐻' },
  { name: 'Iron the Knight', icon: '🛡️' },
  { name: 'Tusk the Shaman', icon: '🧙' },
  { name: 'Beru the King', icon: '🐜' },
];

export const CLASS_MODIFIERS: Record<PlayerClass, Partial<Record<string, number>>> = {
  [PlayerClass.NONE]: {},
  [PlayerClass.FIGHTER]: { agility_xp: 1.25, boxing_xp: 1.25 },
  [PlayerClass.TANK]: { strength_xp: 1.25, pushup_xp: 1.25, squats_xp: 1.25 },
  [PlayerClass.MAGE]: { intelligence_xp: 1.25, learning_xp: 1.25, total_xp: 1.1 },
};

export const PUSHUP_VARIATIONS: PushupVariation[] = [
  { id: 'standard', name: 'Standard Pushups', multiplier: 1.0, xpMultiplier: 1.0, reqLevel: 1, description: 'The foundation of a monarch.', statBonus: 0 },
  { id: 'diamond', name: 'Diamond Pushups', multiplier: 1.5, xpMultiplier: 1.5, reqLevel: 10, description: 'Hands together. Target the triceps.', statBonus: 1 },
  { id: 'pike', name: 'Pike Pushups', multiplier: 1.8, xpMultiplier: 1.8, reqLevel: 20, description: 'Hips raised in V-shape. Shoulder power.', statBonus: 2 },
  { id: 'archer', name: 'Archer Pushups', multiplier: 2.5, xpMultiplier: 2.5, reqLevel: 35, description: 'One arm extended. Pure unilateral strength.', statBonus: 3 },
  { id: 'explosive', name: 'Clap Pushups', multiplier: 3.0, xpMultiplier: 3.0, reqLevel: 50, description: 'Launch upwards. Hands leave the ground.', statBonus: 5 },
];

export const INITIAL_STATS = { strength: 10, agility: 10, vitality: 10, intelligence: 10, sense: 10 };

export const DEFAULT_QUESTS: Quest[] = [
  { id: 'q1', title: 'Pushups', description: 'Strengthen your core and upper body.', xpReward: 20, statReward: 'strength', completed: false, category: 'DAILY', type: 'PUSHUPS', goal: 12, unit: 'reps' },
  { id: 'q7', title: 'Pull-ups', description: "The ultimate measure of a monarch's strength.", xpReward: 30, statReward: 'strength', completed: false, category: 'DAILY', type: 'PULLUPS', goal: 4, unit: 'reps' },
  { id: 'q2', title: 'Squats', description: 'Build foundational leg power.', xpReward: 20, statReward: 'strength', completed: false, category: 'DAILY', type: 'SQUATS', goal: 17, unit: 'reps' },
  { id: 'q3', title: 'Situps', description: 'Fortify your abdominal defense.', xpReward: 20, statReward: 'vitality', completed: false, category: 'DAILY', type: 'SITUPS', goal: 12, unit: 'reps' },
  { id: 'q4', title: 'Boxing', description: 'Shadowboxing: Strike with precision.', xpReward: 30, statReward: 'agility', completed: false, category: 'DAILY', type: 'BOXING', goal: 150, unit: 'strikes' },
  { id: 'q8', title: 'Daily Hydration', description: 'Saturate your mana with pure hydration.', xpReward: 15, statReward: 'vitality', completed: false, category: 'DAILY', type: 'STATIC', unit: 'ml' },
];

export const INITIAL_SKILLS: Skill[] = [
  { id: 's1', name: 'Sprint', description: 'Increase agility exponentially.', requiredLevel: 5, unlocked: false, icon: '⚡' },
  { id: 's2', name: 'Iron Skin', description: 'Resist fatigue.', requiredLevel: 10, unlocked: false, icon: '🛡️', parentId: 's1' },
  { id: 's6', name: 'Muscle Up', description: 'Explosive power.', requiredLevel: 12, unlocked: false, icon: '💪', parentId: 's2' },
  { id: 's3', name: 'Bloodlust', description: 'Strike fear.', requiredLevel: 15, unlocked: false, icon: '🩸', parentId: 's2' },
  { id: 's4', name: 'Arise', description: 'Extract shadows.', requiredLevel: 20, unlocked: false, icon: '🌑', parentId: 's6' },
  { id: 's5', name: 'Domain', description: 'Stat boost.', requiredLevel: 40, unlocked: false, icon: '👑', parentId: 's4' },
];

export const INITIAL_STATE: GameState = {
  playerName: '',
  awakened: false,
  weightKg: 75,
  level: 1,
  xp: 0,
  totalXp: 0,
  rank: Rank.E,
  playerClass: PlayerClass.NONE,
  statPoints: 0,
  stats: INITIAL_STATS,
  quests: DEFAULT_QUESTS,
  skills: INITIAL_SKILLS,
  history: [{ date: new Date().toISOString(), message: 'System chose you.' }],
  lastLogin: new Date().toISOString().split('T')[0],
  hydrationCurrent: 0,
  hydrationStreak: 0,
  hydrationGoalReachedToday: false,
  exerciseProgress: { PUSHUPS: 0, SQUATS: 0, SITUPS: 0, PULLUPS: 0, BOXING: 0, L_SIT: 0, PLANK: 0 },
  selectedPushupVariation: 'standard',
  hiddenQuestTriggered: false,
  penaltyActive: false,
  shadowArmy: [],
  intensityMultiplier: 1.0,
  completionStreaks: {},
  currentStreak: 0,
  bestStreak: 0,
  totalDaysActive: 1,
  lastBossRewardDate: '',
  alarms: [],
  ringtoneDataUrl: null,
  dailyLogs: {},
};

export const getRankFromLevel = (level: number): Rank => {
  if (level >= 81) return Rank.S;
  if (level >= 61) return Rank.A;
  if (level >= 41) return Rank.B;
  if (level >= 21) return Rank.C;
  if (level >= 11) return Rank.D;
  return Rank.E;
};
