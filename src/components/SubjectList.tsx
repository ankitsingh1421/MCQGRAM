import { Calculator, BookOpen, Globe, Brain, ChevronRight } from 'lucide-react';
import { Subject } from '../data/mcqData';

interface SubjectListProps {
  subjects: Subject[];
  onSelectSubject: (subject: Subject) => void;
  onBack: () => void;
}

const iconMap = {
  calculator: Calculator,
  'book-open': BookOpen,
  globe: Globe,
  brain: Brain,
};

export default function SubjectList({ subjects, onSelectSubject, onBack }: SubjectListProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="font-medium">Back to Home</span>
        </button>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-3 text-gray-800">Select Subject</h1>
          <p className="text-lg text-gray-600">Choose a subject to begin your practice session</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {subjects.map((subject) => {
            const Icon = iconMap[subject.icon as keyof typeof iconMap];
            const hasChapters = subject.chapters.length > 0;

            return (
              <button
                key={subject.id}
                onClick={() => hasChapters && onSelectSubject(subject)}
                disabled={!hasChapters}
                className={`group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all text-left border border-gray-100 ${
                  hasChapters
                    ? 'hover:scale-105 cursor-pointer'
                    : 'opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold mb-2 text-gray-800">{subject.name}</h3>
                    <p className="text-gray-600 mb-4">{subject.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-blue-600">
                        {hasChapters
                          ? `${subject.chapters.length} ${subject.chapters.length === 1 ? 'chapter' : 'chapters'} available`
                          : 'Coming soon'}
                      </span>
                      {hasChapters && (
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                      )}
                    </div>
                  </div>
                </div>
                {!hasChapters && (
                  <div className="absolute top-4 right-4 bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full">
                    Coming Soon
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
