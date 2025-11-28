import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, MapPin, ShoppingBag, ArrowRight } from 'lucide-react';
import { SectionProps } from '../types';

export const Chapter4: React.FC<SectionProps> = ({ id }) => {
  return (
    <div id={id} className="bg-stone-900 text-stone-300">
      
      {/* Intro */}
      <section className="py-24 px-6 text-center">
        <h4 className="text-gray-500 font-bold tracking-widest text-sm mb-4">CHAPTER 04</h4>
        <h2 className="text-5xl md:text-7xl font-bold text-white serif mb-8">
          未来简史：2026
        </h2>
        <p className="text-xl max-w-2xl mx-auto font-light">
          不写具体执行方案，而是基于现状推演未来的战略方向。<br/>
          从“现象级爆红”走向“持续性长红”。
        </p>
      </section>

      {/* 4.1 Four Seasons Narrative */}
      <section id="c4-season" className="py-20 px-6 max-w-7xl mx-auto border-t border-stone-800">
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-white mb-2">4.1 传播常态化：四季叙事</h3>
          <p className="text-stone-500">从“战役式脉冲”转向“流水式日常种草”，构建全时域传播网。</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { season: "春", title: "山野寻春", theme: "非遗焕新", color: "bg-green-900", border: "border-green-700", icon: "🌸" },
            { season: "夏", title: "清凉生活季", theme: "避世/露营", color: "bg-emerald-900", border: "border-emerald-700", icon: "🌿" },
            { season: "秋", title: "丰收艺术节", theme: "视觉美学", color: "bg-amber-900", border: "border-amber-700", icon: "🍂" },
            { season: "冬", title: "温泉养生嘉年华", theme: "治愈/围炉", color: "bg-stone-800", border: "border-stone-600", icon: "❄️" }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className={`${item.color} p-8 rounded-2xl border ${item.border} flex flex-col justify-between min-h-[200px]`}
            >
               <div className="text-4xl mb-4">{item.icon}</div>
               <div>
                 <div className="text-2xl font-bold text-white mb-1">{item.title}</div>
                 <div className="text-sm opacity-70">{item.theme}</div>
               </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4.2 Human & Offline */}
      <section id="c4-human" className="py-20 px-6 max-w-7xl mx-auto border-t border-stone-800">
        <div className="grid md:grid-cols-2 gap-16">
           <div>
             <div className="flex items-center gap-3 mb-6">
                <User className="text-amber-500" size={28} />
                <h3 className="text-2xl font-bold text-white">4.2 内容人格化</h3>
             </div>
             <p className="leading-relaxed mb-6">
               <strong>重寻“中原乡土叙事”：</strong> 为什么“栾川大爷”能火？因为真诚。
               未来的内容要挖掘栾川人的性格魅力，打造更有温度的文旅IP。
               定位升级：“朴实不土、生动鲜活”。
             </p>
           </div>
           
           <div>
             <div className="flex items-center gap-3 mb-6">
                <MapPin className="text-red-500" size={28} />
                <h3 className="text-2xl font-bold text-white">4.3 线下场景化</h3>
             </div>
             <p className="leading-relaxed mb-6">
               <strong>从大会到嘉年华：</strong> 每一个线下活动都必须是线上的“素材矿山”。
               行业论坛（高度）、市集（烟火气）、音乐节（年轻力），虚实融合，互为杠杆。
             </p>
           </div>
        </div>
      </section>

      {/* 4.4 Commercial Loop */}
      <section id="c4-biz" className="py-24 px-6 bg-stone-800">
        <div className="max-w-4xl mx-auto text-center">
          <ShoppingBag className="mx-auto text-white mb-6" size={48} />
          <h3 className="text-3xl font-bold text-white mb-8">4.4 产业落地化：流量向销量的终极跨越</h3>
          
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-stone-900 p-8 rounded-xl">
               <h4 className="text-xl font-bold text-white mb-4">文创产业化</h4>
               <p className="text-stone-400">
                 以老君山IP为龙头，开发具有互联网基因的文创产品。不只是卖纪念品，而是卖“社交货币”。
               </p>
            </div>
            <div className="bg-stone-900 p-8 rounded-xl">
               <h4 className="text-xl font-bold text-white mb-4">商业闭环</h4>
               <p className="text-stone-400">
                 由政府牵头、平台赋能，真正实现从“吆喝”到“卖货”。让文旅成为富民的实业，让老百姓口袋里有钱。
               </p>
            </div>
          </div>
          
          <div className="mt-16">
            <button className="bg-white text-stone-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-stone-200 transition-colors">
              查看 2026 战略规划全图
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};