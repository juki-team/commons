import {
  ContestRole,
  ContestStaffTaskAction,
  ContestStaffTaskStatus,
  ContestStatus,
  ProblemVerdict,
  Role,
} from '../types/index.js';

// the verdicts a contest can choose to count as an attempt with penalty
export const CONTEST_PENALTY_VERDICTS_OPTIONS: ProblemVerdict[] = [
  ProblemVerdict.WA,
  ProblemVerdict.TLE,
  ProblemVerdict.MLE,
  ProblemVerdict.RE,
  ProblemVerdict.PE,
  ProblemVerdict.PA,
  ProblemVerdict.CE,
];

// every one but the compilation error, as in the ICPC
export const DEFAULT_CONTEST_PENALTY_VERDICTS: ProblemVerdict[] = [
  ProblemVerdict.WA,
  ProblemVerdict.TLE,
  ProblemVerdict.MLE,
  ProblemVerdict.RE,
  ProblemVerdict.PE,
  ProblemVerdict.PA,
];

export const CONTEST_STATUS: {
  [key in ContestStatus]: {
    value: ContestStatus,
    label: string,
    description: string
  }
} = {
  [ContestStatus.PUBLIC]: {
    value: ContestStatus.PUBLIC,
    label: 'public',
    description: 'the contest will appear in the contest list and the users will have access according to their roles',
  },
  [ContestStatus.RESERVED]: {
    value: ContestStatus.RESERVED,
    label: 'reserved',
    description: 'the contest will appear in the contest list only for contest members and the users will have access according to their roles',
  },
  [ContestStatus.ARCHIVED]: {
    value: ContestStatus.ARCHIVED,
    label: 'archived',
    description: 'the contest will not appear for anyone, contact the administrator to see it again',
  },
};

export const CONTEST_ROLE: { [key in ContestRole]: { value: ContestRole, label: string, level: number } } = {
  [Role.RESTRICTED]: { value: Role.RESTRICTED, label: 'restricted', level: 7 },
  [Role.GUEST]: { value: Role.GUEST, label: 'guest', level: 6 },
  [Role.REGULAR]: { value: Role.REGULAR, label: 'regular', level: 5 },
  [Role.CREATOR]: { value: Role.CREATOR, label: 'creator', level: 4 },
  [Role.MANAGER]: { value: Role.MANAGER, label: 'manager', level: 3 },
  [Role.MASTER]: { value: Role.MASTER, label: 'master', level: 2 },
  [Role.ADMIN]: { value: Role.ADMIN, label: 'admin', level: 1 },
  [Role.SUPER_ADMIN]: { value: Role.SUPER_ADMIN, label: 'super admin', level: 0 },
};

// the lifecycle of a staff task: the statuses an action can be applied on and the status it leaves. The API applies it
// atomically (compare-and-set on the status), so two staff members can not take the same task
export const CONTEST_STAFF_TASK_TRANSITIONS: {
  [key in ContestStaffTaskAction]: { from: ContestStaffTaskStatus[], to: ContestStaffTaskStatus, onlyJudges: boolean }
} = {
  [ContestStaffTaskAction.TAKE]: {
    from: [ ContestStaffTaskStatus.PENDING ],
    to: ContestStaffTaskStatus.IN_PROGRESS,
    onlyJudges: false,
  },
  [ContestStaffTaskAction.RELEASE]: {
    from: [ ContestStaffTaskStatus.IN_PROGRESS ],
    to: ContestStaffTaskStatus.PENDING,
    onlyJudges: false,
  },
  [ContestStaffTaskAction.COMPLETE]: {
    from: [ ContestStaffTaskStatus.IN_PROGRESS ],
    to: ContestStaffTaskStatus.DONE,
    onlyJudges: false,
  },
  [ContestStaffTaskAction.CANCEL]: {
    from: [ ContestStaffTaskStatus.PENDING, ContestStaffTaskStatus.IN_PROGRESS ],
    to: ContestStaffTaskStatus.CANCELLED,
    onlyJudges: true,
  },
  [ContestStaffTaskAction.REOPEN]: {
    from: [ ContestStaffTaskStatus.CANCELLED ],
    to: ContestStaffTaskStatus.PENDING,
    onlyJudges: true,
  },
};
