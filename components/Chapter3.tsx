import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Share2, Layers, Briefcase, ChevronRight, BarChart } from 'lucide-react';
import { SectionProps } from '../types';

export const Chapter3: React.FC<SectionProps> = ({ id }) => {
  return (
    <div id={id} className="bg-white">
      
      {/* Intro */}
      <section className="py-20 px-6 bg-red-50 text-center">
        <h2 className="text-5xl font-bold serif text-red-900 mb-6">03 操盘者手记</h2>
        <p className="text-xl text-red-800 max-w-3xl mx-auto font-serif italic">
          穿越周期的底层方法论与杠杆哲学。<br/>
          女娲团队深度复盘，揭示“术”背后的“道”。
        </p>
      </section>

      {/* 3.1 Leverage Philosophy */}
      <section id="c3-leverage" className="py-24 px-6 max-w-6xl mx-auto border-b border-gray-100">
        <div className="flex items-center gap-4 mb-12">
           <Zap className="text-red-600" size={32} />
           <h3 className="text-3xl font-bold text-gray-900">3.1 杠杆哲学：1x10 的乘数效应</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="prose prose-lg text-gray-600">
            <h4 className="text-xl font-bold text-gray-900">价值对价论</h4>
            <p>
              平台需要优质内容与标杆案例，目的地需要传播与流量。这是一种供需关系的完美匹配。
            </p>
            <h4 className="text-xl font-bold text-gray-900 mt-6">十倍回报逻辑</h4>
            <p>
              栾川投入的每一分成本，本质上都是在撬动平台巨大的流量池。
              夏季2.26亿曝光，全年10亿+曝光。这种联动的核心在于：栾川提供了完美的“试验田”，小红书提供了顶级的“扩音器”。
            </p>
          </div>
          
          {/* Visualizing Leverage */}
          <div className="bg-stone-100 p-8 rounded-2xl flex flex-col items-center justify-center h-80 relative">
             <div className="absolute w-full h-1 bg-stone-300 top-2/3 transform -translate-y-1/2"></div>
             <div className="absolute w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[40px] border-b-stone-800 top-2/3 left-1/3 -translate-x-1/2 -mt-10"></div>
             
             {/* Input */}
             <motion.div 
               initial={{ y: -50, opacity: 0 }}
               whileInView={{ y: 0, opacity: 1 }}
               viewport={{ once: true }}
               className="absolute left-10 top-1/3 bg-white p-4 rounded shadow-lg border border-red-200 text-center w-32"
             >
               <div className="font-bold text-red-600">投入</div>
               <div className="text-xs text-gray-500">内容/资源</div>
             </motion.div>
             
             {/* Output */}
             <motion.div 
               initial={{ scale: 0.5, opacity: 0 }}
               whileInView={{ scale: 1.5, opacity: 1 }}
               transition={{ delay: 0.5 }}
               viewport={{ once: true }}
               className="absolute right-10 top-10 bg-red-600 text-white p-6 rounded-full shadow-xl w-40 h-40 flex flex-col items-center justify-center z-10"
             >
               <div className="text-3xl font-black">10x</div>
               <div className="text-sm">流量价值</div>
             </motion.div>
          </div>
        </div>
      </section>

      {/* 3.2 SOP */}
      <section id="c3-sop" className="py-24 px-6 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
             <Share2 className="text-blue-600" size={32} />
             <h3 className="text-3xl font-bold text-gray-900">3.2 传播战法：流量捕获术 SOP</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { step: "01", title: "话题挖掘", desc: "精准锚定“夏季避暑”与“冬季雪景”，预埋“秘境”、“山居”等情感点。" },
              { step: "02", title: "区域造势", desc: "通过主理人培训，在流量涌入前确保有足够丰富真实的“栾川故事”可供消费。" },
              { step: "03", title: "资源加持", desc: "以“专题页”为枢纽，以“开屏”为雷霆，关键节点饱和式攻击。" },
              { step: "04", title: "博主产出", desc: "百名博主沉浸式采风，生产兼具美学价值与体验深度的标杆内容。" },
              { step: "05", title: "流量放大", desc: "策划热搜事件（如“宣传天才”），利用算法机制实现破圈引爆。" },
              { step: "06", title: "线下承接", desc: "设计打卡装置、民宿认证及大会现场，将心动转化为行动。" }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-black text-stone-200 mb-4">{item.step}</div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3.3 & 3.4 Ecology & Politics */}
      <section id="c3-eco" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
               <Layers className="text-green-600" size={28} />
               <h3 className="text-2xl font-bold text-gray-900">3.3 生态机制：做蛋糕</h3>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              <strong>利益共同体构建：</strong> 只有让中小商户蹭上大流量，才能实现“共同富裕”。我们设计的“共享话题池”策略，让每一个卖凉粉的小摊贩都能成为流量的受益者。
            </p>
            <div className="bg-green-50 p-6 rounded-xl border border-green-100">
               <div className="font-bold text-green-800 mb-2">飞轮效应</div>
               <p className="text-sm text-green-700">流量促产 -> 话题裂变 -> 游客种草 -> 线下消费 -> 更多内容</p>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
               <Briefcase className="text-purple-600" size={28} />
               <h3 className="text-2xl font-bold text-gray-900">3.4 政治经济学</h3>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              文旅项目不能只看C端流量，更要看B端（产业）和G端（政务）。
              通过大会将“流量”转化为“能量”，满足地方政府在政策获取、上级关注、招商引资等方面的深层诉求。
            </p>
            <div className="bg-purple-50 p-6 rounded-xl border border-purple-100">
               <div className="font-bold text-purple-800 mb-2">圈层链接</div>
               <p className="text-sm text-purple-700">流量 -> 知名度 -> 话语权 -> 资源虹吸</p>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
};