import { useState, useEffect } from 'react';
import { Check, X, TrendingUp, Target } from 'lucide-react';
import { Chapter } from '../data/mcqData';

interface QuizViewProps {
  chapter: Chapter;
  onBack: () => void;
}

type Answer = {
  questionId: string;
  selected: 'a' | 'b' | 'c' | 'd';
  isCorrect: boolean;
};

export default function QuizView({ chapter, onBack }: QuizViewProps) {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [stats, setStats] = useState({ correct: 0, total: 0, percentage: 0 });

  useEffect(() => {
    const correct = answers.filter((a) => a.isCorrect).length;
    const total = answers.length;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    setStats({ correct, total, percentage });
  }, [answers]);

  const handleAnswer = (questionId: string, selected: 'a' | 'b' | 'c' | 'd', correctAnswer: 'a' | 'b' | 'c' | 'd') => {
    const isCorrect = selected === correctAnswer;
    setAnswers((prev) => {
      const existingIndex = prev.findIndex((a) => a.questionId === questionId);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = { questionId, selected, isCorrect };
        return updated;
      }
      return [...prev, { questionId, selected, isCorrect }];
    });
  };

  const getAnswerState = (questionId: string, option: 'a' | 'b' | 'c' | 'd') => {
    const answer = answers.find((a) => a.questionId === questionId);
    if (!answer) return 'unselected';
    if (answer.selected === option) {
      return answer.isCorrect ? 'correct' : 'incorrect';
    }
    return 'unselected';
  };

  const getOptionClass = (state: string) => {
    switch (state) {
      case 'correct':
        return 'bg-green-100 border-green-500 text-green-800 ring-2 ring-green-300';
      case 'incorrect':
        return 'bg-red-100 border-red-500 text-red-800 ring-2 ring-red-300';
      default:
        return 'bg-white border-gray-200 text-gray-700 hover:border-blue-400 hover:bg-blue-50';
    }
  };

  const getOptionIcon = (state: string) => {
    switch (state) {
      case 'correct':
        return <Check className="w-5 h-5" />;
      case 'incorrect':
        return <X className="w-5 h-5" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="sticky top-0 bg-white border-b border-gray-200 shadow-sm z-10">
        <div className="container mx-auto px-4 py-4 max-w-6xl">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="font-medium">Back</span>
            </button>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-600">
                  Score: <span className="text-blue-600 font-bold">{stats.correct}/{stats.total}</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-600">
                  Accuracy: <span className="text-green-600 font-bold">{stats.percentage}%</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8 border border-gray-100">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{chapter.name}</h1>
          <p className="text-gray-600">{chapter.description}</p>
          <div className="mt-4 flex items-center gap-4 text-sm">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
              {chapter.questions.length} Questions
            </span>
            <span className="text-gray-500">Practice Mode</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
          {chapter.questions.map((question) => (
            <div
              key={question.id}
              className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-bold text-gray-800 mb-4 pb-3 border-b border-gray-100">
                Q{question.questionNumber}
              </h3>
              <div className="space-y-2">
                {(['a', 'b', 'c', 'd'] as const).map((option) => {
                  const state = getAnswerState(question.id, option);
                  return (
                    <button
                      key={option}
                      onClick={() => handleAnswer(question.id, option, question.correctAnswer)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border-2 transition-all font-medium ${getOptionClass(
                        state
                      )}`}
                    >
                      <span className="uppercase">{option}</span>
                      {getOptionIcon(state)}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {answers.length > 0 && (
          <div className="bg-gradient-to-br from-blue-600 to-green-600 rounded-2xl p-8 text-white shadow-xl">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center">Your Performance</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                  <div className="text-4xl font-bold mb-2">{stats.total}</div>
                  <div className="text-blue-100">Questions Attempted</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                  <div className="text-4xl font-bold mb-2">{stats.correct}</div>
                  <div className="text-blue-100">Correct Answers</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                  <div className="text-4xl font-bold mb-2">{stats.percentage}%</div>
                  <div className="text-blue-100">Accuracy</div>
                </div>
              </div>
              <div className="mt-8 text-center">
                <div className="text-sm text-blue-100 mb-2">Overall Progress</div>
                <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full transition-all duration-500"
                    style={{ width: `${(stats.total / chapter.questions.length) * 100}%` }}
                  />
                </div>
                <div className="mt-2 text-sm text-blue-100">
                  {stats.total} of {chapter.questions.length} questions answered
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
