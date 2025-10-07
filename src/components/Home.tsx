import { BookOpen, Target, TrendingUp, Award } from 'lucide-react';

interface HomeProps {
  onStartTest: () => void;
}

export default function Home({ onStartTest }: HomeProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-green-600 rounded-full mb-6 shadow-lg">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            MCQ Master
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your ultimate platform for competitive exam preparation. Practice MCQs for government jobs and ace your exams.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Practice Mode</h3>
            <p className="text-gray-600 leading-relaxed">
              Practice at your own pace with instant feedback on every question
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
              <TrendingUp className="w-7 h-7 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Real-time Analytics</h3>
            <p className="text-gray-600 leading-relaxed">
              Track your performance with live accuracy percentage and score
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
            <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
              <Award className="w-7 h-7 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Multiple Subjects</h3>
            <p className="text-gray-600 leading-relaxed">
              Comprehensive coverage of Maths, English, GS, and Reasoning
            </p>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={onStartTest}
            className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-green-600 text-white px-12 py-5 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <span>Start Practice Test</span>
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
          <p className="mt-6 text-gray-500">No registration required. Start practicing now!</p>
        </div>

        <div className="mt-20 bg-gradient-to-br from-blue-600 to-green-600 rounded-3xl p-12 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Why Choose MCQ Master?</h2>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <span className="text-lg">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Instant Feedback</h4>
                  <p className="text-blue-50 text-sm">Know your answers immediately with color-coded results</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <span className="text-lg">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Chapter-wise Practice</h4>
                  <p className="text-blue-50 text-sm">Focus on specific topics to strengthen weak areas</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <span className="text-lg">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Exam-Ready Content</h4>
                  <p className="text-blue-50 text-sm">Questions designed for government job exams</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <span className="text-lg">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Progress Tracking</h4>
                  <p className="text-blue-50 text-sm">Monitor your accuracy and improvement over time</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
