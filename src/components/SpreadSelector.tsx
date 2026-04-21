'use client';

import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { ArrowLeft } from 'lucide-react';
import { Sparkles, Clock, Star } from 'lucide-react';

const spreads = [
  {
    count: 1,
    name: '灵犀一牌',
    description: '快速获得宇宙的指引，一牌定乾坤',
    icon: '✦',
    detail: '适合快速占卜，获取简明有力的指引'
  },
  {
    count: 3,
    name: '时间之流',
    description: '过去、现在、未来的流转',
    icon: '⟳',
    detail: '时间三牌阵，揭示事件的来龙去脉'
  },
  {
    count: 5,
    name: '五芒星阵',
    description: '全方位的深度解读',
    icon: '✡',
    detail: '五张牌的完整牌阵，深入分析你的处境'
  }
];

export default function SpreadSelector() {
  const { selectSpread, setView, selectedSpread } = useAppStore();

  const handleSelect = (count: number) => {
    selectSpread(count);
    setView('question-input');
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl mb-10"
      >
        <button
          onClick={() => setView('home')}
          className="flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--gold)] transition-colors mb-6"
        >
          <ArrowLeft size={18} />
          返回
        </button>
        <h2 className="text-3xl md:text-4xl font-bold text-gold-gradient text-center tracking-wider">
          选择牌阵
        </h2>
        <p className="text-[var(--muted-foreground)] text-center mt-3 tracking-wide">
          选择一种占卜牌阵，让命运的指引更加精准
        </p>
      </motion.div>

      {/* Spread Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {spreads.map((spread, index) => (
          <motion.div
            key={spread.count}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
            whileHover={{ scale: 1.03, y: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelect(spread.count)}
            className={`relative rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
              selectedSpread === spread.count
                ? 'mystical-border animate-pulse-glow'
                : 'border border-[var(--border)] hover:mystical-border'
            }`}
            style={{
              background: 'linear-gradient(135deg, rgba(26,11,46,0.9) 0%, rgba(45,27,78,0.9) 100%)'
            }}
          >
            {selectedSpread === spread.count && (
              <div className="absolute top-3 right-3">
                <Star className="text-[var(--gold)]" size={16} fill="currentColor" />
              </div>
            )}

            {/* Icon */}
            <div className="text-4xl text-[var(--gold)] mb-4 text-center">{spread.icon}</div>

            {/* Name */}
            <h3 className="text-xl font-bold text-[var(--gold)] text-center mb-2 tracking-wider">
              {spread.name}
            </h3>

            {/* Description */}
            <p className="text-[var(--muted-foreground)] text-center text-sm mb-4">
              {spread.description}
            </p>

            {/* Card count indicator */}
            <div className="flex justify-center gap-2 mb-4">
              {Array.from({ length: spread.count }).map((_, i) => (
                <div
                  key={i}
                  className="w-6 h-8 rounded border border-[var(--gold)] opacity-50 bg-[var(--purple-deep)]"
                />
              ))}
            </div>

            {/* Detail */}
            <p className="text-[var(--gold)] opacity-40 text-xs text-center">{spread.detail}</p>

            {/* Features */}
            <div className="mt-4 flex items-center justify-center gap-3 text-xs text-[var(--muted-foreground)]">
              <span className="flex items-center gap-1">
                <Sparkles size={12} />
                {spread.count}张牌
              </span>
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {spread.count <= 1 ? '即时' : spread.count <= 3 ? '5分钟' : '10分钟'}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
