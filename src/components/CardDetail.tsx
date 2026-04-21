'use client';

import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { getSuitSymbol, getSuitColor, getSuitName } from '@/lib/tarot-data';
import { ArrowLeft, Star } from 'lucide-react';

export default function CardDetail() {
  const { selectedCard, setView, setSelectedCard } = useAppStore();

  if (!selectedCard) {
    setView('encyclopedia');
    return null;
  }

  const symbol = getSuitSymbol(selectedCard.suit);
  const color = getSuitColor(selectedCard.suit);
  const suitName = getSuitName(selectedCard.suit);

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button
            onClick={() => { setSelectedCard(null); setView('encyclopedia'); }}
            className="flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--gold)] transition-colors mb-6"
          >
            <ArrowLeft size={18} />
            返回图鉴
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 md:p-8"
        >
          {/* Card Header */}
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            {/* Card Visual */}
            <div className="flex-shrink-0 mx-auto md:mx-0">
              <div
                className="w-44 h-64 rounded-xl border-2 flex flex-col items-center justify-between p-4"
                style={{
                  background: 'linear-gradient(135deg, #1a0b2e 0%, #2d1b4e 50%, #1a0b2e 100%)',
                  borderColor: `${color}88`,
                  boxShadow: `0 0 30px ${color}44, 0 0 60px ${color}22`
                }}
              >
                <div className="text-center">
                  <div className="text-[var(--gold)] font-bold text-xl">{selectedCard.number}</div>
                  <div className="text-[var(--gold)] opacity-50 text-xs mt-0.5">{symbol}</div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-4xl mb-2" style={{ color }}>{symbol}</div>
                  <div className="text-[var(--gold)] font-bold text-base">{selectedCard.name}</div>
                  <div className="text-[var(--gold)] opacity-60 text-xs mt-1">{selectedCard.nameEn}</div>
                </div>
                <div className="text-center">
                  <div className="text-[var(--gold)] opacity-50 text-[10px]">{suitName}</div>
                  {selectedCard.astro && (
                    <div className="text-[var(--gold)] opacity-40 text-[10px] mt-0.5">{selectedCard.astro}</div>
                  )}
                </div>
              </div>
            </div>

            {/* Card Info */}
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gold-gradient mb-2">{selectedCard.name}</h2>
              <p className="text-[var(--muted-foreground)] text-lg mb-4">{selectedCard.nameEn}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {selectedCard.keywords.map((keyword, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      background: `${color}20`,
                      color: color,
                      border: `1px solid ${color}40`
                    }}
                  >
                    {keyword}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="glass rounded-lg p-3">
                  <span className="text-[var(--gold)] opacity-50">花色</span>
                  <p className="text-[var(--gold)] font-medium">{suitName}</p>
                </div>
                {selectedCard.element && (
                  <div className="glass rounded-lg p-3">
                    <span className="text-[var(--gold)] opacity-50">元素</span>
                    <p className="text-[var(--gold)] font-medium">{selectedCard.element}</p>
                  </div>
                )}
                {selectedCard.astro && (
                  <div className="glass rounded-lg p-3">
                    <span className="text-[var(--gold)] opacity-50">星象</span>
                    <p className="text-[var(--gold)] font-medium">{selectedCard.astro}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-[var(--gold)] font-medium mb-3 flex items-center gap-2">
              <Star size={16} />
              牌面描述
            </h3>
            <p className="text-[var(--muted-foreground)] reading-text text-sm leading-relaxed">
              {selectedCard.description}
            </p>
          </div>

          {/* Meanings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Upright */}
            <div className="glass rounded-xl p-5">
              <h3 className="text-[var(--gold)] font-medium mb-3 text-center">
                ✦ 正位含义 ✦
              </h3>
              <p className="text-[var(--foreground)] reading-text text-sm leading-relaxed">
                {selectedCard.uprightMeaning}
              </p>
            </div>

            {/* Reversed */}
            <div className="glass rounded-xl p-5">
              <h3 className="text-red-400 font-medium mb-3 text-center">
                ✦ 逆位含义 ✦
              </h3>
              <p className="text-[var(--foreground)] reading-text text-sm leading-relaxed">
                {selectedCard.reversedMeaning}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
