import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppSplashLoader } from '@/components/ui/AppSplashLoader';
import { InstallAppBanner } from '@/components/ui/InstallAppBanner';
import { AuthProvider } from '@/contexts/AuthContext';
import { CurriculumProvider } from '@/contexts/CurriculumContext';
import { AuthPage } from '@/pages/AuthPage';
import { BusinessBlueprintPage } from '@/pages/BusinessBlueprintPage';
import { ChapterDetailPage } from '@/pages/ChapterDetailPage';
import { CourseOverviewPage } from '@/pages/CourseOverviewPage';
import { HomePage } from '@/pages/HomePage';
import { LearnPage } from '@/pages/LearnPage';
import { LessonReaderPage } from '@/pages/LessonReaderPage';
import { ModuleDetailPage } from '@/pages/ModuleDetailPage';
import { ProPage } from '@/pages/ProPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { QueryPage } from '@/pages/QueryPage';

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CurriculumProvider>
          <AppSplashLoader />
          <InstallAppBanner />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/learn/overview" element={<CourseOverviewPage />} />
            <Route path="/learn/blueprint" element={<BusinessBlueprintPage />} />
            <Route path="/learn/module/:moduleId" element={<ModuleDetailPage />} />
            <Route path="/learn/chapter/:chapterId" element={<ChapterDetailPage />} />
            <Route path="/learn/lesson/:lessonId" element={<LessonReaderPage />} />
            <Route path="/query" element={<QueryPage />} />
            <Route path="/pro" element={<ProPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </CurriculumProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
