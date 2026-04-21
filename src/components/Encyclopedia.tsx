'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { allCards, getSuitName } from '@/lib/tarot-data';
import { Search, ArrowLeft, Filter } from 'lucide-react';

type FilterType = 'all' | 'major' | 'wands' | 'cups' | 'swords' | 'pentacles';

const filterOptions: { value: FilterType; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'major', label: '大阿卡纳' },
  { value: 'wands', label: '权杖' },
  { value: 'cups', label: '圣杯' },
  { value: 'swords', label: '宝剑' },
  { value: 'pentacles', label: '金币' }
];

export default function Encyclopedia() {
  const { setView, setSelectedCard, setView: goToView } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filteredCards = useMemo(() => {
    return allCards.filter(card => {
      const matchesFilter = activeFilter === 'all' || card.suit === activeFilter;
      const matchesSearch = !searchTerm ||
        card.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        card.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
        card.keywords.some(k => k.includes(searchTerm));
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchTerm]);

  const handleCardClick = (card: typeof allCards[0]) => {
    setSelectedCard(card);
    goToView('card-detail');
  };

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => setView('home')}
            className="flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--gold)] transition-colors mb-6"
          >
            <ArrowLeft size={18} />
            返回
          </button>
          <h2 className="text-3xl md:text-4xl font-bold text-gold-gradient text-center tracking-wider">
            牌面图鉴
          </h2>
          <p className="text-[var(--muted-foreground)] text-center mt-2">
            探索78张塔罗牌的奥秘与智慧
          </p>
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--gold)] opacity-50" size={18} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="搜索牌名、英文或关键词..."
              className="w-full bg-[var(--purple-deep)] border border-[var(--border)] rounded-xl py-3 pl-12 pr-4 text-[var(--foreground)] placeholder:text-[var(--gold)] opacity-30 focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 focus:border-[var(--gold)]/50 transition-all"
            />
          </div>

          {/* Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <Filter size={16} className="text-[var(--gold)] flex-shrink-0" />
            {filterOptions.map(option => (
              <button
                key={option.value}
                onClick={() => setActiveFilter(option.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeFilter === option.value
                    ? 'bg-[var(--gold)] text-[var(--purple-deep)]'
                    : 'border border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--gold)] hover:text-[var(--gold)]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4 pb-12">
          {filteredCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.03, 0.5), duration: 0.3 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCardClick(card)}
              className="glass rounded-xl p-3 cursor-pointer hover:mystical-border transition-all"
            >
              <div className="text-center">
                <div className="text-[var(--gold)] text-lg font-bold mb-1">{card.number}</div>
                <div className="text-[var(--gold)] text-sm font-medium leading-tight">{card.name}</div>
                <div className="text-[var(--gold)] opacity-50 text-[10px] mt-1">{card.nameEn}</div>
                <div className="text-[var(--gold)] opacity-40 text-[10px] mt-1">
                  {getSuitName(card.suit)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredCards.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[var(--gold)] opacity-50">未找到匹配的卡牌</p>
            <button
              onClick={() => { setSearchTerm(''); setActiveFilter('all'); }}
              className="mt-4 text-[var(--gold)] text-sm hover:underline"
            >
              清除筛选条件
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
