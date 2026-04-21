'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { ArrowLeft, Sparkles } from 'lucide-react';
import TarotCard from './TarotCard';

export default function CardDrawing() {
  const { drawnCards, flipCard, setView, selectedSpread, question } = useAppStore();
  const [showContinue, setShowContinue] = useState(false);
  const hasShownRef = useRef(false);

  useEffect(() => {
    const flipped = drawnCards.length > 0 && drawnCards.every(c => c.isFlipped);
    if (flipped && !hasShownRef.current) {
      hasShownRef.current = true;
      const timer = setTimeout(() => setShowContinue(true), 800);
      return () => clearTimeout(timer);
    }
  }, [drawnCards]);

  const handleGetReading = () => {
    setView('reading-result');
  };

  const handleGoBack = () => {
    setView('question-input');
  };

  // Arc layout for cards
  const getArcStyle = (index: number, total: number) => {
    const middle = (total - 1) / 2;
    const offset = index - middle;
    const gap = total <= 3 ? 50 : 35;
    const rotation = offset * (total <= 1 ? 0 : total <= 3 ? 12 : 8);
    const translateY = Math.abs(offset) * (total <= 1 ? 0 : total <= 3 ? 6 : 4);
    const translateX = offset * (total <= 1 ? 0 : gap);
    const zIndex = total - Math.abs(offset);

    return {
      transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotation}deg)`,
      zIndex,
      marginLeft: index === 0 ? 0 : '-10px'
    };
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl mb-8"
      >
        <button
          onClick={handleGoBack}
          className="flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--gold)] transition-colors mb-4"
        >
          <ArrowLeft size={18} />
          返回
        </button>
        <h2 className="text-2xl md:text-3xl font-bold text-gold-gradient text-center tracking-wider">
          翻开命运的牌面
        </h2>
        {question && (
          <p className="text-[var(--muted-foreground)] text-center mt-2 text-sm italic">
            &ldquo;{question}&rdquo;
          </p>
        )}
      </motion.div>

      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mb-8 text-center"
      >
        <p className="text-[var(--gold)] text-sm flex items-center justify-center gap-2">
          <Sparkles size={14} />
          点击每张牌来翻开它，感受命运的指引
          <Sparkles size={14} />
        </p>
        <p className="text-[var(--gold)] opacity-40 text-xs mt-2">
          已翻开 {drawnCards.filter(c => c.isFlipped).length} / {drawnCards.length} 张
        </p>
      </motion.div>

      {/* Cards in arc layout */}
      <div className="flex-1 flex items-center justify-center w-full overflow-hidden py-4">
        <div className="flex items-end justify-center relative">
          {drawnCards.map((drawn, index) => (
            <div
              key={index}
              className="relative"
              style={{
                ...getArcStyle(index, drawnCards.length),
                transition: 'transform 0.6s ease'
              }}
            >
              <TarotCard
                card={drawn.card}
                isReversed={drawn.isReversed}
                isFlipped={drawn.isFlipped}
                onClick={() => !drawn.isFlipped && flipCard(index)}
                size={drawnCards.length <= 1 ? 'lg' : drawnCards.length <= 3 ? 'md' : 'sm'}
                showPosition={drawn.isFlipped ? drawn.positionName : undefined}
                index={index}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Continue button */}
      {showContinue && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 mb-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleGetReading}
            className="py-4 px-10 rounded-xl btn-shimmer text-[var(--purple-deep)] font-bold text-lg tracking-wider animate-pulse-glow"
          >
            <div className="flex items-center gap-2">
              <Sparkles size={20} />
              获取AI解读
              <Sparkles size={20} />
            </div>
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
