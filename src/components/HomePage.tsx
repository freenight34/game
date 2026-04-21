'use client';

import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { getDailyCard } from '@/lib/tarot-data';
import { Sparkles, BookOpen, History, Wand2 } from 'lucide-react';
import TarotCard from './TarotCard';
import { useEffect } from 'react';

export default function HomePage() {
  const { setView, loadHistory } = useAppStore();
  const dailyCard = getDailyCard();

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-4"
        >
          <Sparkles className="mx-auto text-[var(--gold)]" size={48} />
        </motion.div>
        <h1 className="text-5xl md:text-7xl font-bold text-gold-gradient mb-4 tracking-wider">
          神秘塔罗
        </h1>
        <p className="text-[var(--muted-foreground)] text-lg md:text-xl tracking-widest">
          探索命运的奥秘，聆听灵魂的低语
        </p>
      </motion.div>

      {/* Daily Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mb-12 text-center"
      >
        <h2 className="text-[var(--gold)] text-lg mb-4 tracking-wider flex items-center justify-center gap-2">
          <Wand2 size={18} />
          每日一卡
          <Wand2 size={18} />
        </h2>
        <TarotCard card={dailyCard} isFlipped size="lg" />
        <p className="text-[var(--muted-foreground)] text-sm mt-4 max-w-sm mx-auto">
          {dailyCard.keywords.slice(0, 3).join(' · ')}
        </p>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 w-full max-w-lg"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setView('spread-select')}
          className="flex-1 py-4 px-6 rounded-xl btn-shimmer text-[var(--purple-deep)] font-bold text-lg tracking-wider animate-pulse-glow"
        >
          <div className="flex items-center justify-center gap-2">
            <Sparkles size={20} />
            开始占卜
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setView('encyclopedia')}
          className="flex-1 py-4 px-6 rounded-xl mystical-border text-[var(--gold)] font-medium text-base tracking-wider hover:bg-[var(--accent)] transition-colors"
        >
          <div className="flex items-center justify-center gap-2">
            <BookOpen size={18} />
            牌面图鉴
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setView('history')}
          className="flex-1 py-4 px-6 rounded-xl mystical-border text-[var(--gold)] font-medium text-base tracking-wider hover:bg-[var(--accent)] transition-colors"
        >
          <div className="flex items-center justify-center gap-2">
            <History size={18} />
            占卜历史
          </div>
        </motion.button>
      </motion.div>

      {/* Decorative dividers */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-16 flex items-center gap-3"
      >
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-[var(--gold)] opacity-40" />
        <span className="text-[var(--gold)] opacity-40 text-sm">✦ ✦ ✦</span>
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-[var(--gold)] opacity-40" />
      </motion.div>
    </div>
  );
}
