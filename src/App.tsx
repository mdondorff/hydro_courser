import React, { useEffect, useState } from 'react';
import { COURSE_MODULES, getModuleById } from './data';
import type { Lesson } from './types/course';
import { ProgressProvider, useProgressStore } from './store/useProgressStore';
import { BottomNav, type NavTab } from './components/layout/BottomNav';
import { LessonRunner } from './components/lesson/LessonRunner';
import { PathView } from './components/views/PathView';
import { ReviewView } from './components/views/ReviewView';
import { FieldGuideView } from './components/views/FieldGuideView';
import { ProfileView } from './components/views/ProfileView';

interface ActiveSession {
  lesson: Lesson;
  mode: 'lesson' | 'review';
  moduleTitle?: string;
}

const AppShell: React.FC = () => {
  const { mistakeCount } = useProgressStore();
  const [activeTab, setActiveTab] = useState<NavTab>('path');
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab, activeSession]);

  const handleStartLesson = (lesson: Lesson) => {
    const mod = getModuleById(lesson.moduleId);
    setActiveSession({
      lesson,
      mode: 'lesson',
      moduleTitle: mod ? `Module ${mod.number} · ${mod.shortTitle}` : undefined,
    });
  };

  const handleStartReviewSession = (reviewLesson: Lesson) => {
    setActiveSession({
      lesson: reviewLesson,
      mode: 'review',
      moduleTitle: 'Solidify Review',
    });
  };

  if (activeSession) {
    return (
      <div className="min-h-screen bg-[#F7F5EE] dark:bg-slate-950 topo-surface">
        <LessonRunner
          lesson={activeSession.lesson}
          mode={activeSession.mode}
          moduleTitle={activeSession.moduleTitle}
          onExit={() => setActiveSession(null)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5EE] text-[#1E293B] dark:bg-slate-950 dark:text-slate-100 topo-surface">
      <main className="mx-auto min-h-screen w-full max-w-md pb-24">
        {activeTab === 'path' && (
          <PathView onStartLesson={handleStartLesson} />
        )}
        {activeTab === 'review' && (
          <ReviewView
            onStartReviewSession={handleStartReviewSession}
            onGoToPath={() => setActiveTab('path')}
          />
        )}
        {activeTab === 'guide' && <FieldGuideView />}
        {activeTab === 'profile' && <ProfileView />}
      </main>

      <BottomNav
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        mistakeCount={mistakeCount}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ProgressProvider modules={COURSE_MODULES}>
      <AppShell />
    </ProgressProvider>
  );
};

export default App;
