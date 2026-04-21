'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore, CardReading } from '@/lib/store';
import { ArrowLeft, Sparkles, Save, Share2, RotateCcw, Copy, Check, Loader2 } from 'lucide-react';
import TarotCard from './TarotCard';

export default function ReadingResult() {
  const {
    drawnCards, currentReading, question, selectedSpread,
    setView, saveReading, resetReading, isLoading, setIsLoading, history
  } = useAppStore();
  const [isSaved, setIsSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!currentReading && drawnCards.length > 0) {
      fetchReading();
    }
  }, []);

  const fetchReading = async () => {
    setIsLoading(true);
    setErrorMsg('');
    setElapsed(0);
    const timer = setInterval(() => setElapsed(prev => prev + 1), 1000);
    try {
      const cardsPayload = drawnCards.map(c => ({
        cardId: c.card.id,
        cardName: c.card.name,
        isReversed: c.isReversed,
        positionName: c.positionName,
        positionDesc: c.positionDesc
      }));

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 120000); // 120s 超时

      const res = await fetch('/api/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          cards: cardsPayload,
          spreadType: selectedSpread
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        throw new Error(errData?.error || `请求失败 (${res.status})`);
      }

      const data = await res.json();
      saveReading(data.readings, data.summary);
    } catch (error) {
      console.error('Error fetching reading:', error);
      if (error instanceof DOMException && error.name === 'AbortError') {
        setErrorMsg('解读超时了，请稍后再试一次');
      } else if (error instanceof Error) {
        setErrorMsg(error.message || '解读失败，请稍后再试');
      } else {
        setErrorMsg('解读过程中出现了未知错误');
      }
    } finally {
      clearInterval(timer);
      setIsLoading(false);
    }
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleCopy = () => {
    if (!currentReading) return;
    const text = `🔮 塔罗占卜解读\n\n📝 问题: ${question}\n\n${drawnCards.map((c, i) => `${c.positionName}: ${c.card.name}${c.isReversed ? '(逆位)' : '(正位)'}\n`).join('\n')}\n---\n${currentReading.summary}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNewReading = () => {
    resetReading();
    setView('home');
  };

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button
            onClick={handleNewReading}
            className="flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--gold)] transition-colors mb-6"
          >
            <ArrowLeft size={18} />
            返回首页
          </button>
        </motion.div>

        {/* Loading State */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="relative">
                <Loader2 className="text-[var(--gold)] animate-spin" size={48} />
                <Sparkles className="absolute -top-2 -right-2 text-[var(--gold)] animate-pulse" size={16} />
              </div>
              <p className="text-[var(--gold)] mt-6 text-lg tracking-wider">正在解读牌面...</p>
              <p className="text-[var(--gold)] opacity-50 text-sm mt-2">请静心等待，命运之书正在为你翻开</p>
              {elapsed > 0 && (
                <p className="text-[var(--gold)] opacity-30 text-xs mt-3">已等待 {elapsed} 秒</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error State */}
        <AnimatePresence>
          {!isLoading && errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="glass rounded-2xl p-8 text-center max-w-md">
                <p className="text-red-400 text-lg mb-4">{errorMsg}</p>
                <button
                  onClick={fetchReading}
                  className="mt-4 py-3 px-8 rounded-xl btn-shimmer text-[var(--purple-deep)] font-bold flex items-center gap-2"
                >
                  <RotateCcw size={18} />
                  重新解读
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Result */}
        {!isLoading && currentReading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {/* Question */}
            <div className="glass rounded-2xl p-6 mb-8 text-center">
              <p className="text-[var(--gold)] opacity-60 text-sm mb-1">你的问题</p>
              <p className="text-[var(--gold)] text-lg italic">&ldquo;{question}&rdquo;</p>
            </div>

            {/* Drawn Cards */}
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {drawnCards.map((drawn, index) => (
                <TarotCard
                  key={index}
                  card={drawn.card}
                  isReversed={drawn.isReversed}
                  isFlipped
                  showPosition={drawn.positionName}
                  size="sm"
                  index={index}
                />
              ))}
            </div>

            {/* Individual Readings */}
            <div className="space-y-6 mb-10">
              <h3 className="text-xl font-bold text-gold-gradient text-center tracking-wider">
                ✦ 牌面解读 ✦
              </h3>
              {currentReading.readings.map((reading, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-xl p-5"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-[var(--gold)]/20 flex items-center justify-center">
                      <span className="text-[var(--gold)] text-sm font-bold">{index + 1}</span>
                    </div>
                    <div>
                      <h4 className="text-[var(--gold)] font-medium">
                        {reading.positionName} — {reading.cardName}
                        {reading.isReversed && (
                          <span className="ml-2 text-red-400 text-sm">(逆位)</span>
                        )}
                      </h4>
                      <p className="text-[var(--gold)] opacity-50 text-xs">{reading.positionDesc}</p>
                    </div>
                  </div>
                  <p className="text-[var(--foreground)] reading-text text-sm leading-relaxed whitespace-pre-line">
                    {reading.reading}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-2xl p-6 mb-10 mystical-border"
            >
              <h3 className="text-xl font-bold text-gold-gradient text-center tracking-wider mb-4">
                ✦ 综合解读 ✦
              </h3>
              <p className="text-[var(--foreground)] reading-text whitespace-pre-line leading-relaxed">
                {currentReading.summary}
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSave}
                className="py-3 px-6 rounded-xl mystical-border text-[var(--gold)] font-medium flex items-center justify-center gap-2 hover:bg-[var(--accent)] transition-colors"
              >
                {isSaved ? <Check size={18} /> : <Save size={18} />}
                {isSaved ? '已保存' : '保存'}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCopy}
                className="py-3 px-6 rounded-xl mystical-border text-[var(--gold)] font-medium flex items-center justify-center gap-2 hover:bg-[var(--accent)] transition-colors"
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
                {copied ? '已复制' : '复制'}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowShareModal(true)}
                className="py-3 px-6 rounded-xl mystical-border text-[var(--gold)] font-medium flex items-center justify-center gap-2 hover:bg-[var(--accent)] transition-colors"
              >
                <Share2 size={18} />
                分享
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNewReading}
                className="py-3 px-6 rounded-xl btn-shimmer text-[var(--purple-deep)] font-bold flex items-center justify-center gap-2"
              >
                <RotateCcw size={18} />
                重新占卜
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setShowShareModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass rounded-2xl p-6 max-w-md w-full"
              onClick={e => e.stopPropagation()}
            >
              <h3 className="text-xl font-bold text-[var(--gold)] text-center mb-4">分享占卜结果</h3>
              <p className="text-[var(--gold)] opacity-60 text-sm text-center mb-6">
                将你的占卜结果分享给朋友，让命运的光芒照亮彼此
              </p>
              <div className="bg-[var(--purple-deep)] rounded-xl p-4 mb-6">
                <p className="text-sm text-[var(--gold)] opacity-70 whitespace-pre-line line-clamp-6">
                  🔮 塔罗占卜解读

                  📝 问题: {question}

                  {drawnCards.map((c) => `${c.positionName}: ${c.card.name}${c.isReversed ? '(逆位)' : '(正位)'}`).join('\n')}

                  {currentReading?.summary}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleCopy}
                  className="flex-1 py-3 rounded-xl btn-shimmer text-[var(--purple-deep)] font-bold text-sm"
                >
                  {copied ? '已复制!' : '复制文本'}
                </button>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="flex-1 py-3 rounded-xl mystical-border text-[var(--gold)] font-medium text-sm"
                >
                  关闭
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
