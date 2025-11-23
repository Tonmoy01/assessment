export enum QuestionTypeEnum {
  RADIO = 1,
  CHECKBOX = 2,
  SCALE = 3,
  TEXT = 4,
  DATE = 5,
}

export interface Question {
  id: string;
  text: string;
  type: QuestionTypeEnum;
  options?: string[];
  scaleRange?: { min: number; max: number };
  scaleLabels?: { [key: number]: string };
}

export interface Answer {
  questionId: string;
  value: string | string[] | number;
}

export interface AssessmentState {
  currentPage: number;
  answers: Answer[];
  totalPages: number;
}
