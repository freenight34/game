'use client';

import { motion } from 'framer-motion';
import { TarotCard as TarotCardType, getSuitSymbol, getSuitColor } from '@/lib/tarot-data';
import { Sparkles } from 'lucide-react';

interface TarotCardProps {
  card: TarotCardType;
  isReversed?: boolean;
  isFlipped?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  showPosition?: string;
  index?: number;
}

export default function TarotCard({
  card,
  isReversed = false,
  isFlipped = false,
  onClick,
  size = 'md',
  showPosition,
  index = 0
}: TarotCardProps) {
  const sizeClasses = {
    sm: 'w-[120px] h-[176px]',
    md: 'w-[152px] h-[224px]',
    lg: 'w-[184px] h-[272px]'
  };

  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  const symbol = getSuitSymbol(card.suit);
  const color = getSuitColor(card.suit);

  return (
    <motion.div
      className="perspective-1000 cursor-pointer"
      onClick={onClick}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
    >
      {showPosition && (
        <div className="text-center mb-2 text-xs text-[var(--gold)] font-medium tracking-wider">
          {showPosition}
        </div>
      )}
      <motion.div
        className={`relative ${sizeClasses[size]} shrink-0`}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Card Back */}
        <div
          className={`absolute inset-0 rounded-xl mystical-border card-back-pattern flex items-center justify-center ${
            onClick ? 'card-hover-lift' : ''
          } ${isFlipped ? 'backface-hidden' : ''}`}
        >
          <div className="text-center">
            <Sparkles className="mx-auto mb-2 text-[var(--gold)] opacity-60" size={size === 'sm' ? 20 : size === 'md' ? 28 : 36} />
            <div className="text-[var(--gold)] opacity-40 text-lg">✦</div>
          </div>
        </div>

        {/* Card Front */}
        <div
          className={`absolute inset-0 rounded-xl overflow-hidden ${
            isFlipped ? '' : 'backface-hidden'
          } ${isReversed ? 'rotate-y-180' : ''}`}
          style={{ transform: 'rotateY(180deg)' }}
        >
          <div
            className={`w-full h-full rounded-xl border-2 flex flex-col items-center justify-between p-3 ${
              onClick ? 'card-hover-lift animate-pulse-glow' : ''
            }`}
            style={{
              background: 'linear-gradient(135deg, #1a0b2e 0%, #2d1b4e 50%, #1a0b2e 100%)',
              borderColor: `${color}66`,
              boxShadow: isFlipped ? `0 0 25px ${color}44, 0 0 50px ${color}22` : 'none'
            }}
          >
            {/* Top number */}
            <div className="w-full text-center">
              <div className="text-[var(--gold)] font-bold text-lg">{card.number}</div>
              <div className="text-[var(--gold)] opacity-50 text-xs mt-0.5">{symbol}</div>
            </div>

            {/* Center content */}
            <div className="flex-1 flex flex-col items-center justify-center text-center px-2">
              <div className="text-3xl mb-2" style={{ color }}>{symbol}</div>
              <div className={`text-[var(--gold)] font-bold ${textSizeClasses[size]} leading-tight`}>
                {card.name}
              </div>
              <div className={`text-[var(--gold)] opacity-60 mt-1 ${size === 'sm' ? 'text-[10px]' : 'text-xs'}`}>
                {card.nameEn}
              </div>
              {isReversed && (
                <div className="mt-1 px-2 py-0.5 rounded-full bg-red-900/40 text-red-300 text-[10px]">
                  逆位
                </div>
              )}
            </div>

            {/* Bottom */}
            <div className="w-full text-center">
              <div className="text-[var(--gold)] opacity-50 text-[10px]">
                {card.suit === 'major' ? '大阿卡纳' : card.suit === 'wands' ? '权杖' : card.suit === 'cups' ? '圣杯' : card.suit === 'swords' ? '宝剑' : '金币'}
              </div>
              {card.astro && (
                <div className="text-[var(--gold)] opacity-40 text-[10px] mt-0.5">{card.astro}</div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
