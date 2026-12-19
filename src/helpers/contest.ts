import { CONTEST_STAFF_TASK_TRANSITIONS, DEFAULT_CONTEST_PENALTY_VERDICTS, MAX_DATE, MIN_DATE } from '../constants/index.js';
import {
  ContestSettings,
  ContestStaffTaskAction,
  ContestStaffTaskStatus,
} from '../types/index.js';

export const isEndlessContest = (settings: Pick<ContestSettings, 'startsAt' | 'frozenAt' | 'silencedAt' | 'endsAt' | 'penalty'> | undefined) => {
  return settings?.startsAt === MIN_DATE.getTime()
    && settings?.frozenAt === MAX_DATE.getTime()
    && settings?.silencedAt === MAX_DATE.getTime()
    && settings?.endsAt === MAX_DATE.getTime()
    && settings?.penalty === 0;
};

export const isGlobalContest = (settings: Pick<ContestSettings, 'startsAt' | 'frozenAt' | 'silencedAt' | 'endsAt' | 'penalty'> | undefined) => {
  return settings?.startsAt === 0
    && settings?.frozenAt === 0
    && settings?.silencedAt === 0
    && settings?.endsAt === 0
    && settings?.penalty === 0;
};

// the verdicts that count as an attempt and add the penalty: the ones of the contest, or the default when it has none
export const getContestPenaltyVerdicts = (settings: Pick<ContestSettings, 'penaltyVerdicts'> | undefined) => {
  return settings?.penaltyVerdicts ?? DEFAULT_CONTEST_PENALTY_VERDICTS;
};

export const isPastContest = (settings: Pick<ContestSettings, 'endsAt'> | undefined) => {
  return Date.now() > (settings?.endsAt ?? 0);
};

export const isFutureContest = (settings: Pick<ContestSettings, 'startsAt'> | undefined) => {
  return (settings?.startsAt ?? 0) > Date.now();
};

// the staff settings of the contest, false when missing; the balloons need the staff task queue enabled
export const getContestStaffSettings = (settings: Pick<ContestSettings, 'staffEnabled' | 'balloonsEnabled'> | undefined) => {
  const staffEnabled = !!settings?.staffEnabled;
  return {
    staffEnabled,
    balloonsEnabled: staffEnabled && !!settings?.balloonsEnabled,
  };
};

// whether the action can be applied on a task with the status, by a judge (administrator, manager) of the contest or
// by a staff member
export const canApplyContestStaffTaskAction = (
  action: ContestStaffTaskAction,
  status: ContestStaffTaskStatus,
  isJudge: boolean,
) => {
  const transition = CONTEST_STAFF_TASK_TRANSITIONS[action];
  return !!transition && transition.from.includes(status) && (isJudge || !transition.onlyJudges);
};
