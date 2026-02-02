
export enum Rank { E = 'E', D = 'D', C = 'C', B = 'B', A = 'A', S = 'S' }
export enum PlayerClass { NONE = 'NONE', FIGHTER = 'FIGHTER', TANK = 'TANK', MAGE = 'MAGE' }

export interface Stats {
  strength: number;
  agility: number;
  vitality: number;
  intelligence: number;
  sense: number;
}

export interface PushupVariation {
  id: string;
  name: string;
  multiplier: number;
  xpMultiplier: number;
  reqLevel: number;
  description: string;
  statBonus: number;
}

export interface Shadow {
  id: string;
  name: string;
  extractedDate: string;
  icon: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  statReward?: keyof Stats;
  completed: boolean;
  category: 'DAILY' | 'SPECIAL' | 'PENALTY' | 'HIDDEN';
  goal?: number;
  unit?: string;
  type: 'PUSHUPS' | 'SQUATS' | 'SITUPS' | 'BOXING' | 'STATIC' | 'PULLUPS' | 'L_SIT' | 'PLANK';
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  requiredLevel: number;
  unlocked: boolean;
  icon: string;
  parentId?: string;
}

export interface Alarm {
  id: string;
  time: string; // HH:mm
  enabled: boolean;
  label: string;
  lastTriggered?: string; // Format: YYYY-MM-DD HH:mm
}

export interface DailyLog {
  date: string;
  completedQuestIds: string[];
  allDone: boolean;
}

export interface GameState {
  playerName: string;
  awakened: boolean;
  profilePic?: string;
  heightCm?: number;
  weightKg: number;
  level: number;
  xp: number;
  totalXp: number;
  rank: Rank;
  playerClass: PlayerClass;
  statPoints: number;
  stats: Stats;
  quests: Quest[];
  skills: Skill[];
  history: { date: string; message: string }[];
  lastLogin: string;
  hydrationCurrent: number;
  hydrationStreak: number;
  hydrationGoalReachedToday: boolean;
  exerciseProgress: Record<string, number>;
  selectedPushupVariation: string;
  hiddenQuestTriggered: boolean;
  penaltyActive: boolean;
  shadowArmy: Shadow[];
  intensityMultiplier: number;
  completionStreaks: Record<string, number>;
  currentStreak: number;
  bestStreak: number;
  totalDaysActive: number;
  lastBossRewardDate: string;
  alarms: Alarm[];
  ringtoneDataUrl: string | null;
  dailyLogs: Record<string, DailyLog>;
}

export type TabType = 'QUESTS' | 'STATS' | 'SKILLS' | 'HISTORY' | 'ALARMS';
