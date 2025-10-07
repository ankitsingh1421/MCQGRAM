import { BookOpen, ChevronRight } from 'lucide-react';
import { Subject, Chapter } from '../data/mcqData';

interface ChapterListProps {
  subject: Subject;
  onSelectChapter: (chapter: Chapter) => void;
  onBack: () => void;
}

export default function ChapterList({ subject, onSelectChapter, onBack }: ChapterListProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="font-medium">Back to Subjects</span>
        </button>

        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8 border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl flex items-center justify-center">
              <BookOpen className="w-7 h-7 text-blue-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{subject.name}</h1>
              <p className="text-gray-600">{subject.description}</p>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-sm text-gray-500">
              {subject.chapters.length} {subject.chapters.length === 1 ? 'chapter' : 'chapters'} available
            </p>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Select Chapter</h2>
          <p className="text-gray-600">Choose a chapter to start practicing</p>
        </div>

        <div className="grid gap-4">
          {subject.chapters.map((chapter, index) => (
            <button
              key={chapter.id}
              onClick={() => onSelectChapter(chapter)}
              className="group bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all text-left border border-gray-100 hover:border-blue-200 hover:scale-102"
            >
              <div className="flex items-center gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md">
                  {index + 1}
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-bold mb-1 text-gray-800 group-hover:text-blue-600 transition-colors">
                    {chapter.name}
                  </h3>
                  <p className="text-gray-600 mb-2">{chapter.description}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-blue-600 font-medium">
                      {chapter.questions.length} questions
                    </span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500">Practice mode</span>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
