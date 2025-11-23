import React from 'react';
import type { Question, Answer } from '../types/assessment';
import { QuestionTypeEnum } from '../types/assessment';

interface QuestionCardProps {
  question: Question;
  answer?: Answer;
  onAnswerChange: (answer: Answer) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  answer,
  onAnswerChange,
}) => {
  const handleRadioChange = (value: string) => {
    onAnswerChange({
      questionId: question.id,
      value,
    });
  };

  const handleCheckboxChange = (option: string, checked: boolean) => {
    const currentValues = (answer?.value as string[]) || [];
    const newValues = checked
      ? [...currentValues, option]
      : currentValues.filter((v) => v !== option);

    onAnswerChange({
      questionId: question.id,
      value: newValues,
    });
  };

  const handleScaleChange = (value: number) => {
    onAnswerChange({
      questionId: question.id,
      value,
    });
  };

  const renderOptions = () => {
    switch (question.type) {
      case QuestionTypeEnum.RADIO:
        return (
          <div className='space-y-2'>
            {question.options?.map((option, index) => (
              <label
                key={index}
                className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:border-lime-400 ${
                  answer?.value === option
                    ? 'border-lime-500 bg-lime-50'
                    : 'border-gray-200 bg-white hover:bg-gray-50'
                }`}
              >
                <input
                  type='radio'
                  name={question.id}
                  value={option}
                  checked={answer?.value === option}
                  onChange={() => handleRadioChange(option)}
                  className='sr-only'
                />
                <div
                  className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                    answer?.value === option
                      ? 'border-lime-500 bg-lime-500'
                      : 'border-gray-300'
                  }`}
                >
                  {answer?.value === option && (
                    <div className='w-2 h-2 rounded-full bg-white'></div>
                  )}
                </div>
                <span className='text-sm text-gray-700 leading-relaxed'>
                  {option}
                </span>
              </label>
            ))}
          </div>
        );

      case QuestionTypeEnum.CHECKBOX: {
        const selectedValues = (answer?.value as string[]) || [];
        const experienced = [
          'Surfing',
          'Scuba Diving',
          'Sailing',
          'Snorkeling',
          'Stand-up Paddleboarding',
          'Jet Skiing',
        ];
        const interested = [
          'Kitesurfing',
          'Deep Sea Fishing',
          'Freediving',
          'Windsurfing',
          'Yacht Tours',
          'Spearfishing',
        ];
        const notInterested = ['Ocean Swim', 'Underwater Photography'];

        return (
          <div className='space-y-4'>
            <div>
              <h4 className='text-sm font-medium text-gray-900 mb-2'>
                Experienced
              </h4>
              <div className='grid grid-cols-2 gap-1.5'>
                {experienced.map((option) => (
                  <label
                    key={option}
                    className={`flex items-center justify-center p-2.5 rounded-lg cursor-pointer transition-all duration-200 ${
                      selectedValues.includes(option)
                        ? 'bg-lime-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <input
                      type='checkbox'
                      checked={selectedValues.includes(option)}
                      onChange={(e) =>
                        handleCheckboxChange(option, e.target.checked)
                      }
                      className='sr-only'
                    />
                    <span className='text-xs font-medium text-center'>
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className='text-sm font-medium text-gray-900 mb-2'>
                Interested
              </h4>
              <div className='grid grid-cols-2 gap-1.5'>
                {interested.map((option) => (
                  <label
                    key={option}
                    className={`flex items-center justify-center p-2.5 rounded-lg cursor-pointer transition-all duration-200 ${
                      selectedValues.includes(option)
                        ? 'bg-lime-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <input
                      type='checkbox'
                      checked={selectedValues.includes(option)}
                      onChange={(e) =>
                        handleCheckboxChange(option, e.target.checked)
                      }
                      className='sr-only'
                    />
                    <span className='text-xs font-medium text-center'>
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className='text-sm font-medium text-gray-900 mb-2'>
                Not interested in water activities
              </h4>
              <div className='grid grid-cols-1 gap-1.5'>
                {notInterested.map((option) => (
                  <label
                    key={option}
                    className={`flex items-center justify-center p-2.5 rounded-lg cursor-pointer transition-all duration-200 ${
                      selectedValues.includes(option)
                        ? 'bg-lime-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <input
                      type='checkbox'
                      checked={selectedValues.includes(option)}
                      onChange={(e) =>
                        handleCheckboxChange(option, e.target.checked)
                      }
                      className='sr-only'
                    />
                    <span className='text-xs font-medium text-center'>
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
      }

      case QuestionTypeEnum.SCALE: {
        const currentValue = answer?.value as number;
        return (
          <div className='space-y-4'>
            <div className='text-center'>
              <span className='text-sm text-gray-600'>(Scale 1-10)</span>
            </div>

            <div className='grid grid-cols-5 gap-2'>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  onClick={() => handleScaleChange(num)}
                  className={`w-10 h-10 rounded-full border-2 text-sm font-semibold transition-all duration-200 ${
                    currentValue === num
                      ? 'border-lime-500 bg-lime-500 text-white shadow-md'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-lime-400'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>

            {question.scaleLabels && (
              <div className='space-y-2 text-xs text-gray-600'>
                {Object.entries(question.scaleLabels).map(
                  ([range, description]) => (
                    <div key={range} className='flex items-start'>
                      <div className='w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5 mr-2 flex-shrink-0'></div>
                      <span>{description}</span>
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        );
      }

      default:
        return null;
    }
  };

  return (
    <div className='bg-white rounded-xl shadow-sm p-4 mb-4'>
      <h3 className='text-base font-semibold text-gray-900 mb-4'>
        {question.text}
      </h3>
      {renderOptions()}
    </div>
  );
};
