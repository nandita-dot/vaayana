import React, { useEffect } from 'react';
import { BrowserRouter, HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { TeacherWorkspace } from './pages/TeacherWorkspace';
import { ClassroomExperience } from './pages/ClassroomExperience';
import { LibraryPage } from './pages/LibraryPage';
import { LessonView } from './pages/LessonView';
import { MotionBackground } from './components/animations/MotionBackground';
import { UpdateNotification } from './components/UpdateNotification';

/**
 * Automatically scrolls to top on route navigation to prevent
 * content from starting displaced under the sticky navbar.
 */
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full relative z-10"
      >
        <Routes location={location}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/teacher" element={<TeacherWorkspace />} />
          <Route path="/classroom" element={<ClassroomExperience />} />
          <Route path="/classroom/:id" element={<LessonView />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/lesson/:id" element={<LessonView />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

const Layout: React.FC = () => {
  const location = useLocation();
  const isLessonMode = location.pathname.startsWith('/lesson/') || (location.pathname.startsWith('/classroom/') && location.pathname !== '/classroom');
  const isLanding = location.pathname === '/';
  const isClassroom = location.pathname.startsWith('/lesson/') || location.pathname.startsWith('/classroom/');

  return (
    <div className="min-h-screen flex flex-col bg-[#111114] text-[#EDE5F7] font-sans antialiased selection:bg-[#7950B8] selection:text-white relative">
      {/* Universal Subtle Classroom Chalkboard Texture */}
      <MotionBackground classroomMode={isClassroom} />

      {/* Hide global navbar during active classroom presentation to prevent double-header conflict */}
      {!isLessonMode && <Navbar />}
      
      <main className={`flex-1 w-full mx-auto relative z-10 ${
        isLessonMode 
          ? 'max-w-7xl px-3 sm:px-5 py-3 sm:py-4' 
          : isLanding 
          ? 'w-full' 
          : 'max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8'
      }`}>
        <AnimatedRoutes />
      </main>

      {/* Persistent Application-Wide Global Footer in Natural Page Flow */}
      <Footer isLessonMode={isLessonMode} />

      {/* Desktop Automatic Update Notifications */}
      <UpdateNotification />
    </div>
  );
};

export const App: React.FC = () => {
  // Use HashRouter when running under file:// protocol (Electron packaged build)
  // to prevent file:/// root clobbering, while preserving BrowserRouter for web/dev mode
  const RouterComponent = typeof window !== 'undefined' && window.location.protocol === 'file:' ? HashRouter : BrowserRouter;

  return (
    <LanguageProvider>
      <RouterComponent>
        <ScrollToTop />
        <Layout />
      </RouterComponent>
    </LanguageProvider>
  );
};

export default App;
