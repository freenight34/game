'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import Starfield from '@/components/Starfield';
import HomePage from '@/components/HomePage';
import SpreadSelector from '@/components/SpreadSelector';
import QuestionInput from '@/components/QuestionInput';
import CardDrawing from '@/components/CardDrawing';
import ReadingResult from '@/components/ReadingResult';
import Encyclopedia from '@/components/Encyclopedia';
import CardDetail from '@/components/CardDetail';
import HistoryPanel from '@/components/HistoryPanel';
import { Sparkles, Home, BookOpen, History } from 'lucide-react';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.4
};

export default function App() {
  const { currentView, setView, loadHistory } = useAppStore();

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const renderView = () => {
    switch (currentView) {
      case 'home': return <HomePage />;
      case 'spread-select': return <SpreadSelector />;
      case 'question-input': return <QuestionInput />;
      case 'card-drawing': return <CardDrawing />;
      case 'reading-result': return <ReadingResult />;
      case 'encyclopedia': return <Encyclopedia />;
      case 'card-detail': return <CardDetail />;
      case 'history': return <HistoryPanel />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen relative">
      <Starfield />

      {/* Navigation */}
      {currentView !== 'home' && (
        <nav className="fixed top-0 left-0 right-0 z-40 glass border-b border-[var(--border)]">
          <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
            <button
              onClick={() => setView('home')}
              className="flex items-center gap-2 text-[var(--gold)] font-bold tracking-wider hover:opacity-80 transition-opacity"
            >
              <Sparkles size={20} />
              <span className="hidden sm:inline">神秘塔罗</span>
            </button>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setView('home')}
                className={`p-2 rounded-lg transition-colors ${
                  currentView === 'home'
                    ? 'bg-[var(--gold)]/20 text-[var(--gold)]'
                    : 'text-[var(--gold)] opacity-50 hover:opacity-100'
                }`}
                title="首页"
              >
                <Home size={18} />
              </button>
              <button
                onClick={() => setView('encyclopedia')}
                className={`p-2 rounded-lg transition-colors ${
                  currentView === 'encyclopedia'
                    ? 'bg-[var(--gold)]/20 text-[var(--gold)]'
                    : 'text-[var(--gold)] opacity-50 hover:opacity-100'
                }`}
                title="牌面图鉴"
              >
                <BookOpen size={18} />
              </button>
              <button
                onClick={() => setView('history')}
                className={`p-2 rounded-lg transition-colors ${
                  currentView === 'history'
                    ? 'bg-[var(--gold)]/20 text-[var(--gold)]'
                    : 'text-[var(--gold)] opacity-50 hover:opacity-100'
                }`}
                title="占卜历史"
              >
                <History size={18} />
              </button>
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className={currentView !== 'home' ? 'pt-14' : ''}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
