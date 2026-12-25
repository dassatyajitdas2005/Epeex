import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppSplashLoader } from '@/components/ui/AppSplashLoader';
import { InstallAppBanner } from '@/components/ui/InstallAppBanner';
import { NetworkStatusBanner } from '@/components/ui/NetworkStatusBanner';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { CurriculumProvider } from '@/contexts/CurriculumContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { AuthPage } from '@/pages/AuthPage';
import { BusinessBlueprintPage } from '@/pages/BusinessBlueprintPage';
import { BusinessDictionaryPage } from '@/pages/BusinessDictionaryPage';
import { BusinessIdeaDetailPage } from '@/pages/BusinessIdeaDetailPage';
import { BusinessIdeasPage } from '@/pages/BusinessIdeasPage';
import { ChapterDetailPage } from '@/pages/ChapterDetailPage';
import { CourseOverviewPage } from '@/pages/CourseOverviewPage';
import { HomePage } from '@/pages/HomePage';
import { LandingPage } from '@/pages/LandingPage';
import { LearnPage } from '@/pages/LearnPage';
import { LessonReaderPage } from '@/pages/LessonReaderPage';
import { ModuleDetailPage } from '@/pages/ModuleDetailPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { ProPage } from '@/pages/ProPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { TermsPage } from '@/pages/TermsPage';

const RootRoute: React.FC = () => {
  const { firebaseUser, loading } = useAuth();
  const [takingLong, setTakingLong] = useState(false);

  useEffect(() => {
    if (!loading) {
      setTakingLong(false);
      return;
    }
    const timer = window.setTimeout(() => setTakingLong(true), 5000);
    return () => window.clearTimeout(timer);
  }, [loading]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex flex-col items-center justify-center px-6 text-center gap-4">
        {takingLong && (
          <div className="max-w-sm space-y-2.5">
            <p className="text-sm font-bold text-[#111827]">
              Slow network or connection issue
            </p>
            <p className="text-xs text-slate-500">
              Please turn on internet on your device or check your network connection.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center rounded-full bg-[#FF5A5F] px-4 py-2 text-xs font-bold text-white hover:bg-[#E0484D] transition-colors cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}
      </div>
    );
  }
  return firebaseUser ? <HomePage /> : <LandingPage />;
};

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ThemeProvider>
          <CurriculumProvider>
            <AppSplashLoader />
            <NetworkStatusBanner />
            <InstallAppBanner />
            <Routes>
              <Route path="/" element={<RootRoute />} />
              <Route path="/learn" element={<LearnPage />} />
              <Route path="/learn/dictionary" element={<BusinessDictionaryPage />} />
              <Route path="/learn/overview" element={<CourseOverviewPage />} />
              <Route path="/learn/blueprint" element={<BusinessBlueprintPage />} />
              <Route path="/learn/module/:moduleId" element={<ModuleDetailPage />} />
              <Route path="/learn/chapter/:chapterId" element={<ChapterDetailPage />} />
              <Route path="/learn/lesson/:lessonId" element={<LessonReaderPage />} />
              <Route path="/bi" element={<BusinessIdeasPage />} />
              <Route path="/bi/:ideaId" element={<BusinessIdeaDetailPage />} />
              <Route path="/pro" element={<ProPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </CurriculumProvider>
        </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
