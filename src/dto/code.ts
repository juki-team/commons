import { JudgingFile } from '../types/index.js';

export interface CodeRunDto {
  runId: string;
  timeLimit: number,
  memoryLimit: number,
  files: (JudgingFile & { source: string, isInput: boolean, isEntryPoint: boolean, toCompile: boolean })[],
}
