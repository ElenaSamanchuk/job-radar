import type { SkillTag } from '../types';
import {
  ALL_SURVEY_SKILLS,
  type SelfRating,
  type SurveyAnswers,
} from '../config/skillSurvey';

export type SkillLevel = 'strong' | 'partial' | 'quick_learn';

export interface ProfileSkill {
  id: SkillTag | string;
  label: string;
  level: SkillLevel;
}

export interface MatchProfile {
  skills: ProfileSkill[];
  hasSurvey: boolean;
}

function ratingToLevel(rating: SelfRating): SkillLevel | null {
  if (rating === 'confident') return 'strong';
  if (rating === 'with_ai' || rating === 'basic') return 'partial';
  if (rating === 'learning') return 'quick_learn';
  return null;
}

export function buildMatchProfileFromSurvey(answers: SurveyAnswers): MatchProfile {
  const byId = new Map<string, ProfileSkill>();

  for (const skill of ALL_SURVEY_SKILLS) {
    const rating = answers[skill.id];
    if (!rating || rating === 'none' || !skill.mapsTo) continue;
    const level = ratingToLevel(rating);
    if (!level) continue;

    const existing = byId.get(skill.mapsTo);
    if (!existing || levelRank(level) > levelRank(existing.level)) {
      byId.set(skill.mapsTo, { id: skill.mapsTo, label: skill.label, level });
    }
  }

  return {
    skills: [...byId.values()],
    hasSurvey: Object.values(answers).some(Boolean),
  };
}

function levelRank(level: SkillLevel): number {
  if (level === 'strong') return 3;
  if (level === 'partial') return 2;
  return 1;
}

/** Без опросника матчинг не считается — только подсказка заполнить профиль */
export function buildDefaultMatchProfile(): MatchProfile {
  return {
    hasSurvey: false,
    skills: [],
  };
}

export function getProfileSkill(profile: MatchProfile, skillId: string): ProfileSkill | undefined {
  return profile.skills.find((skill) => skill.id === skillId);
}
