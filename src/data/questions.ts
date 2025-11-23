import type { Question } from '../types/assessment';
import { QuestionTypeEnum } from '../types/assessment';

export const questions: Question[] = [
  {
    id: 'q1',
    text: 'Q - 1: When starting a new adventure, you',
    type: QuestionTypeEnum.RADIO,
    options: [
      'Get energy from being with people and group activities',
      'Recharge energy through solo time and personal reflection',
    ],
  },
  {
    id: 'q2',
    text: 'Q - 2: When choosing activities, what is more important',
    type: QuestionTypeEnum.RADIO,
    options: [
      'Concrete information and verified reviews',
      'Intuition and new possibilities',
    ],
  },
  {
    id: 'q3',
    text: 'Q - 3: When deciding on risky challenges',
    type: QuestionTypeEnum.RADIO,
    options: [
      'Satisfy yourself using logical thinking come first',
      'Consider the emotions and feelings of companions',
    ],
  },
  {
    id: 'q4',
    text: 'Q - 4: When planning adventures',
    type: QuestionTypeEnum.RADIO,
    options: [
      'Systematic planning and scheduled itinerary',
      'Flexible and spontaneous progress are important',
    ],
  },
  {
    id: 'q5',
    text: 'Q - 5: SEA Activities Experience (Multiple selection)',
    type: QuestionTypeEnum.CHECKBOX,
    options: [
      'Surfing',
      'Scuba Diving',
      'Sailing',
      'Snorkeling',
      'Stand-up Paddleboarding',
      'Jet Skiing',
      'Kitesurfing',
      'Deep Sea Fishing',
      'Freediving',
      'Windsurfing',
      'Yacht Tours',
      'Spearfishing',
      'Ocean Swim',
      'Underwater Photography',
    ],
  },
  {
    id: 'q9',
    text: 'Q - 9: Adventure intensity preference',
    type: QuestionTypeEnum.SCALE,
    scaleRange: { min: 1, max: 10 },
    scaleLabels: {
      1: 'Safe and comfortable experiences (1-3)',
      4: 'Moderate risk and challenges (4-6)',
      7: 'High thrills and excitement (7-8)',
      9: 'Extreme challenges and new limits (9-10)',
    },
  },
];
