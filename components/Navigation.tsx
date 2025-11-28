import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navStructure = [
  { 
    id: 'hero', 
    label: '封面：破局与新生',
    sub: []
  },
  { 
    id: 'chapter1', 
    label: '01 现象级爆发',
    sub: [
      { id: 'c1-intro', label: '1.1 战略起点的重构' },
      { id: 'c1-summer', label: '1.2 夏季战役：饱和攻击' },
      { id: 'c1-winter', label: '1.3 秋冬战役：IP封神' },
      { id: 'c1-conf', label: '1.4 巅峰时刻：发展大会' }
    ]
  },
  { 
    id: 'chapter2', 
    label: '02 价值的沉淀',
    sub: [
      { id: 'c2-county', label: '2.1 县域视角：资产进阶' },
      { id: 'c2-laojun', label: '2.2 老君山视角：借力打力' },
      { id: 'c2-industry', label: '2.3 行业视角：栾川模式' }
    ]
  },
  { 
    id: 'chapter3', 
    label: '03 操盘者手记',
    sub: [
      { id: 'c3-leverage', label: '3.1 杠杆哲学' },
      { id: 'c3-sop', label: '3.2 传播战法 SOP' },
      { id: 'c3-eco', label: '3.3 生态机制' }
    ]
  },
  { 
    id: 'chapter4', 
    label: '04 未来简史',
    sub: [
      { id: 'c4-season', label: '4.1 四季叙事' },
      { id: 'c4-human', label: '4.2 内容人格化' },
      { id: 'c4-biz', label: '4.4 商业闭环' }
    ]
  },
];

export const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSub, setActiveSub] = useState('');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 300;
      // Simple heuristic to highlight active section
      // In a real app with IntersectionObserver this would be cleaner
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="fixed top-6 right-6 z-50 flex items-center gap-4">
         <div className="hidden md:block bg-stone-900/80 backdrop-blur text-white px-4 py-2 rounded-full text-xs font-serif border border-stone-700">
            栾川文旅数字化转型结案报告
         </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-red-700 text-white p-3 rounded-full shadow-lg hover:bg-red-800 transition-colors z-50"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full md:w-[400px] bg-stone-900 text-stone-200 shadow-2xl z-40 p-8 overflow-y-auto border-l border-stone-800"
          >
            <div className="flex flex-col h-full">
              <div className="mb-10 mt-12">
                <h2 className="text-3xl font-bold serif text-red-500 mb-2">
                  目录
                </h2>
                <p className="text-stone-500 text-sm">Table of Contents</p>
              </div>
              
              <div className="space-y-6 flex-1">
                {navStructure.map((chapter) => (
                  <div key={chapter.id} className="space-y-2">
                    <button
                      onClick={() => scrollToSection(chapter.id)}
                      className="text-lg font-bold hover:text-white transition-colors flex items-center w-full text-left"
                    >
                      {chapter.label}
                    </button>
                    
                    {chapter.sub.length > 0 && (
                      <div className="ml-4 space-y-2 border-l border-stone-800 pl-4 py-1">
                        {chapter.sub.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className="block text-sm text-stone-400 hover:text-red-400 transition-colors text-left w-full py-1"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="mt-10 border-t border-stone-800 pt-6">
                <p className="text-xs text-stone-600 leading-relaxed">
                  本报告基于“栾川红了”2025年度执行数据编写。<br />
                  出品：女娲文化
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};