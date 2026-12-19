// Contest staff task queue: the physical actions the staff of an on-site contest carry out (deliver a balloon on the
// first accepted of a participant on a problem, deliver a print request). See juki-team/judge-ui#10.
// Everything is scoped to one contest: a mirror contest sharing the problems has its own tasks, first solves and colors.

export enum ContestStaffTaskType {
  BALLOON = 'BALLOON',
  PRINT = 'PRINT',
}

// PENDING ─take→ IN_PROGRESS ─complete→ DONE
// IN_PROGRESS ─release→ PENDING
// PENDING | IN_PROGRESS ─cancel→ CANCELLED ─reopen→ PENDING
// (see CONTEST_STAFF_TASK_TRANSITIONS and canApplyContestStaffTaskAction)
export enum ContestStaffTaskStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
  CANCELLED = 'CANCELLED',
}

// the path segment of POST /contest/:key/staff/tasks/:taskKey/:action
export enum ContestStaffTaskAction {
  TAKE = 'take',
  RELEASE = 'release',
  COMPLETE = 'complete',
  CANCEL = 'cancel',
  REOPEN = 'reopen',
}

export type ContestStaffTaskColor = {
  color: string, // hex, as ContestProblem.color
  colorName: string, // as ContestProblem.colorName, '' when the problem has none
};

export type ContestStaffTaskBalloonDetails = {
  problemId: string,
  // snapshot taken when the task is created: a DONE task keeps the color actually delivered, the pending ones follow a
  // change of the color of the problem (and keep the previous one to show the change)
  problemIndex: string,
  color: string,
  colorName: string,
  previousColor: ContestStaffTaskColor | null,
  firstSolve: boolean,
  // the first accepted submission of the participant on the problem in this contest (it moves after a rejudge)
  submissionId: string,
  submittedAt: number,
};

export type ContestStaffTaskPrintDetails = {
  fileName: string,
  pages: number,
};

export type ContestStaffTaskFlags = {
  // the accepted was lost (rejudge) after the balloon was delivered
  retrieveBalloon: boolean,
  // the first solve of the problem moved to another participant (rejudge) after this task was created
  firstSolveMoved: boolean,
};

type ContestStaffTaskBaseDocument = {
  key: string,
  contestId: string,
  // user or team id of a participant of the contest: the submissions of the administrators, managers, guests and
  // spectators never create tasks
  participantId: string,
  status: ContestStaffTaskStatus,
  flags: ContestStaffTaskFlags,
  createdAt: number,
  takenAt: number | null,
  // the staff user that took the task
  assignedUserId: string | null,
  // optional free text: the physical person carrying the task out
  runner: string,
  completedAt: number | null,
  completedUserId: string | null,
  cancelledAt: number | null,
};

export type ContestStaffTaskBalloonDocument = ContestStaffTaskBaseDocument & {
  type: ContestStaffTaskType.BALLOON,
  details: ContestStaffTaskBalloonDetails,
};

export type ContestStaffTaskPrintDocument = ContestStaffTaskBaseDocument & {
  type: ContestStaffTaskType.PRINT,
  details: ContestStaffTaskPrintDetails,
};

// at most one BALLOON task for each (contestId, participantId, details.problemId): a regained accepted reopens it
export type ContestStaffTaskDocument = ContestStaffTaskBalloonDocument | ContestStaffTaskPrintDocument;

// the per-contest data of a participant (user or team), not of the global user: the same user sits in different
// places in different contests
export type ContestParticipantData = {
  // free text, e.g. "Table 12" or "Lab 2 – 12"
  location: string,
};
