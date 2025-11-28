import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Target, TrendingUp, Zap, Award, Flame, MousePointer2 } from 'lucide-react';
import { SectionProps } from '../types';

// Data from Attachment 3 (Execution Report)
const monthlyHeatData = [
  { month: '5月', heat: 20, label: '预热' },
  { month: '6月', heat: 35, label: '启动' },
  { month: '7月', heat: 99, label: '夏季爆发' },
  { month: '8月', heat: 85, label: '持续' },
  { month: '9月', heat: 40, label: '平稳' },
  { month: '10月', heat: 75, label: '国庆' },
  { month: '11月', heat: 120, label: '初雪/大会' },
  { month: '12月', heat: 90, label: '长尾' },
];

const summerMetrics = [
  { label: '开屏曝光', value: '4000万+', desc: '两轮精准投放，CTR点击率创新高' },
  { label: '信息流曝光', value: '9.9亿', desc: '连续5轮投放，覆盖23-45岁核心人群' },
  { label: '笔记增长', value: '472.5%', desc: '同比发布量增长，UGC全面爆发' },
  { label: '热搜话题', value: 'TOP 1', desc: '县域热门目的地排名第一' },
];

export const Chapter1: React.FC<SectionProps> = ({ id }) => {
  return (
    <div id={id} className="bg-stone-50">
      
      {/* 1.1 Intro / Strategy */}
      <section id="c1-intro" className="min-h-screen py-20 px-6 flex items-center relative overflow-hidden">
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-12 border-l-4 border-red-600 pl-8"
          >
            <h4 className="text-red-600 font-bold tracking-widest text-sm mb-2">CHAPTER 01</h4>
            <h2 className="text-5xl md:text-7xl font-bold text-stone-900 serif mb-6">
              现象级<br/>爆发
            </h2>
            <p className="text-2xl text-stone-600 max-w-2xl font-light serif">
              从流量突围到全域红透的实战全景
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16">
            <div className="prose prose-lg text-gray-600">
              <h3 className="text-2xl font-bold text-stone-900 mb-4">1.1 序章：战略起点的重构</h3>
              <p>
                <strong>背景回溯：</strong> 2025年之前，栾川面临着典型的“强老君山、弱县域”的结构性困局。作为顶流景区，老君山的璀璨光芒在某种程度上造成了县域内其他优质资源的“灯下黑”。
              </p>
              <div className="bg-white p-6 rounded-xl border-l-4 border-stone-800 my-6 shadow-sm">
                <p className="text-sm font-bold text-stone-400 mb-2">核心痛点</p>
                <ul className="list-disc pl-4 space-y-2 text-stone-700">
                  <li><strong>虹吸效应：</strong> 用户只知老君山，不识栾川县。</li>
                  <li><strong>过境地：</strong> 缺乏停留过夜的理由，消费链条短。</li>
                  <li><strong>内容趋同：</strong> 缺乏差异化内容生态。</li>
                </ul>
              </div>
              <p>
                <strong>破局之道：</strong> 选择小红书作为主阵地，利用其“生活方式社区”属性，重构“栾川不止老君山”的心智。
              </p>
            </div>
            
            <div className="bg-stone-900 text-white p-10 rounded-2xl shadow-2xl flex flex-col justify-center relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-red-600 rounded-full blur-[60px] opacity-20"></div>
               <h4 className="text-xl font-bold text-red-500 mb-6">核心战略 Slogan</h4>
               <div className="text-4xl md:text-5xl font-black serif leading-tight mb-8">
                 “来神奇栾川<br/>
                 <span className="text-red-500">不只</span>老君山”
               </div>
               <div className="space-y-4 text-sm text-gray-400">
                 <div className="flex items-center">
                   <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                   夏季战役：认知破冰 (饱和式攻击)
                 </div>
                 <div className="flex items-center">
                   <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                   秋冬战役：IP 封神 (内容升维)
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1.2 Summer Campaign */}
      <section id="c1-summer" className="min-h-screen py-24 px-6 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Summer 2025</span>
            <h3 className="text-4xl font-bold serif mt-4 mb-4">1.2 夏季战役：饱和式攻击</h3>
            <p className="text-gray-500 max-w-2xl mx-auto">
              平台级共建的“第一声枪响”。通过“小红书村共建计划”，实现从流量到留量的闭环。
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {summerMetrics.map((metric, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-stone-50 p-6 rounded-xl border border-stone-100 hover:border-red-200 transition-colors"
              >
                <div className="text-3xl font-bold text-red-600 mb-2">{metric.value}</div>
                <div className="font-bold text-gray-900 mb-1">{metric.label}</div>
                <div className="text-xs text-gray-500 leading-tight">{metric.desc}</div>
              </motion.div>
            ))}
          </div>

          {/* Detailed Strategy Block */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="col-span-1 md:col-span-2 space-y-8">
              <div className="bg-stone-50 p-8 rounded-2xl">
                 <h4 className="text-xl font-bold mb-4 flex items-center">
                   <MousePointer2 className="mr-2 text-red-600" size={20}/>
                   平台级资源：开屏即“王炸”
                 </h4>
                 <p className="text-gray-600 leading-relaxed mb-4">
                   7月8日与7月19日，两轮开屏投放，共计4000万次精准触达。这不仅是广告，而是“栾川品牌元年”的视觉宣言。
                   当用户打开APP，“避暑去奇境栾川”的Slogan强势植入心智，完成了从0到1的认知奠基。
                 </p>
                 <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                   <div className="h-full bg-red-600 w-[95%]"></div>
                 </div>
                 <p className="text-xs text-right text-gray-400 mt-1">搜索指数增长显著</p>
              </div>

              <div className="bg-stone-50 p-8 rounded-2xl">
                 <h4 className="text-xl font-bold mb-4 flex items-center">
                   <Target className="mr-2 text-red-600" size={20}/>
                   信息流：精准捕获
                 </h4>
                 <p className="text-gray-600 leading-relaxed">
                   从7月3日起，连续5轮、每日3000万曝光的信息流投放。
                   <strong>策略核心：</strong> 锁定“避暑”、“亲子”、“自驾”人群，实现对京津冀、长三角高净值客群的“信息茧房”式覆盖。
                   结果：累计9.9亿曝光，完美承接开屏流量。
                 </p>
              </div>
            </div>

            <div className="col-span-1 bg-stone-900 text-stone-300 p-8 rounded-2xl flex flex-col justify-between">
               <div>
                 <h4 className="text-white font-bold text-xl mb-6">博主矩阵产出</h4>
                 <ul className="space-y-6">
                   <li className="flex justify-between items-center border-b border-stone-700 pb-2">
                     <span>参与博主</span>
                     <span className="text-white font-mono font-bold">30+ 位</span>
                   </li>
                   <li className="flex justify-between items-center border-b border-stone-700 pb-2">
                     <span>总粉丝覆盖</span>
                     <span className="text-white font-mono font-bold">142万+</span>
                   </li>
                   <li className="flex justify-between items-center border-b border-stone-700 pb-2">
                     <span>单篇最高获赞</span>
                     <span className="text-white font-mono font-bold">4.2万</span>
                   </li>
                   <li className="flex justify-between items-center border-b border-stone-700 pb-2">
                     <span>总曝光量</span>
                     <span className="text-white font-mono font-bold">2.3亿</span>
                   </li>
                 </ul>
               </div>
               <div className="mt-8 text-xs text-stone-500">
                 数据来源：项目执行结案报告
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1.3 Winter Campaign */}
      <section id="c1-winter" className="min-h-screen py-24 px-6 bg-stone-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h3 className="text-4xl font-bold serif mb-2">1.3 秋冬战役：内容升级</h3>
              <p className="text-xl text-stone-500">从“网红”到“长红”的惊险一跃</p>
            </div>
            <div className="bg-white px-6 py-3 rounded-full shadow-sm mt-4 md:mt-0">
              <span className="font-bold text-stone-900">核心话题：</span>
              <span className="text-red-600 font-bold ml-2">#栾川不止老君山</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Chart */}
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h4 className="font-bold text-gray-800 mb-6 flex items-center">
                <TrendingUp className="mr-2 text-red-500" />
                全年度热度指数趋势
              </h4>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyHeatData}>
                    <defs>
                      <linearGradient id="colorHeat" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="heat" 
                      stroke="#ef4444" 
                      strokeWidth={4} 
                      fillOpacity={1} 
                      fill="url(#colorHeat)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-center text-gray-400 mt-4">
                注：11月因“初雪”与“大会”双重热点达到年度峰值
              </p>
            </div>

            {/* Case Studies */}
            <div className="space-y-6">
               <motion.div 
                 whileHover={{ scale: 1.02 }}
                 className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-400"
               >
                 <div className="flex justify-between items-start mb-2">
                    <h5 className="font-bold text-lg">热搜事件：下雪的老君山</h5>
                    <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">No.6 热搜</span>
                 </div>
                 <p className="text-sm text-gray-600 mb-3">
                   单日热度突破 <strong>443万</strong>。借势初雪，将“老君山雪景”打造为冬季顶流符号，带动全域咨询量指数级攀升。
                 </p>
               </motion.div>

               <motion.div 
                 whileHover={{ scale: 1.02 }}
                 className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-amber-400"
               >
                 <div className="flex justify-between items-start mb-2">
                    <h5 className="font-bold text-lg">案例特写：鸡冠洞“宣传天才”</h5>
                    <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded">互动量 45W+</span>
                 </div>
                 <p className="text-sm text-gray-600 mb-3">
                   通过打造“网红小编”人设，以幽默自嘲引发网友围观。
                   结果：景区打卡意向同比暴涨 <strong>7935.4%</strong>，预计带动门票收入增长超 <strong>280%</strong>。
                 </p>
               </motion.div>

               <motion.div 
                 whileHover={{ scale: 1.02 }}
                 className="bg-stone-800 text-white p-6 rounded-xl shadow-sm"
               >
                 <div className="flex justify-between items-start mb-2">
                    <h5 className="font-bold text-lg">官方账号跃迁</h5>
                    <Award className="text-yellow-400" size={20} />
                 </div>
                 <div className="grid grid-cols-3 gap-4 text-center mt-4">
                    <div>
                      <div className="text-2xl font-bold text-red-500">TOP1</div>
                      <div className="text-xs text-gray-400">曝光量</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-red-500">TOP1</div>
                      <div className="text-xs text-gray-400">浏览量</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-red-500">4W+</div>
                      <div className="text-xs text-gray-400">秋冬涨粉</div>
                    </div>
                 </div>
               </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 1.4 The Conference */}
      <section id="c1-conf" className="min-h-screen py-24 px-6 bg-stone-900 text-stone-100 relative">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=2070')] bg-cover bg-center"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black serif mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
              1.4 巅峰时刻
            </h2>
            <h3 className="text-2xl font-light">
              “来神奇栾川，不只老君山”<br/>2025县域文旅发展大会
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
             <div>
               <h4 className="text-2xl font-bold text-amber-500 mb-6">历史性的聚合</h4>
               <p className="text-gray-300 leading-loose text-lg mb-8">
                 这不仅是一次会议，而是“平台之力+专家之智+县域之势”的首次历史性聚合。
                 它彻底打破了传统政务会议“台上讲、台下听”的范式，将会场变成了<strong>“沉浸式的栾川体验场”</strong>。
               </p>
               <div className="grid grid-cols-2 gap-6">
                  <div className="bg-stone-800 p-4 rounded-lg border border-stone-700">
                    <div className="text-3xl font-bold text-white mb-1">70+</div>
                    <div className="text-sm text-gray-400">百强县书记/局长</div>
                  </div>
                  <div className="bg-stone-800 p-4 rounded-lg border border-stone-700">
                    <div className="text-3xl font-bold text-white mb-1">44位</div>
                    <div className="text-sm text-gray-400">顶级景区负责人(泰山/华山等)</div>
                  </div>
                  <div className="bg-stone-800 p-4 rounded-lg border border-stone-700">
                    <div className="text-3xl font-bold text-white mb-1">10亿+</div>
                    <div className="text-sm text-gray-400">全网声量背书</div>
                  </div>
                  <div className="bg-stone-800 p-4 rounded-lg border border-stone-700">
                    <div className="text-3xl font-bold text-white mb-1">100+</div>
                    <div className="text-sm text-gray-400">头部博主现场创作</div>
                  </div>
               </div>
             </div>

             <div className="bg-stone-800/50 backdrop-blur-sm p-8 rounded-2xl border border-stone-700">
                <h5 className="font-bold text-white mb-6 border-b border-stone-600 pb-2">重量级嘉宾阵容</h5>
                <ul className="space-y-4 text-sm">
                   <li className="flex gap-4">
                     <span className="text-amber-500 font-bold w-20">政界</span>
                     <span className="text-gray-300">副部级领导、前驻英国大使、外交官刘晓明</span>
                   </li>
                   <li className="flex gap-4">
                     <span className="text-amber-500 font-bold w-20">学界</span>
                     <span className="text-gray-300">北京第二外国语学院吴丽云、南京大学周凯教授</span>
                   </li>
                   <li className="flex gap-4">
                     <span className="text-amber-500 font-bold w-20">商界</span>
                     <span className="text-gray-300">漫柏集团、只有河南·戏剧幻城操盘手</span>
                   </li>
                </ul>
                <div className="mt-8 bg-amber-500/10 p-4 rounded text-amber-200 text-sm italic">
                  “大会不是工作的总结，而是思想的策源地、资源的连接器、品牌的放大器。”
                </div>
             </div>
          </div>
        </div>
      </section>

    </div>
  );
};