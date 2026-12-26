import React from 'react';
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
  if (loading) {
    return <div className="min-h-screen bg-[#FAF8F5]" />;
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
