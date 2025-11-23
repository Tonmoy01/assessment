import React from 'react';
import { QuestionCard } from './QuestionCard';
import { ProgressBar } from './ProgressBar';
import { useAssessment } from '../hooks/useAssessment';

const AssessmentPage: React.FC = () => {
  const {
    state,
    updateAnswer,
    getAnswer,
    nextPage,
    prevPage,
    canContinue,
    getCurrentPageQuestions,
  } = useAssessment();

  const currentQuestions = getCurrentPageQuestions();
  const isLastPage = state.currentPage === state.totalPages - 1;

  const getPageTitle = () => {
    switch (state.currentPage) {
      case 0:
        return 'Adventure DNA Test';
      case 1:
        return 'SEALS Experience Matrix';
      case 2:
        return 'Adventure Preferences';
      default:
        return 'Assessment';
    }
  };

  const getPageSubtitle = () => {
    switch (state.currentPage) {
      case 0:
      case 1:
      case 2:
        return 'Please select your prefer choose';
      default:
        return '';
    }
  };

  const handleComplete = () => {
    console.log('Assessment completed:', state.answers);
    alert('Assessment completed! Check console for results.');
  };

  return (
    <div className='fixed inset-0 w-screen bg-gray-100 flex flex-col'>
      {/* Mobile-safe full height container */}
      <div className='flex flex-col h-screen max-w-[375px] mx-auto w-full bg-gray-50'>
        {/* ===== Fixed Top Section ===== */}
        <div className='shrink-0 w-full px-4 pt-6 pb-4'>
          <div className='w-full max-w-[343px] mx-auto'>
            <ProgressBar
              currentPage={state.currentPage}
              totalPages={state.totalPages}
            />
            <div className='text-center mb-6 mt-4'>
              <h1 className='text-xl font-bold text-gray-900 mb-1'>
                {getPageTitle()}
              </h1>
              <p className='text-sm text-gray-600'>{getPageSubtitle()}</p>
            </div>
          </div>
        </div>

        {/* ===== Dynamic Middle Content (Scrolls if needed) ===== */}
        <div
          className='overflow-y-auto px-4 pb-6 scrollbar-hide h-[calc(100vh-220px)]'
          // style={{ height: 'calc(100vh - (140px + 80px))' }}
        >
          <div className='max-w-[343px] mx-auto space-y-4'>
            {currentQuestions.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
                answer={getAnswer(question.id)}
                onAnswerChange={updateAnswer}
              />
            ))}
          </div>
        </div>
        {/* <div className='flex-1 min-h-0 overflow-y-auto px-4 pb-6 scrollbar-hide'>
          <div className='max-w-[343px] mx-auto space-y-4'>
            {currentQuestions.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
                answer={getAnswer(question.id)}
                onAnswerChange={updateAnswer}
              />
            ))}
          </div>
        </div> */}

        {/* ===== Fixed Bottom Button Section ===== */}
        <div className='shrink-0 w-full px-4 py-4 bg-gray-50 border-t border-gray-200'>
          <div className='max-w-[343px] mx-auto'>
            <div className='flex justify-between items-center'>
              {state.currentPage > 0 && (
                <button
                  onClick={prevPage}
                  className='px-4 py-2.5 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors'
                >
                  Back
                </button>
              )}
              <div className='flex-1' />
              {isLastPage ? (
                <button
                  onClick={handleComplete}
                  disabled={!canContinue()}
                  className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    canContinue()
                      ? 'bg-lime-500 text-white hover:bg-lime-600 shadow-md'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Complete
                </button>
              ) : (
                <button
                  onClick={nextPage}
                  disabled={!canContinue()}
                  className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    canContinue()
                      ? 'bg-lime-500 text-white hover:bg-lime-600 shadow-md'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Continue
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentPage;
