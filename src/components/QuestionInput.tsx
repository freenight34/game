'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { ArrowLeft, Send, Sparkles } from 'lucide-react';
import { spreadPositions } from '@/lib/tarot-data';

export default function QuestionInput() {
  const { setView, question, setQuestion, selectedSpread, startDrawing } = useAppStore();
  const [localQuestion, setLocalQuestion] = useState(question);
  const positions = spreadPositions[selectedSpread];

  const handleSubmit = () => {
    if (!localQuestion.trim()) return;
    setQuestion(localQuestion.trim());
    startDrawing();
    setView('card-drawing');
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl mb-10"
      >
        <button
          onClick={() => setView('spread-select')}
          className="flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--gold)] transition-colors mb-6"
        >
          <ArrowLeft size={18} />
          返回选择牌阵
        </button>
        <h2 className="text-3xl md:text-4xl font-bold text-gold-gradient text-center tracking-wider">
          诉说你的疑问
        </h2>
        <p className="text-[var(--muted-foreground)] text-center mt-3">
          在心中默念你的问题，然后写下来
        </p>
      </motion.div>

      {/* Spread info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-2xl mb-8"
      >
        <div className="glass rounded-xl p-4">
          <h3 className="text-[var(--gold)] text-sm font-medium mb-3 flex items-center gap-2">
            <Sparkles size={14} />
            牌阵信息
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {positions.map((pos, i) => (
              <div key={i} className="text-center p-3 rounded-lg bg-[var(--purple-deep)]/50">
                <div className="text-[var(--gold)] font-medium text-sm">{pos.name}</div>
                <div className="text-[var(--gold)] opacity-50 text-xs mt-1">{pos.description}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Question input */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-2xl"
      >
        <div className="glass rounded-2xl p-6 md:p-8">
          <label className="block text-[var(--gold)] font-medium mb-4 text-center text-lg">
            在此写下你心中的疑问...
          </label>
          <textarea
            value={localQuestion}
            onChange={(e) => setLocalQuestion(e.target.value)}
            placeholder="例如：我的事业会如何发展？我与TA的关系将走向何方？"
            rows={4}
            maxLength={200}
            className="w-full bg-[var(--purple-deep)] border border-[var(--border)] rounded-xl p-4 text-[var(--foreground)] placeholder:text-[var(--gold)] opacity-30 resize-none focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 focus:border-[var(--gold)]/50 transition-all reading-text"
          />
          <div className="text-right mt-2 text-xs text-[var(--gold)] opacity-40">
            {localQuestion.length}/200
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSubmit}
            disabled={!localQuestion.trim()}
            className={`w-full mt-6 py-4 rounded-xl font-bold text-lg tracking-wider flex items-center justify-center gap-2 transition-all ${
              localQuestion.trim()
                ? 'btn-shimmer text-[var(--purple-deep)] animate-pulse-glow'
                : 'bg-gray-700/50 text-[var(--gold)] opacity-50 cursor-not-allowed'
            }`}
          >
            <Sparkles size={20} />
            开始抽牌
            <Send size={16} />
          </motion.button>
        </div>
      </motion.div>

      {/* Tips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="w-full max-w-2xl mt-8"
      >
        <div className="text-[var(--gold)] opacity-40 text-xs text-center space-y-1">
          <p>💡 提示：尽量让问题清晰具体，这样占卜结果会更加精准</p>
          <p>💡 在抽牌前请深呼吸，让你的心灵平静下来</p>
        </div>
      </motion.div>
    </div>
  );
}
