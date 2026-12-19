import {
  ContestStaffTaskBalloonDetails,
  ContestStaffTaskFlags,
  ContestStaffTaskPrintDetails,
  ContestStaffTaskStatus,
  ContestStaffTaskType,
} from '../types/index.js';
import { UserOrganizationBasicInfoResponseDto } from './user.js';

type ContestStaffTaskBaseResponseDto = {
  key: string,
  status: ContestStaffTaskStatus,
  participant: UserOrganizationBasicInfoResponseDto,
  // ContestParticipantData.location of the participant, '' when it has none
  location: string,
  createdAt: number,
  takenAt: number | null,
  assignedTo: UserOrganizationBasicInfoResponseDto | null,
  runner: string,
  completedAt: number | null,
  completedBy: UserOrganizationBasicInfoResponseDto | null,
  cancelledAt: number | null,
  flags: ContestStaffTaskFlags,
};

// the staff gets the submission as id and time only, never a link to its source code
export type ContestStaffTaskBalloonResponseDto = ContestStaffTaskBaseResponseDto & {
  type: ContestStaffTaskType.BALLOON,
  details: Omit<ContestStaffTaskBalloonDetails, 'problemId'> & { problemKey: string },
};

export type ContestStaffTaskPrintResponseDto = ContestStaffTaskBaseResponseDto & {
  type: ContestStaffTaskType.PRINT,
  details: ContestStaffTaskPrintDetails,
};

// GET /contest/:key/staff/tasks
export type ContestStaffTaskResponseDto = ContestStaffTaskBalloonResponseDto | ContestStaffTaskPrintResponseDto;

// POST /contest/:key/staff/tasks/:taskKey/:action
export type ContestStaffTaskActionDto = {
  // only for the take action
  runner?: string,
};

// PUT /contest/:key/participants/locations: bulk import (CSV nickname,location); the listed locations are overwritten
export type UpsertContestParticipantsLocationsDto = {
  locations: { nickname: string, location: string }[],
};

export type ContestParticipantsLocationsResponseDto = {
  updated: number,
  // the nicknames that are not participants of the contest, reported instead of silently skipped
  unknownNicknames: string[],
};
