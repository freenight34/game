'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NotFound() {
  const router = useRouter();

  useEffect(() => {
    // 2秒后自动跳转回首页
    const timer = setTimeout(() => {
      router.replace('/');
    }, 2000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative"
      style={{ background: 'linear-gradient(135deg, #0d0221 0%, #1a0b2e 50%, #0d0221 100%)' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <Sparkles className="mx-auto mb-6 text-[#d4af37]" size={48} />
        <h1 className="text-6xl font-bold text-[#d4af37] mb-4">404</h1>
        <p className="text-[#d4af37] opacity-70 text-lg mb-2">迷失在星空之中...</p>
        <p className="text-[#d4af37] opacity-40 text-sm mb-8">命运的指引正在将你带回原点</p>
        <div className="animate-spin inline-block">
          <Sparkles className="text-[#d4af37] opacity-50" size={20} />
        </div>
      </motion.div>
    </div>
  );
}
