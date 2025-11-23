import { useState } from 'react';
import type { AssessmentState } from '../types/assessment';
import type { Answer } from '../types/assessment';
import type { Question } from '../types/assessment';
import { questions } from '../data/questions';
import { QuestionTypeEnum } from '../types/assessment';

export const useAssessment = () => {
  const [state, setState] = useState<AssessmentState>({
    currentPage: 0,
    answers: [],
    totalPages: 3,
  });

  const updateAnswer = (answer: Answer) => {
    setState((prev) => ({
      ...prev,
      answers: [
        ...prev.answers.filter((a) => a.questionId !== answer.questionId),
        answer,
      ],
    }));
  };

  const getAnswer = (questionId: string): Answer | undefined => {
    return state.answers.find((a) => a.questionId === questionId);
  };

  const nextPage = () => {
    setState((prev) => ({
      ...prev,
      currentPage: Math.min(prev.currentPage + 1, prev.totalPages - 1),
    }));
  };

  const prevPage = () => {
    setState((prev) => ({
      ...prev,
      currentPage: Math.max(prev.currentPage - 1, 0),
    }));
  };

  const canContinue = (): boolean => {
    const currentPageQuestions = getCurrentPageQuestions();
    return currentPageQuestions.every((question) => {
      const answer = getAnswer(question.id);
      if (!answer) return false;

      if (question.type === QuestionTypeEnum.CHECKBOX) {
        return Array.isArray(answer.value) && answer.value.length > 0;
      }

      return answer.value !== undefined && answer.value !== '';
    });
  };

  const getCurrentPageQuestions = (): Question[] => {
    switch (state.currentPage) {
      case 0:
        return questions.slice(0, 4); // Q1-Q4
      case 1:
        return questions.slice(4, 5); // Q5 (SEA Activities)
      case 2:
        return questions.slice(5, 6); // Q9 (Adventure intensity)
      default:
        return [];
    }
  };

  return {
    state,
    updateAnswer,
    getAnswer,
    nextPage,
    prevPage,
    canContinue,
    getCurrentPageQuestions,
  };
};
