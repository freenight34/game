'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { ArrowLeft, Trash2, Eye, Calendar, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function HistoryPanel() {
  const { history, setView, deleteHistoryItem, setCurrentReading } = useAppStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleViewReading = (reading: typeof history[0]) => {
    setCurrentReading(reading);
    setView('reading-result');
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSpreadName = (type: number) => {
    const names: Record<number, string> = { 1: '灵犀一牌', 3: '时间之流', 5: '五芒星阵' };
    return names[type] || `${type}牌阵`;
  };

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-3xl mx-auto">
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
            占卜历史
          </h2>
          <p className="text-[var(--muted-foreground)] text-center mt-2">
            回顾过去的占卜，感悟命运的轨迹
          </p>
        </motion.div>

        {/* History List */}
        {history.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-4xl mb-4 opacity-40">🔮</div>
            <p className="text-[var(--gold)] opacity-60 text-lg">还没有占卜记录</p>
            <p className="text-[var(--gold)] opacity-40 text-sm mt-2">开始你的第一次占卜吧</p>
            <button
              onClick={() => setView('spread-select')}
              className="mt-6 px-6 py-3 rounded-xl btn-shimmer text-[var(--purple-deep)] font-bold tracking-wider"
            >
              开始占卜
            </button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {history.map((reading, index) => (
              <motion.div
                key={reading.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass rounded-xl overflow-hidden"
              >
                {/* Summary Row */}
                <div
                  className="p-4 cursor-pointer hover:bg-[var(--accent)]/20 transition-colors"
                  onClick={() => setExpandedId(expandedId === reading.id ? null : reading.id)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar size={14} className="text-[var(--gold)] flex-shrink-0" />
                        <span className="text-[var(--gold)] opacity-50 text-xs">{formatDate(reading.date)}</span>
                        <span className="text-[var(--gold)] text-xs font-medium px-2 py-0.5 rounded-full bg-[var(--gold)]/10">
                          {getSpreadName(reading.spreadType)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MessageCircle size={14} className="text-[var(--gold)] opacity-50 flex-shrink-0" />
                        <p className="text-[var(--foreground)] text-sm truncate">
                          {reading.question}
                        </p>
                      </div>
                      <div className="flex gap-2 mt-2 flex-wrap">
                        {reading.drawnCards.map((c, i) => (
                          <span key={i} className="text-xs text-[var(--gold)] opacity-50 bg-[var(--purple-deep)]/50 px-2 py-0.5 rounded">
                            {c.positionName}: {c.card.name}{c.isReversed ? '(逆)' : ''}
                          </span>
                        ))}
                      </div>
                    </div>
                    {expandedId === reading.id ? (
                      <ChevronUp size={18} className="text-[var(--gold)] opacity-50 flex-shrink-0 mt-1" />
                    ) : (
                      <ChevronDown size={18} className="text-[var(--gold)] opacity-50 flex-shrink-0 mt-1" />
                    )}
                  </div>
                </div>

                {/* Expanded Content */}
                <AnimatePresence>
                  {expandedId === reading.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-4 pb-4 border-t border-[var(--border)]">
                        <div className="pt-4">
                          {reading.summary && (
                            <p className="text-[var(--foreground)] text-sm reading-text mb-4">
                              {reading.summary}
                            </p>
                          )}
                          <div className="flex gap-3">
                            <button
                              onClick={(e) => { e.stopPropagation(); handleViewReading(reading); }}
                              className="flex-1 py-2 rounded-lg mystical-border text-[var(--gold)] text-sm font-medium flex items-center justify-center gap-2 hover:bg-[var(--accent)] transition-colors"
                            >
                              <Eye size={14} />
                              查看详情
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); deleteHistoryItem(reading.id); }}
                              className="py-2 px-4 rounded-lg border border-red-900/50 text-red-400 text-sm flex items-center justify-center gap-2 hover:bg-red-900/20 transition-colors"
                            >
                              <Trash2 size={14} />
                              删除
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
