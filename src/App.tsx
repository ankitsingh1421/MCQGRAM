import { useState } from 'react';
import Home from './components/Home';
import SubjectList from './components/SubjectList';
import ChapterList from './components/ChapterList';
import QuizView from './components/QuizView';
import { subjects } from './data/mcqData';
import { Subject, Chapter } from './data/mcqData';

type View = 'home' | 'subjects' | 'chapters' | 'quiz';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);

  const handleStartTest = () => {
    setCurrentView('subjects');
  };

  const handleSelectSubject = (subject: Subject) => {
    setSelectedSubject(subject);
    setCurrentView('chapters');
  };

  const handleSelectChapter = (chapter: Chapter) => {
    setSelectedChapter(chapter);
    setCurrentView('quiz');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedSubject(null);
    setSelectedChapter(null);
  };

  const handleBackToSubjects = () => {
    setCurrentView('subjects');
    setSelectedSubject(null);
    setSelectedChapter(null);
  };

  const handleBackToChapters = () => {
    setCurrentView('chapters');
    setSelectedChapter(null);
  };

  return (
    <>
      {currentView === 'home' && <Home onStartTest={handleStartTest} />}
      {currentView === 'subjects' && (
        <SubjectList subjects={subjects} onSelectSubject={handleSelectSubject} onBack={handleBackToHome} />
      )}
      {currentView === 'chapters' && selectedSubject && (
        <ChapterList subject={selectedSubject} onSelectChapter={handleSelectChapter} onBack={handleBackToSubjects} />
      )}
      {currentView === 'quiz' && selectedChapter && (
        <QuizView chapter={selectedChapter} onBack={handleBackToChapters} />
      )}
    </>
  );
}

export default App;
