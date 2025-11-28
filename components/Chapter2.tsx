import React from 'react';
import { motion } from 'framer-motion';
import { Crown, BookOpen, Repeat, Users, BarChart3, TrendingUp } from 'lucide-react';
import { SectionProps } from '../types';

export const Chapter2: React.FC<SectionProps> = ({ id }) => {
  return (
    <div id={id} className="bg-stone-900 text-stone-100">
      
      {/* Intro */}
      <section className="py-20 px-6 text-center border-b border-stone-800">
        <h2 className="text-5xl font-bold serif mb-6">02 价值的沉淀</h2>
        <p className="text-xl text-stone-400 max-w-3xl mx-auto">
          当流量的潮水退去，真正留存下来的是什么？<br/>
          多维视角下的资产盘点与深层红利。
        </p>
      </section>

      {/* 2.1 County Perspective */}
      <section id="c2-county" className="py-24 px-6 bg-stone-900">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 flex items-center gap-4">
            <div className="w-12 h-1 bg-amber-500"></div>
            <h3 className="text-3xl font-bold">2.1 栾川县域视角：从“网红”到“长红”</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-20">
             <div>
               <h4 className="text-2xl font-bold text-amber-500 mb-6 flex items-center">
                 <Crown className="mr-3" />
                 品牌资产：数字时代的荣誉勋章
               </h4>
               <p className="text-gray-400 mb-8 leading-relaxed">
                 这不仅是名次的领先，更是认知的垄断。当用户想到“避世度假”时，栾川已成为无法绕开的选项。这些桂冠是争取政策倾斜与重大项目落地的核心筹码。
               </p>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {[
                   "小红书县域文旅第一 IP",
                   "河南省第一文旅政务 IP",
                   "2025 内容增量第一",
                   "热度第一文旅专属话题"
                 ].map((item, i) => (
                   <div key={i} className="bg-stone-800 p-4 rounded-lg border border-stone-700 flex items-center">
                     <div className="text-amber-500 font-black text-xl mr-3">#1</div>
                     <span className="text-sm font-medium">{item}</span>
                   </div>
                 ))}
               </div>
             </div>
             
             <div className="bg-stone-800 p-8 rounded-2xl relative overflow-hidden">
                <h4 className="text-xl font-bold mb-6 flex items-center">
                  <Users className="mr-3 text-blue-400" />
                  生态资产：蚂蚁雄兵
                </h4>
                <div className="space-y-6 relative z-10">
                   <div className="flex items-start">
                     <div className="bg-blue-500/20 p-2 rounded mr-4 text-blue-400 font-bold">培训</div>
                     <div>
                       <div className="font-bold text-white">集训专班 + 蚂蚁雄兵计划</div>
                       <div className="text-sm text-gray-400">覆盖全县120余家重点文旅企业，360位从业人员。</div>
                     </div>
                   </div>
                   <div className="flex items-start">
                     <div className="bg-blue-500/20 p-2 rounded mr-4 text-blue-400 font-bold">改变</div>
                     <div>
                       <div className="font-bold text-white">从“不会做”到“我要做”</div>
                       <div className="text-sm text-gray-400">民宿大妈学会修图，卖凉粉的小贩成为推荐官。</div>
                     </div>
                   </div>
                   <div className="flex items-start">
                     <div className="bg-blue-500/20 p-2 rounded mr-4 text-blue-400 font-bold">结果</div>
                     <div>
                       <div className="font-bold text-white">内容飞轮自驱动</div>
                       <div className="text-sm text-gray-400">不再单纯依赖官方输血，形成内生动力。</div>
                     </div>
                   </div>
                </div>
                {/* Decorative circle */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500 rounded-full blur-[80px] opacity-20"></div>
             </div>
          </div>
        </div>
      </section>

      {/* 2.2 Laojun Perspective */}
      <section id="c2-laojun" className="py-24 px-6 bg-stone-800">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 flex items-center gap-4">
            <div className="w-12 h-1 bg-red-500"></div>
            <h3 className="text-3xl font-bold">2.2 老君山视角：大哥的智慧</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="col-span-1 bg-stone-900 p-8 rounded-xl border-t-4 border-red-600">
               <h4 className="text-xl font-bold mb-4">传播红利最大化</h4>
               <p className="text-stone-400 text-sm leading-relaxed mb-6">
                 逻辑辩证：平台推的是栾川，火的依然是老君山。
               </p>
               <div className="bg-stone-800 p-4 rounded text-center">
                 <div className="text-3xl font-black text-red-500">ROI Max</div>
                 <div className="text-xs text-gray-500 mt-1">极高性价比的品牌曝光</div>
               </div>
            </div>

            <div className="col-span-1 bg-stone-900 p-8 rounded-xl border-t-4 border-red-600">
               <h4 className="text-xl font-bold mb-4">内容深耕与重塑</h4>
               <p className="text-stone-400 text-sm leading-relaxed mb-6">
                 从“金顶云海”的单一视觉，转向“登山路上的汗水”、“雪景中的咖啡”等深度体验。
               </p>
               <div className="flex gap-2">
                 <span className="px-2 py-1 bg-stone-800 rounded text-xs text-gray-300">深度测评</span>
                 <span className="px-2 py-1 bg-stone-800 rounded text-xs text-gray-300">情绪价值</span>
               </div>
            </div>

            <div className="col-span-1 bg-stone-900 p-8 rounded-xl border-t-4 border-red-600">
               <h4 className="text-xl font-bold mb-4">舆情优化</h4>
               <p className="text-stone-400 text-sm leading-relaxed mb-6">
                 海量正面深度内容稀释了负面舆情，提升了复购率与品牌厚度。
               </p>
               <div className="flex items-center justify-between mt-4">
                 <div className="text-red-500 font-bold">负面占比</div>
                 <div className="flex items-center">
                   <span className="line-through text-gray-600 mr-2">45%</span>
                   <span className="text-green-500 font-bold">15%</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.3 Industry Perspective */}
      <section id="c2-industry" className="py-24 px-6 bg-stone-900">
         <div className="max-w-5xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-12">2.3 行业视角：中国县域文旅的“栾川启示录”</h3>
            
            <div className="bg-gradient-to-r from-stone-800 to-stone-700 p-10 rounded-3xl shadow-2xl">
               <div className="grid md:grid-cols-4 gap-8 divide-x divide-stone-600">
                  <div>
                    <div className="font-bold text-lg mb-2 text-white">政府主导</div>
                    <div className="text-xs text-gray-400">顶层设计 & 政策支持</div>
                  </div>
                  <div>
                    <div className="font-bold text-lg mb-2 text-white">企业出资</div>
                    <div className="text-xs text-gray-400">老君山带头 & 市场化运作</div>
                  </div>
                  <div>
                    <div className="font-bold text-lg mb-2 text-white">平台赋能</div>
                    <div className="text-xs text-gray-400">小红书流量 & 数据洞察</div>
                  </div>
                  <div>
                    <div className="font-bold text-lg mb-2 text-white">全民参与</div>
                    <div className="text-xs text-gray-400">内容共创 & 利益共享</div>
                  </div>
               </div>
               
               <div className="mt-12 pt-8 border-t border-stone-600">
                  <p className="text-lg italic text-stone-300">
                    “不仅能红，还能富。” —— 为中国2800个县域提供了可复制的幸福产业落地实操方案。
                  </p>
               </div>
            </div>
         </div>
      </section>

    </div>
  );
};