import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { SectionProps } from '../types';

export const Hero: React.FC<SectionProps> = ({ id }) => {
  return (
    <section id={id} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-stone-900 text-white">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900 via-transparent to-stone-900" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 inline-block border border-red-600 px-4 py-1 rounded-full text-red-500 text-sm tracking-widest uppercase"
        >
          2025 年度结案报告
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="serif text-5xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tight mb-8"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">破局</span>
          与
          <span className="text-white">新生</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="w-24 h-1 bg-red-600 mx-auto mb-8"
        />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-xl md:text-2xl font-light text-gray-300 tracking-wide max-w-3xl mx-auto"
        >
          中国县域文旅数字化转型的<span className="text-white font-medium">“栾川范式”</span>与全域价值进化论
        </motion.h2>
        
        <motion.p 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1, delay: 1 }}
           className="mt-6 text-sm text-gray-500"
        >
          “栾川红了”2025年度小红书专项合作暨县域文旅发展大会深度复盘
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, bounce: 0.5 }}
        transition={{ duration: 1, delay: 1.5, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gray-500"
      >
        <ArrowDown size={32} />
      </motion.div>
    </section>
  );
};